# RightPick

Stroke Assessment & Speech Rehab **prototype** built with Expo / React Native.

> Not for clinical diagnosis. Analysis and scoring are mocked so another developer can hook up real ML/AI endpoints.

## Features (UI skeleton)

- **Home** — dashboard entry for Tongue Analysis and Speech Pronunciation Test
- **Tongue Analysis** — live front camera (`expo-camera`), oval mouth guide, mock analyze + result card
- **Speech Pronunciation** — phrase prompts, mic recording (`expo-av`), waveform placeholder, mock accuracy % + feedback

## Permissions

Configured in `app.json` via config plugins:

| Capability | Package | Permission |
| --- | --- | --- |
| Camera | `expo-camera` | iOS `NSCameraUsageDescription`, Android `CAMERA` |
| Microphone | `expo-av` | iOS `NSMicrophoneUsageDescription`, Android `RECORD_AUDIO` |

Runtime prompts are requested in-screen (`useCameraPermissions`, `Audio.requestPermissionsAsync`).

## Getting started

```bash
npm install
npx expo start
```

Use a physical device for camera/mic. Simulators may limit capture.

## Project structure

```
src/
  components/     # Modular UI (tongue/, speech/, common/)
  constants/      # Prompt lists
  navigation/     # Stack navigator + route types
  screens/        # Home, TongueAnalysis, SpeechPronunciation
  services/       # ★ Mock ML services — replace these for production APIs
  theme/          # Colors + typography tokens
  types/          # Shared analysis TypeScript types
```

## Hooking up real ML / AI

1. **Tongue** — replace `analyzeTongueMock` in `src/services/tongueAnalysis.ts`. Keep the `TongueCapturePayload` → `TongueAnalysisResult` contract used by `TongueAnalysisScreen`.
2. **Speech** — replace `evaluateSpeechMock` in `src/services/speechEvaluation.ts`. Keep the `SpeechRecordingPayload` → `SpeechEvaluationResult` contract used by `SpeechPronunciationScreen`.
3. Optional: drive `WaveformPlaceholder` from `Recording` metering instead of the animated placeholder.

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Expo dev server |
| `npm run ios` | Open iOS |
| `npm run android` | Open Android |
| `npm run web` | Web preview (camera/mic limited) |
