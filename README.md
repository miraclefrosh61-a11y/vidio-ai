# VIDIO AI

A professional React Native + Expo frontend for an AI video creation app.

> **Generation is not implemented yet.** The app intentionally does not claim to generate or download videos until a secure backend and real AI provider are connected.

## Included

- Futuristic dark purple/blue interface
- Expo Router navigation
- Home, create, gallery, preview, profile, and authentication screens
- Text and image input modes
- Style, duration, aspect ratio, and narration controls
- Reusable cards, chips, and gradient buttons
- Supabase-ready environment variables
- Android and iOS support

## Requirements

- Node.js 20+
- npm
- Expo Go or an Android/iOS simulator

## Installation

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` for Android or `i` for iOS.

## Supabase configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Only add public browser/mobile values:

- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`
- `EXPO_PUBLIC_API_URL` — URL of a secure backend, never an AI provider key

Never place provider API keys in `EXPO_PUBLIC_*` variables or source code.

## Production backend

Before accepting real jobs, provide:

1. Authenticated API endpoint for video generation
2. Server-side provider credentials
3. Job status and result storage
4. Signed upload/download URLs
5. Supabase database row-level security
6. Rate limiting and abuse prevention

## Available scripts

```bash
npm start
npm run android
npm run ios
npm run web
npm run lint
```
