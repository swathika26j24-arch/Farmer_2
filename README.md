# 1. Project Title – Farmers Benefits

**Farmers Benefits** is a JavaScript-only mobile application project built with **Expo** and **React Native** to help users explore agricultural benefit information in a structured, offline-friendly format.

> **Disclaimer:** Kisora is an **independent informational companion** and is **not affiliated with, endorsed by, or operated by any central, state, or local government department or agency**. The bundled scheme catalog is explicitly marked as **unverified sample data** and does not invent official benefit amounts, deadlines, or guaranteed approvals.

---

# 2. App Name and APK File Name – Kisora

| Field | Value |
| --- | --- |
| **App Name** | `Kisora` |
| **Slug / Package Name** | `kisora` (`package.json`) / `com.kisora.farmercompanion` (`app.json`) |
| **Version / Android Version Code** | `1.0.0` / `versionCode: 1` |
| **Repository APK Status** | No `.apk` binary is currently present in the repository. |
| **Expected Release / Preview APK** | Built via EAS `preview` profile (`eas.json`) — recommended artifact name: `Kisora.apk` (EAS downloads use a build-generated filename). |
| **Play Store Artifact** | Configured via EAS `production` profile (`buildType: "app-bundle"`). |

---

# 3. Tagline

> **"Simplifying Farmer Benefits, Step by Step."**

---

# 4. Project Overview

**Kisora** organizes agricultural scheme information, preliminary eligibility checklists, side-by-side comparison, step-by-step application guides, document readiness checklists, and personal activity records in a single mobile-first interface supporting **English** and **Tamil**.

All user state—language, preferred state, bookmarks, comparison list, eligibility draft answers, guide progress, document statuses, activity history, and scheduled local reminders—is stored **locally on the device** using `@react-native-async-storage/async-storage`. There is no backend server, user account, or live government API integration.

---

# 5. Problem Statement

Farmers and agricultural applicants often face fragmented information when researching support programs:

- Official details are spread across multiple portals and complex policy documents.
- Language barriers make English-only guidelines difficult to follow for regional users.
- Applicants struggle to compare schemes side by side, check missing eligibility details, and track required paperwork.
- Repeated visits with limited or intermittent connectivity make losing progress easy without offline access and local records.

---

# 6. Proposed Solution

Kisora addresses these challenges through a structured, local-first Expo React Native workflow:

1. **Structured Catalog (Sample Data):** Organizes scheme entries into consistent fields (`benefits`, `eligibility`, `documents`, `steps`, `state`, `officialUrl`, and `verificationDate`) with explicit `Sample Data` labeling.
2. **Search, Filters & Discovery:** Filters entries by text query (English & Tamil), category, coverage/state type, benefit type, government level, and saved status.
3. **Rule-Based Preliminary Eligibility Check:** Highlights matched reasons, potential gaps, and missing details—explicitly stating results are estimates and never guarantee approval.
4. **Comparison & Tracking:** Supports comparing up to **4 schemes** side by side, checking off application steps and document statuses (`Prepared`, `Pending`, `N/A`), saving bookmarks, and reviewing dated activity history.
5. **Bilingual & Offline-Ready:** Ships with **528 matching English and Tamil translation keys**, caches the bundled catalog locally for offline browsing, and links directly to external official portals for verification.

---

# 7. Objectives

- Organize agricultural benefit procedures into clear, scannable, step-by-step checklists.
- Provide verified official root portal links alongside transparent **Sample Data**, **Cached Offline**, and **Verified** labels.
- Offer bilingual accessibility in **English** and **Tamil** with scalable text and high-contrast options.
- Enable users to compare schemes, estimate preliminary readiness, and retain personal decision/preparation records locally without requiring login or internet access.
- Maintain a clean, modular, JavaScript-only Expo codebase ready for Android packaging via EAS.

---

# 8. Key Features

All entries below reflect the **actual codebase state** in `e:\Farmer_2\Kisora`:

