import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Pressable,
  StyleSheet,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useRef, useState } from "react";
import * as Haptics from "expo-haptics";
import {
  CallingState,
  type CallClosedCaption,
  StreamCall,
  useCall,
  useCallStateHooks,
} from "@stream-io/video-react-native-sdk";
import { getLessonById } from "@/data/lessons";
import { getLanguageById } from "@/data/languages";
import { images } from "@/constants/images";
import { useLessonStore } from "@/store/useLessonStore";
import { useLanguageStore } from "@/store/useLanguageStore";
import {
  useLinguaStream,
  VideoWithInsets,
} from "@/components/StreamVideoProvider";
import { useLessonAudioCall, type AgentStatus } from "@/hooks/useLessonAudioCall";
import { useLessonClosedCaptions } from "@/hooks/useLessonClosedCaptions";
import { STREAM_AGENT_USER_ID } from "@/lib/stream";
import type { Language, Lesson } from "@/types/learning";

const PRIMARY = "#6C4EF5";
const GREEN = "#21C16B";
const END_CALL_RED = "#E84040";

const { height: SCREEN_H } = Dimensions.get("window");

type AudioUiStatus =
  | "loading"
  | "connecting"
  | "joined"
  | "listening"
  | "error"
  | "ended"
  | "reconnecting"
  | "offline";

type StreamUserInfo = {
  name: string;
  image?: string;
};

/* ── Helpers ─────────────────────────────────────────────────────────────── */

function scoreColor(value: "Excellent" | "Great" | "Good"): string {
  if (value === "Excellent") return GREEN;
  return PRIMARY;
}

function statusLabel(status: AudioUiStatus): string {
  switch (status) {
    case "loading":
      return "Loading...";
    case "connecting":
      return "Connecting...";
    case "joined":
      return "Online";
    case "listening":
      return "Listening";
    case "error":
      return "Error";
    case "ended":
      return "Ended";
    case "reconnecting":
      return "Reconnecting...";
    case "offline":
      return "Offline";
  }
}

function statusColor(status: AudioUiStatus): string {
  if (status === "joined") return GREEN;
  if (status === "listening") return PRIMARY;
  if (status === "error" || status === "ended") return END_CALL_RED;
  return "#FFA500";
}

function overlayCopy(status: AudioUiStatus, errorMessage: string | null): string {
  if (status === "error") return errorMessage ?? "Could not join the audio lesson.";
  if (status === "loading") return "Starting audio lesson…";
  if (status === "connecting") return "Connecting to AI teacher…";
  if (status === "ended") return "Call ended";
  if (status === "reconnecting") return "Reconnecting to the lesson…";
  if (status === "offline") return "No connection. Waiting to restore…";
  return "";
}

/* ── Sub-components ─────────────────────────────────────────────────────── */

type FeedbackColumnProps = {
  label: string;
  value: "Excellent" | "Great" | "Good";
};

function FeedbackColumn({ label, value }: FeedbackColumnProps) {
  return (
    <View style={styles.feedbackColumn}>
      <Text style={styles.feedbackLabel}>{label}</Text>
      <Text style={[styles.feedbackValue, { color: scoreColor(value) }]}>
        {value}
      </Text>
    </View>
  );
}

type LessonAudioLayoutProps = {
  lesson: Lesson;
  language: Language;
  status: AudioUiStatus;
  agentStatus: AgentStatus;
  errorMessage: string | null;
  user: StreamUserInfo | null;
  isListening: boolean;
  talkEnabled: boolean;
  isSpeakingWhileMuted: boolean;
  closedCaptions: CallClosedCaption[];
  onTalkStart: () => void;
  onTalkEnd: () => void;
  onEndCall: () => void;
  onBack: () => void;
};

function captionSpeakerLabel(caption: CallClosedCaption): string {
  if (caption.user?.id === STREAM_AGENT_USER_ID || caption.speaker_id === STREAM_AGENT_USER_ID) {
    return "Luna";
  }
  return caption.user?.name?.trim() || "You";
}

function isTeacherCaption(caption: CallClosedCaption): boolean {
  return (
    caption.user?.id === STREAM_AGENT_USER_ID ||
    caption.speaker_id === STREAM_AGENT_USER_ID
  );
}

