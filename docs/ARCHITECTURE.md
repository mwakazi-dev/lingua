# Lingua architecture

This note goes deeper than the root README. It matches the code as of the current tree.

## Pieces

1. **Expo app** (`app/`, `components/`, `hooks/`, `store/`)  
   UI, navigation, Clerk session, Stream client join, local progress.

2. **Expo API routes** (`app/api/**`)  
   Run inside the Expo/Metro server. They hold Stream and Clerk secrets and talk to the Vision Agent over HTTP.

3. **Stream Video**  
   Audio call transport between the learner and Luna.

4. **Vision Agent** (`vision-agent/`)  
   Python process that joins the Stream call and speaks via OpenAI Realtime.

## API routes

| Route | Role |
| --- | --- |
| `POST /api/stream/token` | Authenticated Clerk user → Stream user token + API key for the client |
| `POST /api/stream/call` | Create/get lesson call, attach lesson custom data, upsert users |
| `POST /api/agent/start` | Proxy start session to `VISION_AGENT_URL` |
| `POST /api/agent/stop` | Proxy stop session to `VISION_AGENT_URL` |

All of these call `getAuthenticatedClerkUser` and return `401` when the session is missing.

## Client join path

`hooks/useLessonAudioCall.ts`:

1. `createLessonCall` → `/api/stream/call`
2. Build a Stream `Call` from the returned `callType` / `callId`
3. Disable camera, `join()` the call
4. `startAgent` → `/api/agent/start`
5. On unmount, `stopAgent` if a session was started

`components/StreamVideoProvider.tsx` wraps the app with the Stream video client once a token is available.

## Lesson context on the call

`app/api/stream/call+api.ts` writes custom fields such as:

- `languageName`, `lessonTitle`
- `lessonGoals`, `lessonVocabulary`, `lessonPhrases` (JSON strings)
- `aiTeacherPrompt` when present on the lesson record

`vision-agent/agent.py` reads that custom payload and builds Luna’s instructions. If a full `aiTeacherPrompt` exists, it prefers that over the template.

## Trust boundaries

| Secret | Where it lives |
| --- | --- |
| `CLERK_SECRET_KEY` | Expo API routes only |
| `STREAM_API_SECRET` | Expo API routes + Vision Agent |
| `OPENAI_API_KEY` | Vision Agent only |
| `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` | Mobile client (public by design) |
| Stream API key | Sent to the client with the token response; not a substitute for the secret |

The mobile app never mints Stream tokens itself and never sees the OpenAI key.

## Local progress

Zustand stores under `store/` persist selected language and lesson-related local state with AsyncStorage. This is device-local, not synced to a server database.

## Content model

`data/languages.ts`, `data/units.ts`, and `data/lessons.ts` define the curriculum in TypeScript. Types live in `types/learning.ts`.