| Feature | Status | Details |
| --- | --- | --- |
| Splash Screen & 3-Slide Onboarding | **Implemented** | Animated JS splash (`SplashScreen.js`) + swipeable onboarding for Discovery, Eligibility, and Comparison with **Skip**, **Next**, **Get Started**, and live English/Tamil toggle. Persisted via `kisora.onboardingCompleted`. |
| Home Dashboard | **Implemented** | Hero banner, live search bar, 2×2 quick-access tiles, 3×2 category grid, recent activity preview (live history with starter fallback), and guide shortcuts. |
| Scheme Directory (`FlatList`) | **Implemented (Sample Data)** | Reusable `SchemeCard` items with category badges, benefits preview, `Sample Data` & `Cached Offline` badges, verification date display, bookmarks, and empty states. |
| Multi-Dimensional Search & Filters | **Implemented** | Text search (EN/TA) + bottom-sheet `FilterSheetModal` for Category (6), State/Coverage (3), Benefit Type (5), Government Level (3), and Saved-only filter; removable chips, **Clear All**, and live result counts. |
| Scheme Details Screen | **Implemented (Sample Data)** | Shows benefits, eligibility, document checklist (`Prepared`/`Pending`/`N/A`), numbered application steps, state/coverage, verification status & date, offline cache date, official portal link (`Linking.openURL`), and **Save**, **Check Eligibility**, **Compare**, **Start Guide**, and **Set Reminder** actions. |
| Preliminary Eligibility Checker | **Implemented (Sample Rules)** | Single-scheme and All-Schemes (6) modes using `src/data/eligibilityRules.js`. Shows **Possible Match**, **More Info Needed**, or **May Not Match** with reasons, gaps, missing info, non-guarantee disclaimer, and locally saved answers. |
| Side-by-Side Comparison (Up to 4) | **Implemented (Local)** | Horizontally scrollable matrix comparing up to 4 schemes across **Benefits**, **Eligibility**, **Documents**, **Application Steps**, **State/Coverage**, and **Verification Status**. Add/remove chips, clear comparison, and `AsyncStorage` persistence. |
| Step-by-Step Guide & Resume | **Implemented (Local)** | Per-scheme checkboxes for application steps, live percentage progress bar, **Continue Where You Left Off** resume banner, next-step highlight, and reset progress. |
| Document Checklists | **Implemented (Local)** | Reusable `DocumentChecklist` with **Prepared**, **Pending**, and **Not Applicable (`N/A`)** statuses, completion percentage over applicable documents, and status count badges. Synced between `Guide` and `Details`. |
| Bookmarks (`Saved`) | **Implemented (Local)** | Deduplicated `AsyncStorage` persistence (`kisora.savedSchemes`), restore on restart, pull-to-refresh, live search, clear-all confirmation, and separate empty states. |
| Activity History | **Implemented (Local)** | Automatically records viewed schemes, eligibility checks, comparisons, and guide progress (`kisora.activityHistory`, capped at 60 items, 60s dedupe) with formatted dates, type filters, individual deletion, and clear-all confirmation. |
| Optional Local Reminders | **Implemented (Local)** | Uses `expo-notifications` (`~58.1.12`) with on-demand permission requests, presets (`1h`, `1d`, `3d`, `7d`), **Document Preparation** / **Follow-up** types, Settings toggle enforcement (`ReminderModal.js`), individual/all cancellation, denied-permission handling, and `Open App Settings`. Persisted via `reminderRecordStore.js`. |
| Bilingual Translations (EN / TA) | **Implemented** | `src/translations/en.js` and `src/translations/ta.js` with **528/528** matching keys, `{param}` interpolation, and local persistence (`kisora.language`). |
| Profile & Settings | **Implemented (Local)** | Profile hero with live stats (`Saved`, `History`, `Compare`, `Reminders`). Settings includes language toggle, preferred state chips, notification preferences, accessibility toggles (`Larger Text`, `High Contrast`, `Reduce Motion`), and confirmed local data reset controls. |
| Help, Searchable FAQs, About & Privacy | **Implemented** | 8 searchable English/Tamil FAQs, 6 verified official portal links (`src/data/helpContent.js`), `AboutScreen`, `PrivacyScreen`, and explicit non-government affiliation notices. |
| Offline Caching & Data Labels | **Implemented (Local)** | Caches bundled schemes in `AsyncStorage` (`kisora.schemesCache`) with `cachedAt` timestamp, refresh action, and distinct `Sample Data`, `Cached Offline`, and `Verified` badges (`DataStatusBadge.js`). |
| Live Government API Sync / Form Submission | **Not Implemented (Planned)** | Kisora does not fetch live scheme feeds or submit applications inside the app. |

