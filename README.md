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
- Supabase email/password authentication with secure session persistence
- Per-user project gallery backed by Supabase and row-level security

## Requirements

- Node.js 20+
- npm
- Expo Go or an Android/iOS simulator
- A Supabase project

## Installation

```bash
npm install
cp .env.example .env
```

Set these **public client** values in `.env`:

```env
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_OR_PUBLISHABLE_KEY
EXPO_PUBLIC_API_URL=
```

Then start the app:

```bash
npx expo start
```

Scan the QR code with Expo Go, or press `a` for Android or `i` for iOS. Restart Expo after editing `.env`.

## Supabase setup

1. Create a Supabase project.
2. In the Supabase SQL Editor, run `supabase/schema.sql`.
3. Set the project URL and anon/publishable key in `.env`.
4. In Supabase Auth settings, configure email confirmation and password policies as desired.
5. Restart Expo and create an account from the Profile screen.

Never put a Supabase service-role key or AI-provider key in the mobile app or any `EXPO_PUBLIC_*` variable. The public anon/publishable key is intended for clients; row-level security is essential and is enabled by the provided schema.

## Production backend for video generation

Before accepting real jobs, provide:

1. Authenticated API endpoint for video generation
2. Server-side provider credentials
3. Job status and result storage
4. Signed upload/download URLs
5. Rate limiting and abuse prevention

## Available scripts

```bash
npm start
npm run android
npm run ios
npm run web
npm run lint
```
