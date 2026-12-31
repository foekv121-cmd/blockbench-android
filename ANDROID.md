# Blockbench Unofficial for Android

An unofficial Android build of [Blockbench](https://github.com/JannisX11/blockbench) by JannisX11. Not affiliated with or endorsed by the Blockbench project.

Licensed under GPL-3.0-or-later (see LICENSE.MD). If you share the APK, share this source with it.

## Changes from upstream (2026-12-31)
- `js/android_save.ts`, `js/file_system.ts`: saving and file picking work inside an Android WebView
- `js/api.ts`: the Android app starts in the phone layout, clear of the system bars
- `js/interface/interface.js`, `css/window.css`: a + button for adding parts on phones
- `capacitor.config.json`, `scripts/prepare_android.js`, `.github/workflows/android.yml`: APK build
- Removed the upstream type publishing and stale issue workflows

Also changed: `css/mobile.css`, `index.html`, `js/interface/panels.ts` (larger, labelled phone controls).

## Get the APK
Push to GitHub, open the Actions tab, run or open "Build Android APK", and download the `blockbench-android` artifact.

This is a debug build. Each build is signed with a new key, so uninstall the old version before installing a new one (export your projects first). Set up a permanent signing key before regular releases.