---

# 9. Target End Users

- **Farmers** looking for understandable summaries of agricultural support schemes, required documents, and application procedures.
- **Small, marginal, and tenant cultivators** exploring preliminary eligibility requirements before visiting offices or portals.
- **Farmer groups / FPOs / community helpers** comparing multiple options and organizing preparation checklists offline.
- **Bilingual English and Tamil readers** who benefit from regional-language navigation, scalable text, and clear step-by-step guidance.

---

# 10. User Roles and Use Cases

Kisora has **no login or role-based backend**. All users access the same local-first experience:

| User Type | Primary Use Cases |
| --- | --- |
| **Individual Farmer / Applicant** | Switch to Tamil or English, search/filter schemes, preview preliminary eligibility, prepare documents (`Prepared`/`Pending`/`N/A`), follow step-by-step guides, set optional reminders, and open official portals. |
| **Helper / Family Member / Volunteer** | Compare up to 4 schemes side by side, track activity history, bookmark relevant programs on-device, and manage local data resets in Settings. |
| **Project Reviewer / Developer** | Inspect unverified sample scheme structure, verify offline caching and data origin labels, run `npm test`, and build Android preview APKs via EAS. |

---

# 11. UI Layouts

Implemented screens (`src/screens/`, 15 total — 2 launch screens + 5 bottom tabs + 8 stack screens):

| Screen | File | Navigation Role | Purpose |
| --- | --- | --- | --- |
| Splash | `src/screens/SplashScreen.js` | Launch Gate | Animated terracotta launch view while local preferences hydrate. |
| Onboarding | `src/screens/OnboardingScreen.js` | Launch Gate | 3-slide swipeable walkthrough with EN/TA toggle, Skip, Next, Get Started. |
| Home Dashboard | `src/screens/HomeScreen.js` | Bottom Tab (`Home`) | Hero banner, live search, quick actions, 6 categories, recent activity, guide shortcuts. |
| Benefit Listings | `src/screens/SchemesScreen.js` | Bottom Tab (`Schemes`) | `FlatList` directory with `SchemeCard`, search, filter modal, chips, offline/sample banners. |
| Eligibility Form | `src/screens/EligibilityScreen.js` | Bottom Tab (`Eligibility`) | Single-scheme & all-schemes rule checker with reasons, gaps, missing info, disclaimer. |
| Saved Records | `src/screens/SavedScreen.js` | Bottom Tab (`Saved`) | Bookmarked schemes list with search, offline notice, pull-to-refresh, empty states. |
| Profile | `src/screens/ProfileScreen.js` | Bottom Tab (`Profile`) | Summary card (preferred state, language), 2×2 live counts, navigation menu. |
| Scheme Details | `src/screens/DetailsScreen.js` | Stack (`Details`) | Full scheme overview, data-origin badges, portal link, checklist, steps, 4 action buttons. |
| Comparison | `src/screens/CompareScreen.js` | Stack (`Compare`) | Side-by-side matrix for up to 4 schemes with add/remove chips and clear comparison. |
| Step-by-Step Guide | `src/screens/GuideScreen.js` | Stack (`Guide`) | Interactive steps & document checklist with progress bar and resume banner. |
| Activity History | `src/screens/HistoryScreen.js` | Stack (`History`) | Dated log of views, eligibility checks, comparisons, and guide progress with filters/delete. |
| Settings | `src/screens/SettingsScreen.js` | Stack (`Settings`) | Language, preferred state, notifications, accessibility, confirmed local data controls. |
| Help & FAQs | `src/screens/HelpScreen.js` | Stack (`Help`) | Non-government notice, searchable FAQs accordion, verified official portal links. |
| About | `src/screens/AboutScreen.js` | Stack (`About`) | App summary, non-government disclaimer, features, sample data transparency. |
| Privacy | `src/screens/PrivacyScreen.js` | Stack (`Privacy`) | On-device storage breakdown, permissions, external links notice, data management link. |

**Design Palette (`src/theme/colors.js`):** Terracotta `#A9472D` · Harvest Cream `#F6E8D1` · Soil Brown `#49312B` · Golden Wheat `#E5B653` · White `#FFFFFF`.

