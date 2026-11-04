# Lingua Vision Agent (Luna)

Python service for Lingua's live AI language teacher. Luna joins a Stream Video call and speaks with OpenAI Realtime.

Luna speaks English and teaches the learner's selected target language. Lesson title, goals, vocabulary, and phrases come from custom data on the Stream call (written by the Expo API when the lesson starts).

## Prerequisites

- Python 3.10+
- [uv](https://docs.astral.sh/uv/)
- Stream API key + secret (same values as the Expo app root `.env`)
- OpenAI API key with Realtime access

## Setup

```bash
cd vision-agent
uv sync
cp .env.example .env
```

Edit `.env`:

| Variable | Purpose |
| --- | --- |
| `STREAM_API_KEY` | Stream app key |
| `STREAM_API_SECRET` | Stream app secret |
| `OPENAI_API_KEY` | OpenAI Realtime key |

In the **repo root** `.env`, set:

```bash
VISION_AGENT_URL=http://localhost:8000
```

## Run as HTTP server (used by the mobile app)

```bash
uv run agent.py serve --host 0.0.0.0 --port 8000
```

Endpoints used by Expo API routes:

- `GET /health`
- `POST /calls/{call_id}/sessions` (start Luna on a call)
- `DELETE /calls/{call_id}/sessions/{session_id}` (stop Luna)

## Local console / browser test

```bash
uv run agent.py run
```

The CLI prints a join link so you can talk to Luna without the mobile app.

## How it connects to the app

1. Mobile app creates a Stream call via `POST /api/stream/call` (lesson context stored on the call).
2. Learner joins that call from the device.
3. Mobile app calls `POST /api/agent/start` with the `callId`.
4. Expo forwards to this service, which joins the same call as user `lingua-teacher` (Luna).
