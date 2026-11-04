# Lingua

An Expo mobile app for learning languages with interactive lessons and a live AI voice teacher.

## Why this project

Most language apps are drill-heavy. Lingua explores a different path: short structured lessons plus a real-time spoken practice session with an AI teacher. The interesting engineering work is wiring that practice call safely across a mobile client, authenticated API routes, Stream Video, and a Python agent, without putting Stream or OpenAI secrets in the app binary.

## Architecture

```text
Mobile (Expo)
  |  Clerk session token
  v
Expo API routes  ----creates call / mints token---->  Stream Video
  |                                                     ^
  |  start/stop session                                 |
  v                                                     |
Python Vision Agent  ------joins call as "Luna"---------+
  |
  +---- OpenAI Realtime (speech)
```

More detail: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

## What works today

- Onboarding, email sign-up / sign-in with Clerk
- Language selection (persisted with Zustand + AsyncStorage)
- Home and Learn tabs with hardcoded lesson content
- Lesson detail screen and audio lesson call UI
- Authenticated Stream call creation and token minting via Expo API routes
- Python Vision Agent ("Luna") that joins the call and teaches from lesson context
- PostHog analytics hooks (optional; needs PostHog env vars)

## Placeholder / WIP screens

These tabs exist in navigation but are stubs (title text only):

- AI Teacher tab
- Chat tab
- Profile tab (basic)

Lesson content is local TypeScript data, not a remote CMS or database.

## Tech stack

| Area | Choice |
| --- | --- |
| Mobile | Expo 54, React Native, TypeScript, Expo Router |
| Styling | NativeWind (Tailwind) |
| Auth | Clerk (`@clerk/expo` + server helpers) |
| State | Zustand + AsyncStorage |
| Realtime audio | Stream Video React Native SDK |
| Server in the Expo app | Expo Router API routes (`app/api/**`) |
| AI teacher | Python Vision Agents + OpenAI Realtime |
| Analytics | PostHog (optional) |

Package manager: **npm** (lockfile: `package-lock.json`).

The Python agent uses **uv** (`vision-agent/pyproject.toml`).

## Repo structure

```text
app/                 Screens and Expo API routes
components/          Shared UI (tab bar, language card, Stream provider)
constants/           Image imports
data/                Languages, units, lessons (typed TS)
hooks/               Lesson audio call hook
lib/                 Clerk, Stream, API, PostHog helpers
store/               Zustand stores
theme/               Design tokens
types/               Shared types
vision-agent/        Python AI teacher service
docs/                Extra documentation
```

## Prerequisites