> **Screenshots:** No UI screenshot image files exist in `assets/` currently (`assets/` contains only app icons, adaptive icons, favicon, splash icon, and empty `icons/` and `images/` folders).

---

# 12. Technical Architecture

Kisora uses a **local-first React Context + Provider architecture** wrapped in `App.js`:

```mermaid
flowchart TD
    A["App.js (Root Entry)"] --> B["SafeAreaProvider"]
    B --> C["LanguageProvider (EN / TA)"]
    C --> D["PreferencesProvider (State, A11y, Onboarding)"]
    D --> E["OfflineDataProvider (Schemes Cache)"]
    E --> F["SavedSchemesProvider (Bookmarks)"]
    F --> G["CompareSchemesProvider (Max 4)"]
    G --> H["GuideProgressProvider (Steps & Docs)"]
    H --> I["HistoryProvider (Activity Log)"]
    I --> J["RemindersProvider (Local Notifications)"]
    J --> K["AppRoot: Splash -> Onboarding -> AppNavigator"]
    K --> L["MainTabs (5 Tabs) & Root Stack (8 Screens)"]
    L --> M["UI Components & Theme Tokens"]
    C & D & E & F & G & H & I & J --> N["AsyncStorage (On-Device)"]
    J --> O["expo-notifications (OS Local Alerts)"]
```

- **State & Storage:** All persistence flows through `src/services/storageService.js` (`getItemSafe`, `setItemSafe`, `removeItemSafe`, `clearKeysSafe`) backed by `AsyncStorage`.
- **Navigation:** React Navigation v7 native stack (`@react-navigation/native-stack`) wrapping a 5-tab bottom navigator (`@react-navigation/bottom-tabs`), with centralized route names in `src/navigation/routes.js`.
- **Data Layer:** Bundled JavaScript sample catalog (`src/data/schemes.js`), rule engine (`src/data/eligibilityRules.js`), and FAQ/portal links (`src/data/helpContent.js`).

---

# 13. Technical Flow

```mermaid
flowchart LR
    U["User Input (Search, Filters, Profile Answers)"] --> P["Local Processing (filterSchemes / eligibilityRules)"]
    P --> D["Benefit Details (Benefits, Eligibility, Docs, Steps, Source Badges)"]
    D --> C["Side-by-Side Comparison (Up to 4 Schemes)"]
    D --> G["Step-by-Step Guide & Doc Checklist (Prepared / Pending / N/A)"]
    D & C & G --> R["Local Decision & Learning Records (Bookmarks, History, Progress, Reminders)"]
    D --> E["External Official Portal (Browser Verification)"]
```

---

# 14. Technologies Used

Verified directly from `package.json`, `app.json`, and `eas.json`:

| Category | Technology / Package | Version |
| --- | --- | --- |
| Framework | Expo SDK | `~58.1.5` |
| UI Runtime | React / React Native | `19.3.0` / `0.88.2` |
| Language | JavaScript only (no TypeScript) | ES Modules / JSX |
| Navigation | `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs` | `^7.5.5`, `^7.22.0`, `^7.24.0` |
| Navigation Peers | `react-native-screens`, `react-native-safe-area-context` | `~4.31.0`, `~5.11.1` |
| Local Storage | `@react-native-async-storage/async-storage` | `2.2.0` |
| Notifications | `expo-notifications` | `~58.1.12` |
| Localization & Fonts | `expo-localization`, `expo-font`, `@expo/vector-icons` | `~58.0.5`, `~58.0.12`, `^15.0.2` |
| System UI | `expo-splash-screen`, `expo-status-bar` | `~58.0.16`, `~58.0.6` |
| Web Support Deps | `react-dom`, `react-native-web` | `19.3.0`, `^0.21.4` |
| Testing | Node.js built-in test runner (`node --test`) & Playwright (`@playwright/test`) | Built-in / `^1.66.1` |
| Build Config | EAS CLI (`eas.json`) | Cloud / internal APK & AAB |
| Database / Backend | None (on-device `AsyncStorage` only) | — |

### Referenced External Official Portals (`src/data/helpContent.js` & `src/data/schemes.js`)

