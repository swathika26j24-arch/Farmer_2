# Kisora

Kisora is an Expo / React Native companion for exploring agricultural scheme information. It supports English and Tamil and stores user activity locally on the device.

## Setup

Prerequisites: Node.js 22.13+ and npm.

```sh
npm ci
npm start
```

Run on an available target with `npm run android`, `npm run ios`, or `npm run web`. Android and iOS device builds require their corresponding native tooling or an EAS build.

## Features

- Search and browse scheme summaries; filter by category, state, benefit, government level, or saved status.
- Review a preliminary, rule-based eligibility estimate.
- Save schemes, compare up to four, and review activity history.
- Track application guide steps and document status; schedule optional local reminders.
- Manage language, accessibility, permissions, and locally stored data.
- Browse the bundled catalog offline and open official portal links externally.

## Data sources and storage

Scheme records and eligibility rules are bundled in `src/data/schemes.js` and `src/data/eligibilityRules.js`. The catalog is explicitly marked as **unverified sample data**; Kisora does not fetch live scheme data or submit applications.

The app links out to these official or government information portals:

- PM-KISAN: https://pmkisan.gov.in
- PMFBY: https://pmfby.gov.in
- PMKSY: https://pmksy.gov.in
- SMAM: https://agrimachinery.nic.in
- Kisan Credit Card overview: https://www.myscheme.gov.in/schemes/kisan-credit-card
- PGS-India / NCONF: https://pgsindia-ncof.gov.in

The URLs are listed in `src/data/helpContent.js` and scheme records. Those sites are external and have their own content and privacy practices. Preferences, bookmarks, comparisons, eligibility answers, guide progress, history, and reminders use on-device AsyncStorage. There is no app account or backend sync.

## Tests

Run the built-in Node tests with:

```sh
npm test
```

These cover sample-data labeling, scheme search/filter behavior, and eligibility-result outcomes. There is no automated UI or device-integration test suite. An Android JS bundle can be checked with `npx expo export --platform android`.

## Limitations

- Scheme benefits, requirements, and eligibility rules are illustrative and not officially verified. Estimates do not guarantee eligibility or approval; verify current details with the relevant portal or agency.
- The catalog is bundled and cached locally; it does not refresh from a government API.
- External portals require a network connection and may change independently.
- Reminder delivery depends on device/platform notification support and the user's notification permission.
- Core logic tests do not replace testing navigation, accessibility, and reminders on real devices.

## Android APK with EAS

Prerequisites: an Expo account and the EAS CLI (invoked through `npx` below). From this project directory, sign in and link the project:

```sh
npx eas-cli@latest login
npx eas-cli@latest init
```

Then build an installable APK using the `preview` profile:

```sh
npx eas-cli@latest build --platform android --profile preview
```

Download the APK from the EAS build page or the link printed by the CLI. For Google Play, the `production` profile produces an Android App Bundle:

```sh
npx eas-cli@latest build --platform android --profile production
```

App identity, icon, splash screen, Android permissions, display version, and package ID are configured in `app.json`; build profiles are in `eas.json`. This project uses local versioning, so increment `android.versionCode` for each release. Confirm `com.kisora.farmercompanion` is available before publishing; Android package IDs must be globally unique and cannot be changed after release.
