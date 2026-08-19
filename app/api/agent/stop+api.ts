import { getAuthenticatedClerkUser } from "@/lib/clerk-server";
import { getVisionAgentUrl } from "@/lib/stream-server";

type StopAgentBody = {
  callId?: unknown;
  sessionId?: unknown;
};

export async function POST(request: Request) {
  try {
    const clerkUser = await getAuthenticatedClerkUser(request);
    if (!clerkUser) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as StopAgentBody;
    const callId = typeof body.callId === "string" ? body.callId : "";
    const sessionId = typeof body.sessionId === "string" ? body.sessionId : "";

    if (!callId || !sessionId) {
      return Response.json(
        { error: "callId and sessionId are required." },
        { status: 400 },
      );
    }

    const agentUrl = getVisionAgentUrl();
    const agentResponse = await fetch(
      `${agentUrl}/calls/${encodeURIComponent(callId)}/sessions/${encodeURIComponent(sessionId)}`,
      { method: "DELETE" },
    );

    if (!agentResponse.ok && agentResponse.status !== 202) {
      const text = await agentResponse.text().catch(() => "");
      throw new Error(`Vision Agent error: ${agentResponse.status} ${text}`);
    }

    return Response.json({ success: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not stop the AI teacher.";
    return Response.json({ error: message }, { status: 500 });
  }
}
