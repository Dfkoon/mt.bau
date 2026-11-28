import { signInAnonymously } from 'firebase/auth';
import { httpsCallable } from 'firebase/functions';
import { appCheck, auth, functions } from '../config/firebase';

const groqCompletion = httpsCallable(functions, 'groqCompletion', { timeout: 30000 });

export const isAiBackendConfigured = () => Boolean(appCheck);

export async function requestGroqCompletion(payload) {
    if (!appCheck) {
        throw new Error('AI_BACKEND_UNCONFIGURED');
    }

    if (!auth.currentUser) {
        await signInAnonymously(auth);
    }

    const response = await groqCompletion(payload);
    return response.data;
}
