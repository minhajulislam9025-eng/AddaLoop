# AddaLoop

A responsive, Bengali-first moderated community text chat application built with React, TypeScript, Vite and Firebase.

## Features

- Responsive landing page and community room directory
- Firebase Anonymous Authentication (guest access)
- Firestore real-time room messages
- Nickname-based guest profile
- 500-character message limit
- Firebase Security Rules starter
- Cloud Functions moderation/report endpoint starter
- Netlify SPA deployment configuration

## Requirements

- Node.js 20+
- npm
- A Firebase project

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. The supplied project ZIP already includes `.env.local` populated with the Firebase Web App configuration you provided. Keep this file private and do not commit it to a public Git repository. For a fresh environment, copy `.env.example` to `.env.local` and enter your own configuration.

3. In Firebase Console:
   - Create a Firestore database.
   - Enable **Authentication → Sign-in method → Anonymous**.
   - Deploy `firestore.rules` and `firestore.indexes.json`.
   - Create the six room documents in the `rooms` collection. Use IDs: `general`, `education`, `technology`, `gaming`, `books`, `hobbies`. Each document should have `name`, `description`, `category`, and `active: true`.
   - Create an initial admin custom claim securely using the Admin SDK from a trusted server environment. Never grant admin from the browser.

4. Run:

   ```bash
   npm run dev
   ```

5. Production build:

   ```bash
   npm run build
   ```

## Deploy to Netlify

- Push this folder to a Git repository.
- Import the repository into Netlify.
- Build command: `npm run build`
- Publish directory: `dist`
- Add all `VITE_FIREBASE_*` variables from `.env.example` in Netlify Site configuration.
- `netlify.toml` contains the SPA fallback rule.

## Deploy Firebase rules

Install Firebase CLI and authenticate:

```bash
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy --only firestore:rules,firestore:indexes
```

## Cloud Functions

The `functions/` folder contains starter functions for message moderation and report submission.

Deploying Cloud Functions generally requires the Firebase Blaze billing plan. Review current Firebase pricing and configure budget alerts before enabling billing. Do not deploy functions until billing requirements and expected usage are understood.

```bash
cd functions
npm install
npm run build
cd ..
firebase deploy --only functions
```

## Important security notes

This repository is a functional starter, not a completed security audit or a fully production-hardened service.

- Firestore Security Rules are not a replacement for server-side rate limiting.
- The current browser chat service writes messages directly to Firestore. The included moderation function runs after message creation, so it is not a guaranteed pre-publication filter. For production, route message creation through a trusted callable function and publish only after moderation.
- Do not use public rooms for sensitive or private conversations.
- Add a verified admin workflow, App Check enforcement, abuse monitoring, retention limits, and moderation review before public launch.
- Avoid collecting real names, phone numbers, addresses, or precise location.
- Test rules with the Firebase Emulator Suite before launch.

## Project structure

```text
src/
  components/
  services/
  App.tsx
  data.ts
  firebase.ts
  types.ts
  styles.css
functions/
  src/index.ts
firestore.rules
firestore.indexes.json
netlify.toml
```


## TypeScript / Netlify build fixes

This version removes unused imports and variables that fail strict TypeScript builds, imports React `FormEvent` as a type-only import, and includes `src/vite-env.d.ts` so Vite environment variables are typed. The guest modal submit button is also wired to its submit handler.

## Firebase project already configured

The `.env.local` file is populated for the Firebase project `amiquiz-ced3a` using the Web App configuration supplied by the project owner. The Firebase API key in a web app config is a public identifier, not an admin credential. Protect the project with Firestore Rules, Authentication settings, and App Check.

## Required one-time Firebase Console steps

1. Open Firebase Console → Authentication → Get started → Sign-in method.
2. Enable **Anonymous** sign-in.
3. Open Firestore Database → Create database (choose a suitable region).
4. Publish the included `firestore.rules` and indexes.
5. In Netlify, add the same `VITE_FIREBASE_*` values as environment variables before building.
6. Test guest sign-in and message sending before public release.

Realtime Database is present in the Firebase config but is not used by this app; chat uses Cloud Firestore.
