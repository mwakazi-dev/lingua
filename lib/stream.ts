import { fetchAuthed } from "@/lib/api";

export const STREAM_AGENT_USER_ID = "lingua-teacher";

export type StreamSession = {
  apiKey: string;
  token: string;
  userId: string;
  userName: string;
  userImage?: string;
};

export type LessonCallSession = {
  callId: string;
  callType: string;
};

export async function fetchStreamSession(
  getToken: () => Promise<string | null>,
): Promise<StreamSession> {
  const response = await fetchAuthed("/api/stream/token", getToken);
  const body = (await response.json()) as StreamSession & { error?: string };

  if (!response.ok) {
    throw new Error(body.error ?? "Could not create a Stream session.");
  }

  return body;
}

export async function createLessonCall(
  getToken: () => Promise<string | null>,
  input: { lessonId: string; languageId: string },
): Promise<LessonCallSession> {
  const response = await fetchAuthed("/api/stream/call", getToken, {
    method: "POST",
    body: JSON.stringify(input),
  });
  const body = (await response.json()) as LessonCallSession & { error?: string };

  if (!response.ok) {
    throw new Error(body.error ?? "Could not create the lesson call.");
  }

  return body;
}

export type AgentSession = {
  sessionId: string;
  callId: string;
};

export async function startAgent(
  getToken: () => Promise<string | null>,
  input: { callId: string },
): Promise<AgentSession> {
  const response = await fetchAuthed("/api/agent/start", getToken, {
    method: "POST",
    body: JSON.stringify(input),
  });
  const body = (await response.json()) as AgentSession & { error?: string };

  if (!response.ok) {
    throw new Error(body.error ?? "Could not start the AI teacher.");
  }

  if (!body.sessionId) {
    throw new Error("Could not start the AI teacher.");
  }

  return { sessionId: body.sessionId, callId: body.callId ?? input.callId };
}

export async function stopAgent(
  getToken: () => Promise<string | null>,
  input: { callId: string; sessionId: string },
): Promise<void> {
  const response = await fetchAuthed("/api/agent/stop", getToken, {
    method: "POST",
    body: JSON.stringify(input),
  });

  const raw = await response.text();
  if (!response.ok) {
    let message = "Could not stop the AI teacher.";
    if (raw) {
      try {
        const body = JSON.parse(raw) as { error?: string };
        message = body.error ?? message;
      } catch {
        message = raw.slice(0, 200);
      }
    }
    throw new Error(message);
  }
}