function LiveCaptions({ captions }: { captions: CallClosedCaption[] }) {
  if (captions.length === 0) {
    return (
      <View style={styles.speechBubble}>
        <View style={styles.speechTexts}>
          <Text style={styles.captionPlaceholder}>
            Live captions appear here as you and Luna speak
          </Text>
        </View>
        <View style={styles.speechTail} />
      </View>
    );
  }

  return (
    <View style={styles.speechBubble}>
      <View style={styles.speechTexts}>
        {captions.map((caption, index) => (
          <View
            key={`${caption.user?.id ?? caption.speaker_id}/${caption.start_time}/${caption.id}`}
            style={[styles.captionRow, index === captions.length - 1 && styles.captionRowLast]}
          >
            <Text
              style={[
                styles.captionSpeaker,
                isTeacherCaption(caption)
                  ? styles.captionSpeakerTeacher
                  : styles.captionSpeakerUser,
              ]}
            >
              {captionSpeakerLabel(caption)}
            </Text>
            <Text style={styles.speechMain}>{caption.text}</Text>
          </View>
        ))}
      </View>
      <View style={styles.speechTail} />
    </View>
  );
}

function agentStatusLabel(s: AgentStatus): string {
  switch (s) {
    case "idle":
      return "Teacher idle";
    case "connecting":
      return "Teacher joining…";
    case "connected":
      return "Teacher connected";
    case "failed":
      return "Teacher unavailable";
  }
}

function agentStatusColor(s: AgentStatus): string {
  if (s === "connected") return GREEN;
  if (s === "failed") return END_CALL_RED;
  if (s === "connecting") return "#FFA500";
  return "#9CA3AF";
}

function LessonAudioLayout({
  language,
  status,
  agentStatus,
  errorMessage,
  user,
  isListening,
  talkEnabled,
  isSpeakingWhileMuted,
  closedCaptions,
  onTalkStart,
  onTalkEnd,
  onEndCall,
  onBack,
}: LessonAudioLayoutProps) {
  const isJoined = status === "joined" || status === "listening";
  const overlayText = overlayCopy(status, errorMessage);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={22} color="#0D132B" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>AI Teacher</Text>
          <View style={styles.statusRow}>
            <View
              style={[styles.statusDot, { backgroundColor: statusColor(status) }]}
            />
            <Text style={styles.statusText}>{statusLabel(status)}</Text>
          </View>
          <View style={[styles.agentBadge, { borderColor: agentStatusColor(agentStatus) }]}>
            <View
              style={[styles.agentDot, { backgroundColor: agentStatusColor(agentStatus) }]}
            />
            <Text style={[styles.agentBadgeText, { color: agentStatusColor(agentStatus) }]}>
              {agentStatusLabel(agentStatus)}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={onEndCall}
          style={styles.endCallBtn}
          accessibilityRole="button"
          accessibilityLabel="End call"
        >
          <Ionicons name="call" size={18} color="#ffffff" style={styles.endCallIcon} />
        </TouchableOpacity>
      </View>

      <View style={styles.teacherArea}>
        <Image
          source={{ uri: "https://picsum.photos/seed/livingroom-warm/800/700" }}
          style={StyleSheet.absoluteFillObject}
          resizeMode="cover"
        />
        <View style={styles.overlay} />

        {user ? (
          <View style={styles.userChip}>
            {user.image ? (
              <Image source={{ uri: user.image }} style={styles.userAvatar} />
            ) : (
              <View style={styles.userAvatarFallback}>
                <Text style={styles.userAvatarInitial}>
                  {user.name.charAt(0).toUpperCase()}
                </Text>
              </View>
            )}
            <View>
              <Text style={styles.userName} numberOfLines={1}>
                {user.name}
              </Text>
              <Text style={styles.userRole}>{language.name}</Text>
            </View>
          </View>
        ) : null}

        <Image
          source={images.mascotWelcome}
          style={styles.mascot}
          resizeMode="contain"
        />

        {isJoined ? <LiveCaptions captions={closedCaptions} /> : null}

        {!isJoined && overlayText ? (
          <View
            style={[
              styles.connectingBadge,
              status === "error" && styles.errorBadge,
            ]}
          >
            <Text
              style={[
                styles.connectingText,
                status === "error" && styles.errorTextBadge,
              ]}
            >
              {overlayText}
            </Text>
          </View>
        ) : null}
      </View>

      {isSpeakingWhileMuted ? (
        <View style={styles.mutedHint}>
          <Text style={styles.mutedHintText}>Hold the mic to speak</Text>
        </View>
      ) : null}

      <View style={styles.controls}>
        <Pressable
          disabled={!talkEnabled}
          onPressIn={onTalkStart}
          onPressOut={onTalkEnd}
          accessibilityRole="button"
          accessibilityLabel={isListening ? "Release to stop talking" : "Hold to talk"}
          style={({ pressed }) => [
            styles.micButton,
            (isListening || pressed) && styles.micButtonListening,
            !talkEnabled && styles.micButtonDisabled,
          ]}
        >
          <Ionicons
            name={isListening ? "mic" : "mic-outline"}
            size={32}
            color={talkEnabled ? "#ffffff" : "#9CA3AF"}
          />
        </Pressable>
        <Text style={styles.micLabel}>
          {!talkEnabled
            ? "Mic unavailable"
            : isListening
              ? "Listening… release when done"
              : "Hold to talk"}
        </Text>
      </View>

      <View style={styles.feedbackCard}>
        <FeedbackColumn label="Speaking" value="Excellent" />
        <View style={styles.feedbackDivider} />
        <FeedbackColumn label="Pronunciation" value="Great" />
        <View style={styles.feedbackDivider} />
        <FeedbackColumn label="Grammar" value="Good" />
      </View>
    </SafeAreaView>
  );
}

