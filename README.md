# ShieldAI Mobile App Package

This package contains two mobile-ready versions of ShieldAI.

## Option A: Fastest submission, installable PWA
Folder: `pwa/`

This is a mobile web app with:
- SMS scam analyzer
- fake banking call simulation
- scam risk meter
- installable app manifest
- offline service worker

### How to run locally
```bash
cd pwa
python3 -m http.server 8080
```
Open on your phone:
```text
http://YOUR-COMPUTER-IP:8080
```

### How to install on Android
1. Deploy `pwa/` to Netlify, Vercel, GitHub Pages, or any HTTPS hosting.
2. Open the link in Chrome on Android.
3. Tap the menu button.
4. Tap **Add to Home screen** or **Install app**.

### How to install on iPhone
1. Deploy `pwa/` to HTTPS hosting.
2. Open the link in Safari on iPhone.
3. Tap Share.
4. Tap **Add to Home Screen**.

## Option B: Native-style Expo app source
Folder: `expo-app/`

This is a React Native / Expo mobile app source package.

### Run in Expo Go
```bash
cd expo-app
npm install
npx expo start
```
Scan the QR code using Expo Go on Android or iOS.

### Build Android APK
```bash
npm install
npx eas login
npx eas build -p android --profile preview
```
The `preview` profile is configured to generate an APK.

### Build iOS
```bash
npm install
npx eas login
npx eas build -p ios --profile preview
```
Apple builds require Apple developer setup.

## Submission Recommendation
For a 30-minute deadline, submit this ZIP package and present the PWA demo first. Then explain that the Expo folder is ready for APK/iOS build.

## Project Name
ShieldAI

## Tagline
Think Before You Trust.

## Core Demo
Paste a suspicious banking message or tap **Demo Call**. The app shows risk score, red flags, and safety recommendation.
