const { applicationDefault, initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore } = require('firebase-admin/firestore');
const { syncPublicSettings } = require('../publicSettings');

const [action, ...args] = process.argv.slice(2);
const [uid, role, username, nameAr, nameEn, gender = ''] = args;
if (!process.env.GCLOUD_PROJECT) {
    console.error('Set GCLOUD_PROJECT to the Firebase project ID before running this command.');
    process.exitCode = 1;
} else if (action === 'sync-public-settings' && args.length === 0) {
    initializeApp({
        credential: applicationDefault(),
        projectId: process.env.GCLOUD_PROJECT
    });
    syncPublicSettings(getFirestore())
        .then(() => console.log('Published the approved public settings fields.'))
        .catch((error) => {
            console.error('Failed to sync public settings:', error.message);
            process.exitCode = 1;
        });
} else if (action === 'set-staff-claims'
    && uid && ['admin', 'coordinator'].includes(role) && username && nameAr && nameEn) {
    initializeApp({
        credential: applicationDefault(),
        projectId: process.env.GCLOUD_PROJECT
    });

    getAuth().getUser(uid)
        .then(async (user) => {
            await getAuth().setCustomUserClaims(uid, {
                ...user.customClaims,
                staffRole: role,
                staffUsername: username,
                staffNameAr: nameAr,
                staffNameEn: nameEn,
                ...(gender ? { staffGender: gender } : {})
            });
            console.log(`Assigned ${role} claims to Firebase Auth user ${uid}.`);
        })
        .catch((error) => {
            console.error('Failed to assign staff claims:', error.message);
            process.exitCode = 1;
        });
} else {
    console.error('Usage: npm run set-staff-claims -- set-staff-claims <uid> <admin|coordinator> <username> <nameAr> <nameEn> [gender]');
    console.error('   or: npm run set-staff-claims -- sync-public-settings');
    process.exitCode = 1;
}