function LessonCallSession({
  lesson,
  language,
  user,
  joinError,
  agentStatus,
  onCompleteAndLeave,
}: {
  lesson: Lesson;
  language: Language;
  user: StreamUserInfo | null;
  joinError: string | null;
  agentStatus: AgentStatus;
  onCompleteAndLeave: () => void;
}) {
  const call = useCall();
  const { useCallCallingState, useMicrophoneState } = useCallStateHooks();
  const callingState = useCallCallingState();
  const { microphone, isSpeakingWhileMuted } = useMicrophoneState();
  const talkingRef = useRef(false);
  const [isListening, setIsListening] = useState(false);

  const callStatus = mapCallingState(callingState, joinError);
  const status: AudioUiStatus =
    callStatus === "joined" && isListening ? "listening" : callStatus;
  const talkEnabled = callStatus === "joined";
  const closedCaptions = useLessonClosedCaptions(talkEnabled);

  async function interruptTeacher() {
    if (!call) return;
    try {
      await call.sendCustomEvent({ type: "lingua.push_to_talk" });
    } catch (error) {
      console.error(error);
    }
  }

  async function handleTalkStart() {
    if (!talkEnabled) return;
    talkingRef.current = true;
    setIsListening(true);
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch {
      // Haptics are optional on simulators and some devices.
    }
    try {
      await interruptTeacher();
      await microphone.enable();
      if (!talkingRef.current) {
        setIsListening(false);
        await microphone.disable();
      }
    } catch (error) {
      talkingRef.current = false;
      setIsListening(false);
      console.error(error);
    }
  }

  async function handleTalkEnd() {
    talkingRef.current = false;
    setIsListening(false);
    try {
      await microphone.disable();
    } catch (error) {
      console.error(error);
    }
  }

  async function handleEndCall() {
    talkingRef.current = false;
    setIsListening(false);
    try {
      await microphone.disable();
    } catch (error) {
      console.error(error);
    }
    if (call && call.state.callingState !== CallingState.LEFT) {
      await call.leave().catch((error) => console.error(error));
    }
    onCompleteAndLeave();
  }

  return (
    <LessonAudioLayout
      lesson={lesson}
      language={language}
      status={status}
      agentStatus={agentStatus}
      errorMessage={joinError}
      user={user}
      isListening={isListening}
      talkEnabled={talkEnabled}
      isSpeakingWhileMuted={Boolean(isSpeakingWhileMuted) && !isListening}
      closedCaptions={closedCaptions}
      onTalkStart={() => {
        void handleTalkStart();
      }}
      onTalkEnd={() => {
        void handleTalkEnd();
      }}
      onEndCall={() => {
        void handleEndCall();
      }}
      onBack={() => {
        void handleEndCall();
      }}
    />
  );
}

