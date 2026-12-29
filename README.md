# Kisora

Kisora is an Expo / React Native app for discovering and organizing agricultural scheme information.

## Android APK with EAS

Prerequisites: Node.js/npm and an Expo account.

1. From this directory, sign in and link the project to your Expo account:

   ```sh
   npx eas-cli@latest login
   npx eas-cli@latest init
   ```

   `eas init` adds the account-specific EAS project ID to the Expo config.

2. Build an installable Android APK:

   ```sh
   npx eas-cli@latest build --platform android --profile preview
   ```

   The build appears on the Expo dashboard; use its link to download and install the APK.

For Google Play, create an Android App Bundle instead:

```sh
npx eas-cli@latest build --platform android --profile production
```

The app's display version and Android package ID are set in `app.json`. Increment `android.versionCode` for each release when using the local version source in `eas.json`. Confirm that `com.kisora.farmercompanion` is available in Google Play before publishing; package IDs must be globally unique and cannot be changed after release.