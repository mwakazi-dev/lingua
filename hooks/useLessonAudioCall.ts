import { useEffect, useRef, useState } from "react";
import { useAuth } from "@clerk/expo";
import { Call, CallingState } from "@stream-io/video-react-native-sdk";
import { createLessonCall, startAgent, stopAgent } from "@/lib/stream";
import { useLinguaStream } from "@/components/StreamVideoProvider";

export type AgentStatus = "idle" | "connecting" | "connected" | "failed";

type LessonAudioCallState = {
  call: Call | undefined;
  error: string | null;
  isPreparing: boolean;
  agentStatus: AgentStatus;
};

export function useLessonAudioCall(input: {
  lessonId: string;
  languageId: string;
}): LessonAudioCallState {
  const { client } = useLinguaStream();
  const { getToken } = useAuth();
  const getTokenRef = useRef(getToken);
  getTokenRef.current = getToken;

  const [call, setCall] = useState<Call>();
  const [error, setError] = useState<string | null>(null);
  const [isPreparing, setIsPreparing] = useState(true);
  const [agentStatus, setAgentStatus] = useState<AgentStatus>("idle");

  const sessionRef = useRef<{ callId: string; sessionId: string } | null>(null);

  useEffect(() => {
    if (!client) return;

    let cancelled = false;
    let current: Call | undefined;

    (async () => {
      try {
        setIsPreparing(true);
        setError(null);
        setAgentStatus("idle");

        const session = await createLessonCall(() => getTokenRef.current(), {
          lessonId: input.lessonId,
          languageId: input.languageId,
        });
        if (cancelled) return;

        const nextCall = client.call(session.callType, session.callId, {
          reuseInstance: true,
        });
        current = nextCall;
        setCall(nextCall);
        nextCall.setDisconnectionTimeout(120);

        try {
          await nextCall.camera.disable();
        } catch (cameraError) {
          console.error(cameraError);
        }

        try {
          await nextCall.microphone.disable();
        } catch (micError) {
          console.error(micError);
        }

        await nextCall.join();
        if (cancelled) return;

        try {
          await nextCall.microphone.disable();
        } catch (micError) {
          console.error(micError);
        }

        setIsPreparing(false);
        setAgentStatus("connecting");

        try {
          const agentSession = await startAgent(() => getTokenRef.current(), {
            callId: session.callId,
          });
          sessionRef.current = agentSession;
          if (!cancelled) setAgentStatus("connected");
        } catch (agentError) {
          console.error("Failed to start AI teacher:", agentError);
          if (!cancelled) setAgentStatus("failed");
        }
      } catch (err) {
        if (cancelled) return;
        setError(
          err instanceof Error ? err.message : "Could not join the audio lesson.",
        );
        setIsPreparing(false);
        setAgentStatus("failed");
      }
    })();

    return () => {
      cancelled = true;

      const agentSession = sessionRef.current;
      sessionRef.current = null;
      if (agentSession) {
        stopAgent(() => getTokenRef.current(), agentSession).catch((err) =>
          console.error("Failed to stop AI teacher:", err),
        );
      }

      if (current && current.state.callingState !== CallingState.LEFT) {
        current.leave().catch((leaveError) => console.error(leaveError));
      }
    };
  }, [client, input.languageId, input.lessonId]);

  return { call, error, isPreparing, agentStatus };
}