function mapCallingState(
  callingState: CallingState,
  joinError: string | null,
): AudioUiStatus {
  if (joinError) return "error";

  switch (callingState) {
    case CallingState.JOINED:
      return "joined";
    case CallingState.JOINING:
    case CallingState.UNKNOWN:
    case CallingState.IDLE:
    case CallingState.RINGING:
      return "connecting";
    case CallingState.LEFT:
      return "ended";
    case CallingState.RECONNECTING:
    case CallingState.MIGRATING:
      return "reconnecting";
    case CallingState.OFFLINE:
      return "offline";
    case CallingState.RECONNECTING_FAILED:
      return "error";
    default: {
      const exhaustive: never = callingState;
      return exhaustive;
    }
  }
}

function LessonCallHost({
  lesson,
  language,
  user,
  onCompleteAndLeave,
}: {
  lesson: Lesson;
  language: Language;
  user: StreamUserInfo | null;
  onCompleteAndLeave: () => void;
}) {
  const { call, error, isPreparing, agentStatus } = useLessonAudioCall({
    lessonId: lesson.id,
    languageId: language.id,
  });

  if (!call) {
    return (
      <LessonAudioLayout
        lesson={lesson}
        language={language}
        status={error ? "error" : isPreparing ? "loading" : "connecting"}
        agentStatus={agentStatus}
        errorMessage={error}
        user={user}
        isListening={false}
        talkEnabled={false}
        isSpeakingWhileMuted={false}
        closedCaptions={[]}
        onTalkStart={() => undefined}
        onTalkEnd={() => undefined}
        onEndCall={onCompleteAndLeave}
        onBack={onCompleteAndLeave}
      />
    );
  }

  return (
    <StreamCall call={call}>
      <LessonCallSession
        lesson={lesson}
        language={language}
        user={user}
        joinError={error}
        agentStatus={agentStatus}
        onCompleteAndLeave={onCompleteAndLeave}
      />
    </StreamCall>
  );
}

/* ── Main Screen ─────────────────────────────────────────────────────────── */

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const markLessonComplete = useLessonStore((state) => state.markLessonComplete);
  const selectedLanguageId = useLanguageStore((state) => state.selectedLanguageId);
  const { client, error: streamError, user: streamUser } = useLinguaStream();

  const lesson = id ? getLessonById(id) : undefined;
  const language = lesson ? getLanguageById(lesson.languageId) : undefined;

  function handleCompleteAndLeave() {
    if (lesson) markLessonComplete(lesson.id);
    router.back();
  }

  if (!lesson || !language) {
    return (
      <SafeAreaView style={styles.errorSafe}>
        <Text style={styles.errorText}>Lesson not found.</Text>
      </SafeAreaView>
    );
  }

  const userInfo = streamUser
    ? { name: streamUser.userName, image: streamUser.userImage }
    : null;
  const languageMismatch =
    selectedLanguageId !== null && selectedLanguageId !== lesson.languageId;

  if (languageMismatch) {
    return (
      <LessonAudioLayout
        lesson={lesson}
        language={language}
        status="error"
        agentStatus="idle"
        errorMessage="Selected language does not match this lesson."
        user={userInfo}
        isListening={false}
        talkEnabled={false}
        isSpeakingWhileMuted={false}
        closedCaptions={[]}
        onTalkStart={() => undefined}
        onTalkEnd={() => undefined}
        onEndCall={handleCompleteAndLeave}
        onBack={handleCompleteAndLeave}
      />
    );
  }

  if (!client) {
    return (
      <LessonAudioLayout
        lesson={lesson}
        language={language}
        status={streamError ? "error" : "loading"}
        agentStatus="idle"
        errorMessage={streamError}
        user={userInfo}
        isListening={false}
        talkEnabled={false}
        isSpeakingWhileMuted={false}
        closedCaptions={[]}
        onTalkStart={() => undefined}
        onTalkEnd={() => undefined}
        onEndCall={handleCompleteAndLeave}
        onBack={handleCompleteAndLeave}
      />
    );
  }

  return (
    <VideoWithInsets client={client}>
      <LessonCallHost
        lesson={lesson}
        language={language}
        user={userInfo}
        onCompleteAndLeave={handleCompleteAndLeave}
      />
    </VideoWithInsets>
  );
}