- Node.js 20+ and npm
- Expo CLI via `npx` (no global install required)
- iOS Simulator (Xcode) and/or Android emulator for a native build
- A [Clerk](https://clerk.com) application with Native API enabled
- A [Stream](https://getstream.io) Video app (for live lessons)
- Python 3.10+ and [uv](https://docs.astral.sh/uv/) (for the AI teacher)
- An OpenAI API key with Realtime access (for the AI teacher)

This app uses custom native modules (WebRTC). **Expo Go is not enough.** Use a development build (`expo run:ios` / `expo run:android`).

## Setup

### 1. Clone and install

```bash
git clone https://github.com/mwakazi-dev/lingua.git
cd lingua
npm install
```

### 2. Environment variables

```bash
cp .env.example .env
```

Fill in the values described in [Environment variables](#environment-variables).  
At minimum, Clerk keys are required to open the app past the auth gate.

For the AI teacher:

```bash
cd vision-agent
cp .env.example .env
# set OPENAI_API_KEY, STREAM_API_KEY, STREAM_API_SECRET
# (Stream values should match the root .env)
cd ..
```

Also set `VISION_AGENT_URL` in the **root** `.env` (used by Expo API routes), for example `http://localhost:8000`.

### 3. Run the mobile app

```bash
npx expo start --dev-client
```

In another terminal, build and install a native client (first run takes a while):

```bash
npx expo run:ios
# or
npx expo run:android
```

Expo API routes run inside the Metro/Expo server process. You do not start a separate Node server for them.

### 4. Run the Python Vision Agent (live AI teacher)

```bash
cd vision-agent
uv sync
uv run agent.py serve --host 0.0.0.0 --port 8000
```

Keep this process running while you take an audio lesson. Details: [vision-agent/README.md](vision-agent/README.md).

## Environment variables

Root `.env` (from `.env.example`):

| Name | Purpose | Example placeholder |
| --- | --- | --- |
| `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk key shipped to the mobile client | `pk_test_...` |
| `CLERK_SECRET_KEY` | Clerk secret for API route auth checks | `sk_test_...` |
| `STREAM_API_KEY` | Stream app key (returned to client via token route) | `your_stream_api_key` |
| `STREAM_API_SECRET` | Stream secret (server only) | `your_stream_api_secret` |
| `VISION_AGENT_URL` | Base URL of the Python agent HTTP server | `http://localhost:8000` |
| `EXPO_PUBLIC_POSTHOG_PROJECT_TOKEN` | PostHog project token (optional) | `phc_...` |
| `EXPO_PUBLIC_POSTHOG_HOST` | PostHog host (optional) | `https://us.i.posthog.com` |
| `EXPO_PUBLIC_API_URL` | Optional override for API origin | `http://localhost:8081` |

`vision-agent/.env`:

| Name | Purpose | Example placeholder |
| --- | --- | --- |
| `STREAM_API_KEY` | Same Stream key as the app | `your_stream_api_key` |
| `STREAM_API_SECRET` | Same Stream secret as the app | `your_stream_api_secret` |
| `OPENAI_API_KEY` | OpenAI key for Realtime speech | `your_openai_api_key` |

Never commit `.env` files. Only `.env.example` files belong in git.

## How auth works

1. The app wraps navigation in `ClerkProvider` with the publishable key.
2. Unsigned users land on onboarding, then email sign-up / sign-in screens.
3. After sign-in, navigation continues to language selection (if needed) and the main tabs.
4. API routes read the Clerk session from the request and reject unauthenticated calls before creating Stream resources or starting the agent.

## How the live AI teacher flow works

1. User opens a lesson that uses the audio lesson UI.
2. The app calls `POST /api/stream/call` with a Clerk token, `lessonId`, and `languageId`.
3. The route verifies the user, upserts Stream users, and `getOrCreate`s an audio call. Lesson title, goals, vocabulary, phrases, and language name are stored on the call as custom data.
4. The app fetches a Stream user token from `POST /api/stream/token` and joins the call with the Stream Video SDK (camera off).
5. The app calls `POST /api/agent/start` with the `callId`.
6. That route asks the Vision Agent (`POST /calls/{call_id}/sessions`) to join the same Stream call as Luna.
7. Luna reads lesson custom data, builds teaching instructions, and talks over OpenAI Realtime.
8. Leaving the lesson stops the agent session via `POST /api/agent/stop` (and tears down the local call).

## Scripts

From the repo root (`package.json`):

| Command | What it does |
| --- | --- |
| `npm start` | Start Expo (`expo start`) |
| `npm run ios` | Native iOS build/run (`expo run:ios`) |
| `npm run android` | Native Android build/run (`expo run:android`) |
| `npm run web` | Start for web (Stream WebRTC path is not supported here) |
| `npm run lint` | ESLint via `expo lint` |
| `npm run typecheck` | `tsc --noEmit` |

Vision Agent:

```bash
cd vision-agent
uv run agent.py serve --host 0.0.0.0 --port 8000
uv run agent.py run   # optional local console/browser test
```

There is no automated test suite in this repo yet.

## Known limitations

- Requires a **development build** (not Expo Go) because of WebRTC.
- Web target is not a supported demo path for the AI teacher.
- Chat, AI Teacher tab, and rich Profile are placeholders.
- Lessons are hardcoded in `data/`; there is no backend database.
- Live captions and deeper analytics are incomplete or optional.
- Android package id is not set in `app.json` yet (`ios.bundleIdentifier` exists).
- Local iOS Simulator tooling can fail if Xcode is missing `Simulator.app`; install the current iOS platform from Xcode Components if `expo run:ios` cannot open Simulator.

## What I would do next

- Finish Profile and a real chat or practice history surface
- Harden agent start/stop and reconnect behavior on flaky networks
- Add a small set of Detox or Maestro smoke tests for auth + one lesson join
- Add `android.package` and document a one-command Android path

## License

No license file is published in this repository yet. Ask before reusing the code.
