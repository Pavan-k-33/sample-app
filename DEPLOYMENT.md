# Deployment (EAS Build + EAS Update)

The app is built with [EAS Build](https://docs.expo.dev/build/introduction/) and gets JavaScript changes over the air with [EAS Update](https://docs.expo.dev/eas-update/introduction/).

## Builds

| | iOS | Android |
| --- | --- | --- |
| Build profile | `preview` (iOS **simulator** build, `.tar.gz` with the `.app`) | `preview` (installable **APK**) |
| Build link | [iOS build](https://expo.dev/accounts/pavank0303/projects/sample-app/builds/9159d057-176d-4838-88ac-1813c4c0c04f) | [Android build](https://expo.dev/accounts/pavank0303/projects/sample-app/builds/db151e04-d12a-4383-99b4-b52163c23946) |
| Update channel | `preview` | `preview` |

EAS project: [@pavank0303/sample-app](https://expo.dev/accounts/pavank0303/projects/sample-app)

These builds are version **1.0.0**. Version **1.1.0** adds `expo-image` (native code), so the 1.0.0 builds can't take its updates: run `npm run build:preview` to get 1.1.0 builds, then send updates to those.

Simulator and APK builds don't need an Apple or Google developer account, so anyone can install them:

- **iOS simulator:** download the build, extract it and drag `Sample App.app` onto a booted simulator. Or run `eas build:run -p ios --latest`.
- **Android:** open the build page on an Android phone or emulator and install the APK. Or run `eas build:run -p android --latest`.

## Published OTA update

| | |
| --- | --- |
| Channel / branch | `preview` |
| Runtime version | `1.0.0` |
| Message | Show app version, channel and running update on account screen |
| Update group | [17eb0a2f-4cbf-4af5-ab41-e06f5fc8585a](https://expo.dev/accounts/pavank0303/projects/sample-app/updates/17eb0a2f-4cbf-4af5-ab41-e06f5fc8585a) |

The preview builds were made **before** this change. When you open My Account in a fresh install, the line at the bottom says `Version 1.0.0 · preview · built-in`. Close and reopen the app: the update downloads on the first launch and loads on the next one, and the line changes to `Version 1.0.0 · preview · 01a29892`, the id of the update.

## Build profiles (`eas.json`)

| Profile | Channel | What it is for |
| --- | --- | --- |
| `development` | `development` | Internal testing builds |
| `preview` | `preview` | Reviewer builds: iOS simulator + Android APK |
| `production` | `production` | Store builds (needs Apple Developer and Google Play accounts). `autoIncrement` bumps the build number |

App identifiers: `com.sampleapp.shop` on both platforms (`app.json`).

## How OTA updates work here

- `runtimeVersion` uses the **`appVersion`** policy. The runtime is the app `version` (`1.1.0`).
- A build only accepts updates with the **same runtime version** on **its channel**. The preview builds above listen to `preview`.
- JS, styles and json changes can go out as an update. When a native dependency is added or upgraded (for example a new `expo-*` package), bump `version` in `app.json` and make a new build. Otherwise an update could need native code the build doesn't have. This happened for `expo-image`: `1.0.0` -> `1.1.0`.
- The app downloads a new update on launch and uses it on the **next** launch (the default `expo-updates` behaviour).

## Commands

```bash
npm install -g eas-cli   # or prefix the commands with: npx eas-cli@latest
eas login

# one time per project (already done for this repo)
eas init                 # links the project, writes extra.eas.projectId to app.json
eas update:configure     # writes updates.url to app.json

# builds
npm run build:preview    # eas build --profile preview --platform all
eas build:list           # status and links

# publish an OTA update to the preview builds
npm run update:preview -- --message "Describe the change"

# see what was published
eas update:list --branch preview
```

## Checking that an update arrives

1. Install the preview build and open it once.
2. Make a visible JS change (for example the text of the "ADD TO BAG" button) and run `npm run update:preview -- --message "..."`.
3. Close the app completely, open it (the update downloads), close it again and reopen: the change is visible.
4. The line at the bottom of **My Account** shows which update is running (`built-in` = the code that came with the build).
