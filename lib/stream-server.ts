import { createHash } from "node:crypto";
import { StreamClient } from "@stream-io/node-sdk";

export const STREAM_CALL_TYPE = "default";
export const STREAM_AGENT_USER_ID = "lingua-teacher";

export function getVisionAgentUrl(): string {
  const url = process.env.VISION_AGENT_URL;
  if (!url) {
    throw new Error("Missing VISION_AGENT_URL");
  }
  return url.replace(/\/$/, "");
}

export function getStreamServerClient(): StreamClient {
  const apiKey = process.env.STREAM_API_KEY;
  const apiSecret = process.env.STREAM_API_SECRET;

  if (!apiKey || !apiSecret) {
    throw new Error("Missing STREAM_API_KEY or STREAM_API_SECRET");
  }

  return new StreamClient(apiKey, apiSecret);
}

export function getStreamApiKey(): string {
  const apiKey = process.env.STREAM_API_KEY;
  if (!apiKey) {
    throw new Error("Missing STREAM_API_KEY");
  }
  return apiKey;
}

export function toStreamUserId(clerkUserId: string): string {
  const sanitized = clerkUserId.replace(/[^a-zA-Z0-9_-]/g, "_");
  if (!sanitized) {
    throw new Error("Invalid Stream user id");
  }
  return sanitized.slice(0, 255);
}

export function buildLessonCallId(userId: string, lessonId: string): string {
  const hash = createHash("sha256")
    .update(`${userId}:${lessonId}`)
    .digest("hex")
    .slice(0, 24);
  const lessonSlug = lessonId.replace(/[^a-zA-Z0-9]/g, "").slice(0, 20);
  return `ln-${lessonSlug}-${hash}`.slice(0, 64);
}
