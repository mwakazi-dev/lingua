import { fetchAuthed } from "@/lib/api";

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
