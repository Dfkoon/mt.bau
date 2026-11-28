# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Security deployment setup

The Firebase rules and functions in this repository are local changes until they are explicitly deployed. Do not rely on them to protect the live project before deployment.

1. Install the Cloud Functions dependencies with `cd functions && npm install`.
2. Set the Groq secret with `firebase functions:secrets:set GROQ_API_KEY`. If a Groq key was previously included in a browser build, revoke it and create a replacement first.
3. Configure Firebase App Check with a reCAPTCHA v3 site key in `VITE_FIREBASE_APPCHECK_SITE_KEY`, then enable enforcement for Firestore and Storage in Firebase Console.
4. Create staff users in Firebase Authentication. Assign trusted custom claims from an environment authenticated with Firebase Admin SDK:

   ```sh
   cd functions
   npm run admin-tools -- set-staff-claims <uid> <admin|coordinator> <username> "<Arabic name>" "<English name>" [gender]
   ```

5. Before enabling the new Firestore rules, copy only the approved public and coordinator-safe fields from the existing global settings document:

   ```sh
   cd functions
   npm run admin-tools -- sync-public-settings
   ```

   A deployed function will keep both copies synchronized. Coordinators can read only the allowlisted coordinator copy; passwords, TOTP secrets, staff permissions, and personal details remain excluded.
6. Configure `VITE_FIREBASE_APPCHECK_SITE_KEY` for the production build and deploy the Functions, Firestore rules, Storage rules, and Hosting headers together only after reviewing the impact on the live site.

Public forms accept only constrained create operations. Staff operations require Firebase Authentication accounts with trusted `staffRole` custom claims. Public material exchange reads are intentionally disabled because donation records include contact details; restore public listings only through a separately sanitized catalog and server-authorized booking flow.
