import { useEffect, useRef, useState } from "react";
import { useAuth } from "@clerk/expo";
import {
  Call,
  CallingState,
} from "@stream-io/video-react-native-sdk";
import { createLessonCall } from "@/lib/stream";
import { useLinguaStream } from "@/components/StreamVideoProvider";

type LessonAudioCallState = {
  call: Call | undefined;
  error: string | null;
  isPreparing: boolean;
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

  useEffect(() => {
    if (!client) return;

    let cancelled = false;
    let current: Call | undefined;

    (async () => {
      try {
        setIsPreparing(true);
        setError(null);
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

        await nextCall.join();
        if (!cancelled) setIsPreparing(false);
      } catch (err) {
        if (cancelled) return;
        setError(
          err instanceof Error ? err.message : "Could not join the audio lesson.",
        );
        setIsPreparing(false);
      }
    })();

    return () => {
      cancelled = true;
      if (current && current.state.callingState !== CallingState.LEFT) {
        current.leave().catch((leaveError) => console.error(leaveError));
      }
    };
  }, [client, input.languageId, input.lessonId]);

  return { call, error, isPreparing };
}
