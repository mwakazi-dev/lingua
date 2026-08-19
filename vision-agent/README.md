# Lingua — Vision Agent (AI Language Teacher)

A real-time voice agent that acts as an AI language teacher named **Luna**. Built with [Vision Agents](https://visionagents.ai), OpenAI Realtime (`gpt-realtime-2`), and Stream Edge for WebRTC transport.

Luna always speaks **English** and teaches the student's **selected target language** through English — matching the app's UX.

## Prerequisites

- Python 3.10+
- [uv](https://docs.astral.sh/uv/getting-started/installation/) installed globally

## Setup

```bash
cd vision-agent

# Install dependencies
uv sync

# Configure keys
cp .env.example .env
# Fill in OPENAI_API_KEY (STREAM keys are already present)
```

## Run locally (console / browser test)

```bash
uv run agent.py run
```

The CLI prints a join link. Open it in your browser to talk to Luna directly.

## Run as HTTP server

```bash
uv run agent.py serve --host 0.0.0.0 --port 8000
```

The server exposes:
- `GET  /health` — liveness check
- `POST /calls/{call_id}/sessions` — Expo API route uses this to spin up the agent
- `DELETE /calls/{call_id}/sessions/{session_id}` — Expo API route uses this to stop the agent

## Passing the target language

When the mobile app calls `join`, pass `target_language` in the request body:

```json
{ "target_language": "French" }
```

The agent reads it from `kwargs` in `create_agent`. Defaults to `Spanish` for local testing.

## Environment variables

| Variable | Source |
|---|---|
| `STREAM_API_KEY` | Copied from parent `lingua/.env` |
| `STREAM_API_SECRET` | Copied from parent `lingua/.env` |
| `OPENAI_API_KEY` | Your OpenAI API key |