- PM-KISAN: https://pmkisan.gov.in
- PMFBY: https://pmfby.gov.in
- PMKSY: https://pmksy.gov.in
- AgriMachinery (SMAM): https://agrimachinery.nic.in
- myScheme (Kisan Credit Card overview): https://www.myscheme.gov.in/schemes/kisan-credit-card
- PGS-India / NCONF (PKVY): https://pgsindia-ncof.gov.in

---

# 15. Project Folder Structure

Actual files and folders inside `Kisora/`:

```text
Kisora/
├── App.js
├── app.json
├── eas.json
├── index.js
├── package.json
├── package-lock.json
├── LICENSE
├── README.md
├── AGENTS.md
├── assets/
│   ├── icon.png
│   ├── splash-icon.png
│   ├── favicon.png
│   ├── android-icon-background.png
│   ├── android-icon-foreground.png
│   ├── android-icon-monochrome.png
│   ├── icons/
│   └── images/
├── playwright.config.mjs
├── tests/
│   ├── core-features.test.mjs
│   ├── translations-and-data.test.mjs
│   └── e2e/
│       └── core-journeys.spec.mjs
└── src/
    ├── components/
    │   ├── AppText.js
    │   ├── Badge.js
    │   ├── Button.js
    │   ├── Card.js
    │   ├── DataStatusBadge.js
    │   ├── Divider.js
    │   ├── DocumentChecklist.js
    │   ├── EmptyState.js
    │   ├── FilterChip.js
    │   ├── FilterSheetModal.js
    │   ├── IconBadge.js
    │   ├── LanguageToggle.js
    │   ├── NavRow.js
    │   ├── ReminderModal.js
    │   ├── SchemeCard.js
    │   ├── ScreenContainer.js
    │   ├── SearchBar.js
    │   ├── SectionHeader.js
    │   └── index.js
    ├── data/
    │   ├── appInfo.js
    │   ├── eligibilityRules.js
    │   ├── helpContent.js
    │   ├── schemes.js
    │   └── index.js
    ├── navigation/
    │   ├── AppNavigator.js
    │   ├── routes.js
    │   └── index.js
    ├── screens/
    │   ├── AboutScreen.js
    │   ├── CompareScreen.js
    │   ├── DetailsScreen.js
    │   ├── EligibilityScreen.js
    │   ├── GuideScreen.js
    │   ├── HelpScreen.js
    │   ├── HistoryScreen.js
    │   ├── HomeScreen.js
    │   ├── OnboardingScreen.js
    │   ├── PrivacyScreen.js
    │   ├── ProfileScreen.js
    │   ├── SavedScreen.js
    │   ├── SchemesScreen.js
    │   ├── SettingsScreen.js
    │   ├── SplashScreen.js
    │   └── index.js
    ├── services/
    │   ├── CompareSchemesContext.js
    │   ├── GuideProgressContext.js
    │   ├── HistoryContext.js
    │   ├── OfflineDataContext.js
    │   ├── PreferencesContext.js
    │   ├── RemindersContext.js
    │   ├── SavedSchemesContext.js
    │   ├── offlineCacheService.js
    │   ├── preferencesService.js
    │   ├── reminderRecordStore.js
    │   ├── remindersService.js
    │   ├── storageService.js
    │   └── index.js
    ├── theme/
    │   ├── colors.js
    │   ├── spacing.js
    │   ├── typography.js
    │   └── index.js
    └── translations/
        ├── LanguageContext.js
        ├── en.js
        ├── ta.js
        └── index.js
```

---

# 16. Installation and Setup Instructions

**Prerequisites:**
- Node.js `22.13+` (tested locally on Node `v24.12.0`)
- npm
- Expo Go app on a phone, an Android emulator, or Xcode (macOS for iOS)

```sh
git clone https://github.com/swathika26j24-arch/Farmer_2.git
cd Farmer_2
npm ci
```

---

# 17. How to Run the Application

```sh
# Start Expo dev server
npm start

# Launch directly on a target
npm run android
npm run ios
npm run web
```

Scan the QR code in Expo Go (Android/iOS) or press `a` for an Android emulator.

To verify the Android JavaScript bundle without building a native binary:

```sh
npx expo export --platform android
```

---

# 18. APK Build and Installation Instructions

No pre-built `.apk` file is committed in this repository. Android builds are configured through **EAS** (`eas.json` and `app.json`):

