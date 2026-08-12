# RightPick Assessment

Stroke Assessment & Speech Rehab **prototype** built with Expo / React Native.

Bilingual (EN / 繁) dark clinical UI. Analysis and scoring are placeholders ready for ML/AI hooks.

## Features

- **Home** — Stroke Health Check dashboard with Tongue + Speech modules
- **Tongue Movement Analysis** — front camera, oval guide, analysis result card
- **Speech & Pronunciation** — phrase prompts, mic recording, accuracy feedback
- **i18n** — `EN | 繁` language toggle

## Getting started

```bash
npm install
npm start
```

Use a physical device for camera/mic. Web preview: `npm run web`.

## Production web build (Render)

```bash
npm run typecheck
npm run build
```

Output lands in `dist/`. Deploy via `render.yaml` Blueprint (static site + SPA rewrite), or manually:

| Setting | Value |
| --- | --- |
| Build command | `npm install && npm run build` |
| Publish directory | `dist` |

## Project structure

```
src/
  components/     # Modular UI (tongue/, speech/, common/)
  constants/      # Prompt lists
  i18n/           # EN / 繁 dictionary + LanguageProvider
  navigation/     # Stack navigator + route types
  screens/        # Home, TongueAnalysis, SpeechPronunciation
  services/       # ★ Placeholder ML services — replace for real APIs
  theme/          # Colors, typography, CJK weight helpers
  types/          # Shared analysis TypeScript types
```

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Expo dev server |
| `npm run web` | Web preview |
| `npm run typecheck` | TypeScript (`tsc --noEmit`) |
| `npm run build` | Export static web bundle to `dist/` |
