import { getIdTokenResult, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../config/firebase';

const STAFF_ROLES = new Set(['admin', 'coordinator']);

const DEMO_COORDINATOR_STORAGE_KEY = 'makanak_demo_coordinator_v1';

const getDemoCoordinator = () => {
    if (!import.meta.env.DEV) return null;
    try {
        return JSON.parse(localStorage.getItem(DEMO_COORDINATOR_STORAGE_KEY) || 'null');
    } catch {
        return null;
    }
};

export function isDemoStaffUser(user) {
    return Boolean(import.meta.env.DEV && user?.uid?.startsWith('demo-coordinator-'));
}

export async function getStaffUser(user, forceRefresh = true) {
    if (!user) return null;

    const token = await getIdTokenResult(user, forceRefresh);
    const role = token.claims.staffRole;
    if (!STAFF_ROLES.has(role)) return null;

    return {
        uid: user.uid,
        email: user.email || '',
        username: token.claims.staffUsername || user.email || user.uid,
        role,
        nameAr: token.claims.staffNameAr || user.email || 'موظف',
        nameEn: token.claims.staffNameEn || user.email || 'Staff',
        gender: token.claims.staffGender || null
    };
}

export async function signInStaff(email, password) {
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    const staffUser = await getStaffUser(credential.user);

    if (!staffUser) {
        await signOut(auth);
        throw new Error('STAFF_ACCESS_NOT_CONFIGURED');
    }

    return staffUser;
}

export function watchStaffUser(callback) {
    if (import.meta.env.DEV) {
        const demoUser = getDemoCoordinator();
        if (demoUser) {
            callback(demoUser);
            return () => {};
        }
    }

    let revision = 0;
    return onAuthStateChanged(auth, async (user) => {
        const currentRevision = ++revision;
        if (!user) {
            callback(null);
            return;
        }

        try {
            const staffUser = await getStaffUser(user);
            if (currentRevision !== revision) return;
            if (!staffUser) {
                await signOut(auth);
                callback(null);
                return;
            }
            callback(staffUser);
        } catch (error) {
            if (currentRevision !== revision) return;
            console.error('Unable to verify staff session:', error);
            await signOut(auth);
            callback(null);
        }
    });
}

export function signOutStaff() {
    if (import.meta.env.DEV) {
        localStorage.removeItem(DEMO_COORDINATOR_STORAGE_KEY);
    }
    return signOut(auth);
}
