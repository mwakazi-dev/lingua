import { useEffect, useRef } from "react";
import {
  type CallClosedCaption,
  useCall,
  useCallStateHooks,
} from "@stream-io/video-react-native-sdk";

const CAPTION_VISIBLE_MS = 8000;
const MAX_VISIBLE_CAPTIONS = 4;

export function useLessonClosedCaptions(enabled: boolean): CallClosedCaption[] {
  const call = useCall();
  const { useCallClosedCaptions, useIsCallCaptioningInProgress } =
    useCallStateHooks();
  const closedCaptions = useCallClosedCaptions();
  const isCaptioning = useIsCallCaptioningInProgress();
  const startedRef = useRef(false);

  useEffect(() => {
    if (!call || !enabled) {
      startedRef.current = false;
      return;
    }

    call.updateClosedCaptionSettings({
      visibilityDurationMs: CAPTION_VISIBLE_MS,
      maxVisibleCaptions: MAX_VISIBLE_CAPTIONS,
    });

    if (isCaptioning || startedRef.current) return;

    startedRef.current = true;
    call.startClosedCaptions({ language: "auto" }).catch((error) => {
      startedRef.current = false;
      console.error("Failed to start live captions:", error);
    });
  }, [call, enabled, isCaptioning]);

  return closedCaptions;
}

