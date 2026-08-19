import { getAuthenticatedClerkUser } from "@/lib/clerk-server";
import {
  STREAM_CALL_TYPE,
  getVisionAgentUrl,
} from "@/lib/stream-server";

type StartAgentBody = {
  callId?: unknown;
};

type StartSessionResponse = {
  session_id?: string;
  call_id?: string;
  detail?: string;
};

export async function POST(request: Request) {
  try {
    const clerkUser = await getAuthenticatedClerkUser(request);
    if (!clerkUser) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as StartAgentBody;
    const callId = typeof body.callId === "string" ? body.callId : "";

    if (!callId) {
      return Response.json({ error: "callId is required." }, { status: 400 });
    }

    const agentUrl = getVisionAgentUrl();
    const agentResponse = await fetch(
      `${agentUrl}/calls/${encodeURIComponent(callId)}/sessions`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          call_type: STREAM_CALL_TYPE,
        }),
      },
    );

    const raw = await agentResponse.text();
    let agentBody: StartSessionResponse = {};
    if (raw) {
      try {
        agentBody = JSON.parse(raw) as StartSessionResponse;
      } catch {
        throw new Error(
          `Vision Agent error: ${agentResponse.status} ${raw.slice(0, 200)}`,
        );
      }
    }

    if (!agentResponse.ok) {
      throw new Error(
        agentBody.detail ??
          `Vision Agent error: ${agentResponse.status} ${raw.slice(0, 200)}`,
      );
    }

    if (!agentBody.session_id) {
      throw new Error("Vision Agent did not return a session id.");
    }

    return Response.json({
      success: true,
      sessionId: agentBody.session_id,
      callId: agentBody.call_id ?? callId,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not start the AI teacher.";
    return Response.json({ error: message }, { status: 500 });
  }
}
