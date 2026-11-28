const { initializeApp } = require('firebase-admin/app');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');
const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { onDocumentCreated, onDocumentWritten } = require('firebase-functions/v2/firestore');
const { defineSecret } = require('firebase-functions/params');
const Groq = require('groq-sdk');
const { syncPublicSettings } = require('./publicSettings');

initializeApp();

const db = getFirestore();
const groqApiKey = defineSecret('GROQ_API_KEY');
const ALLOWED_MODELS = new Set([
    'llama-3.3-70b-versatile',
    'llama-3.1-8b-instant'
]);
const DAILY_CALL_LIMIT = 100;
const MAX_INPUT_CHARACTERS = 20000;

exports.publishPublicSettings = onDocumentWritten(
    'system_configs/global_settings',
    async () => syncPublicSettings(db)
);

exports.notifyNewDonation = onDocumentCreated(
    'materialDonations/{donationId}',
    async (event) => {
        const donation = event.data.data();
        await db.collection('adminNotifications').add({
            type: 'new_donation',
            title: 'تبرع مواد جديد',
            message: `قدّم ${donation.studentName || 'طالب'} طلب تبرع بمواد.`,
            details: {
                studentName: donation.studentName || '',
                phone: donation.phoneNumber || '',
                gender: donation.studentGender || ''
            },
            createdAt: FieldValue.serverTimestamp(),
            read: false
        });
    }
);

exports.notifyNewCoordinatorApplication = onDocumentCreated(
    'coordinatorApplications/{applicationId}',
    async (event) => {
        const application = event.data.data();
        await db.collection('adminNotifications').add({
            type: 'new_application',
            title: 'طلب انضمام جديد',
            message: `تقدّم ${application.name || 'طالب'} بطلب انضمام للفريق.`,
            details: {
                name: application.name || '',
                phone: application.phoneNumber || '',
                email: application.email || ''
            },
            createdAt: FieldValue.serverTimestamp(),
            read: false
        });
    }
);

exports.groqCompletion = onCall({
    enforceAppCheck: true,
    secrets: [groqApiKey],
    maxInstances: 3
}, async (request) => {
    if (!request.auth) {
        throw new HttpsError('unauthenticated', 'Sign-in is required.');
    }

    const data = request.data || {};
    const { messages, model, temperature, maxTokens, responseFormat } = data;
    if (!Array.isArray(messages) || messages.length < 1 || messages.length > 8) {
        throw new HttpsError('invalid-argument', 'Invalid message list.');
    }
    if (!ALLOWED_MODELS.has(model)) {
        throw new HttpsError('invalid-argument', 'Unsupported model.');
    }
    if (!Number.isFinite(temperature) || temperature < 0 || temperature > 1) {
        throw new HttpsError('invalid-argument', 'Invalid temperature.');
    }
    if (!Number.isInteger(maxTokens) || maxTokens < 1 || maxTokens > 4000) {
        throw new HttpsError('invalid-argument', 'Invalid output limit.');
    }

    let totalCharacters = 0;
    for (const message of messages) {
        if (!message || !['system', 'user', 'assistant'].includes(message.role)
            || typeof message.content !== 'string' || !message.content.trim()) {
            throw new HttpsError('invalid-argument', 'Invalid message.');
        }
        totalCharacters += message.content.length;
    }
    if (totalCharacters > MAX_INPUT_CHARACTERS) {
        throw new HttpsError('invalid-argument', 'Input is too large.');
    }
    if (responseFormat !== undefined && responseFormat !== 'json') {
        throw new HttpsError('invalid-argument', 'Unsupported response format.');
    }

    const day = new Date().toISOString().slice(0, 10);
    const usageRef = db.collection('ai_usage').doc(`${request.auth.uid}_${day}`);
    await db.runTransaction(async (transaction) => {
        const usage = await transaction.get(usageRef);
        const count = usage.exists ? usage.data().count : 0;
        if (count >= DAILY_CALL_LIMIT) {
            throw new HttpsError('resource-exhausted', 'Daily AI request limit reached.');
        }
        transaction.set(usageRef, {
            uid: request.auth.uid,
            day,
            count: FieldValue.increment(1)
        }, { merge: true });
    });

    try {
        const groq = new Groq({ apiKey: groqApiKey.value() });
        const completion = await groq.chat.completions.create({
            messages,
            model,
            temperature,
            max_tokens: maxTokens,
            ...(responseFormat === 'json' ? { response_format: { type: 'json_object' } } : {})
        });

        return { text: completion.choices[0]?.message?.content || '' };
    } catch (error) {
        console.error('Groq completion failed:', error);
        throw new HttpsError('unavailable', 'AI service is temporarily unavailable.');
    }
});