/* ── Styles ──────────────────────────────────────────────────────────────── */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  errorSafe: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: {
    fontFamily: "Poppins-Regular",
    fontSize: 16,
    color: "#6B7280",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#ffffff",
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  headerCenter: {
    flex: 1,
    alignItems: "center",
  },
  headerTitle: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 17,
    color: "#0D132B",
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 1,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    marginRight: 5,
  },
  statusText: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: "#6B7280",
  },
  agentBadge: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 3,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 2,
    gap: 4,
  },
  agentDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  agentBadgeText: {
    fontFamily: "Poppins-Medium",
    fontSize: 10,
  },
  endCallBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: END_CALL_RED,
    alignItems: "center",
    justifyContent: "center",
  },
  endCallIcon: {
    transform: [{ rotate: "135deg" }],
  },

  teacherArea: {
    height: SCREEN_H * 0.48,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 100,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.18)",
  },
  userChip: {
    position: "absolute",
    top: 14,
    left: 14,
    zIndex: 2,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(15, 18, 32, 0.72)",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 8,
    paddingRight: 12,
  },
  userAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#E5E7EB",
  },
  userAvatarFallback: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: PRIMARY,
    alignItems: "center",
    justifyContent: "center",
  },
  userAvatarInitial: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 12,
    color: "#ffffff",
  },
  userName: {
    fontFamily: "Poppins-Medium",
    fontSize: 12,
    color: "#ffffff",
    maxWidth: 140,
  },
  userRole: {
    fontFamily: "Poppins-Regular",
    fontSize: 10,
    color: "#D1D5DB",
  },
  mascot: {
    width: "75%",
    height: "80%",
    zIndex: 1,
  },
  speechBubble: {
    position: "absolute",
    bottom: 20,
    left: 14,
    right: 14,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  speechTexts: {
    flex: 1,
  },
  captionRow: {
    marginBottom: 8,
  },
  captionRowLast: {
    marginBottom: 0,
  },
  captionSpeaker: {
    fontFamily: "Poppins-Medium",
    fontSize: 11,
    marginBottom: 2,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  captionSpeakerTeacher: {
    color: PRIMARY,
  },
  captionSpeakerUser: {
    color: GREEN,
  },
  captionPlaceholder: {
    fontFamily: "Poppins-Regular",
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
  },
  speechMain: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 16,
    color: "#0D132B",
    lineHeight: 22,
  },
  speechTail: {
    position: "absolute",
    bottom: -10,
    left: 28,
    width: 0,
    height: 0,
    borderStyle: "solid",
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderTopWidth: 10,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderTopColor: "#ffffff",
  },
  connectingBadge: {
    position: "absolute",
    bottom: 20,
    left: 14,
    right: 14,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    alignItems: "center",
  },
  errorBadge: {
    backgroundColor: "rgba(255, 235, 235, 0.95)",
  },
  connectingText: {
    fontFamily: "Poppins-Medium",
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
  },
  errorTextBadge: {
    color: END_CALL_RED,
  },
  mutedHint: {
    marginHorizontal: 16,
    marginTop: 8,
    backgroundColor: "#FEF3C7",
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: "center",
  },
  mutedHintText: {
    fontFamily: "Poppins-Medium",
    fontSize: 12,
    color: "#92400E",
  },
  controls: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 20,
    paddingBottom: 12,
    paddingHorizontal: 12,
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    gap: 10,
  },
  micButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: PRIMARY,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 14,
    elevation: 8,
  },
  micButtonListening: {
    backgroundColor: GREEN,
    shadowColor: GREEN,
    transform: [{ scale: 1.06 }],
  },
  micButtonDisabled: {
    backgroundColor: "#E5E7EB",
    shadowOpacity: 0,
    elevation: 0,
  },
  micLabel: {
    fontFamily: "Poppins-Medium",
    fontSize: 13,
    color: "#6B7280",
    textAlign: "center",
  },
  feedbackCard: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginTop: 4,
    marginBottom: 8,
    backgroundColor: "#ffffff",
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  feedbackColumn: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  feedbackLabel: {
    fontFamily: "Poppins-Medium",
    fontSize: 13,
    color: "#0D132B",
  },
  feedbackValue: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 14,
  },
  feedbackDivider: {
    width: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 2,
  },
});