- **Package ID:** `com.kisora.farmercompanion` (`versionCode: 1`)
- **Requested Permission:** `android.permission.POST_NOTIFICATIONS`
- **Blocked Permissions:** `READ_EXTERNAL_STORAGE`, `WRITE_EXTERNAL_STORAGE`, `SYSTEM_ALERT_WINDOW`

```sh
# 1. Authenticate and verify project link
npx eas-cli@latest login
npx eas-cli@latest init

# 2. Build an internal installable APK (preview profile)
npx eas-cli@latest build --platform android --profile preview

# 3. Build a Play Store Android App Bundle (production profile)
npx eas-cli@latest build --platform android --profile production
```

After the `preview` build finishes, download the generated `.apk` from the link printed by the EAS CLI or the Expo dashboard, enable installation from unknown sources if prompted by Android, and install it on your device. Increment `android.versionCode` in `app.json` before each new release.

---

# 19. Testing and Validation

Verified test command (`package.json`):

```sh
npm test
```

**Actual verified run on the current workspace (`npm test`, Node built-in test runner):**

```text
ℹ tests 16
ℹ suites 0
ℹ pass 16
ℹ fail 0
ℹ duration_ms 264.437
```

Tests covered:
- **Core features (`tests/core-features.test.mjs`, 12 tests):** sample-data labeling, scheme search/category/saved filters, eligibility outcomes (`needs_info`, `possible_match`, `unlikely_match`, partial docs, unmet vs. unanswered), all-schemes eligibility, reminder record persistence/queueing/hydration/stale-pruning, notification response scheme validation, and HTTPS government link allowlisting.
- **Translations & dataset integrity (`tests/translations-and-data.test.mjs`, 4 tests):** **528/528** EN/TA key parity with zero empty values, FAQ & official resource translation/HTTPS checks, required scheme fields & document counts, and multi-filter combinations.

**Web E2E Test Setup (`playwright.config.mjs`):**

```sh
npm run test:e2e
```

Playwright specs in `tests/e2e/core-journeys.spec.mjs` cover browsing/opening a scheme from the catalog and onboarding slide tabs / narrow-viewport overflow. *(Not executed during the Node unit test run above.)*

**Additional checks verified:**
- Translation key parity check: **528 EN keys / 528 TA keys**, `0` missing in either dictionary.
- Dataset structure check: **6 sample schemes**, **6 categories**, **3 state/coverage options**, **5 benefit types**, **3 government levels**, **8 FAQs**, **6 official portal links**, `verificationDate: null`.

**Limitations:** Live notifications, external browser redirects, screen-reader traversal on mobile OSes, and native APK installs still require manual verification on real Android/iOS devices or emulators.

---

# 20. Future Enhancements

*(Planned — not yet implemented)*

- Verified, state-specific agricultural scheme records with real official verification dates and regular review workflows.
- Optional backend API sync for live scheme updates, notifications about deadline changes, and multi-device backup.
- Additional regional Indian languages beyond English and Tamil.
- Automated React Native UI / end-to-end tests and CI pipelines.
- Captured app screenshots and store listing graphics inside `assets/`.
- Published, signed release APK / Android App Bundle with verified package availability.

---

# 21. Project Benefits

- **Clarity:** Converts multi-part scheme information into structured cards, checklists, and numbered steps.
- **Transparency:** Clearly distinguishes **Sample Data**, **Cached Offline**, and **Verified** records and never guarantees government approval.
- **Accessibility & Inclusion:** Supports English and Tamil, scalable text (`Larger Text`), high-contrast secondary text, and optional notifications.
- **Offline Usability:** Works without internet access for browsing bundled schemes, checking preliminary eligibility, comparing up to 4 options, and tracking local checklists/history.
- **Privacy by Design:** Zero account requirement and full on-device data control with confirmation prompts before destructive actions.

---

# 22. Conclusion

**Kisora – Farmers Benefits** demonstrates a clean, JavaScript-only, offline-first **Expo React Native** architecture tailored to help farmers and agricultural applicants discover structured scheme information, review preliminary eligibility transparently, compare options side by side, follow step-by-step preparation guides, and keep local decision records in English or Tamil.

All implemented features, sample-data labels, storage mechanisms, tests, and EAS APK build configurations reflect the verified state of this repository, while live government data feeds and published APK binaries remain clearly marked as future work.
