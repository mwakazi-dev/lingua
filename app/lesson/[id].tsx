import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useState, useEffect } from "react";
import { getLessonById } from "@/data/lessons";
import { getLanguageById } from "@/data/languages";
import { images } from "@/constants/images";
import { useLessonStore } from "@/store/useLessonStore";

const PRIMARY = "#6C4EF5";
const GREEN = "#21C16B";
const DARK_BTN = "#1C1E2D";
const END_CALL_RED = "#E84040";

const { height: SCREEN_H } = Dimensions.get("window");

type SessionStatus = "connecting" | "active";

/* ── Helpers ─────────────────────────────────────────────────────────────── */

function scoreColor(
  value: "Excellent" | "Great" | "Good",
): string {
  if (value === "Excellent") return GREEN;
  return PRIMARY;
}

/* ── Sub-components ─────────────────────────────────────────────────────── */

type ControlBtnProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  active?: boolean;
  isEndCall?: boolean;
  onPress: () => void;
};

function ControlBtn({ icon, label, active = true, isEndCall, onPress }: ControlBtnProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={styles.controlItem}
    >
      <View
        style={[
          styles.controlCircle,
          isEndCall ? styles.controlCircleRed : styles.controlCircleDark,
          !active && !isEndCall && styles.controlCircleInactive,
        ]}
      >
        <Ionicons
          name={icon}
          size={22}
          color={!active && !isEndCall ? "#9CA3AF" : "#ffffff"}
        />
      </View>
      <Text style={styles.controlLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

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

/* ── Main Screen ─────────────────────────────────────────────────────────── */

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const markLessonComplete = useLessonStore((s) => s.markLessonComplete);

  const lesson = id ? getLessonById(id) : undefined;
  const language = lesson ? getLanguageById(lesson.languageId) : undefined;

  const [sessionStatus, setSessionStatus] = useState<SessionStatus>("connecting");
  const [micActive, setMicActive] = useState(true);
  const [subtitlesActive, setSubtitlesActive] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSessionStatus("active"), 1600);
    return () => clearTimeout(timer);
  }, []);

  function handleEndCall() {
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

  const isActive = sessionStatus === "active";
  const teacherPhrase = lesson.phrases[0];

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* ── Header ─────────────────────────────────────────────── */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={22} color="#0D132B" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>AI Teacher</Text>
          <View style={styles.statusRow}>
            <View
              style={[
                styles.statusDot,
                { backgroundColor: isActive ? GREEN : "#FFA500" },
              ]}
            />
            <Text style={styles.statusText}>
              {isActive ? "Online" : "Connecting..."}
            </Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerIconWrap}>
            <Ionicons name="videocam-outline" size={19} color="#0D132B" />
          </TouchableOpacity>
          <View style={styles.participantBadge}>
            <Text style={styles.participantCount}>12</Text>
          </View>
          <TouchableOpacity style={styles.headerIconWrap}>
            <Ionicons name="notifications-outline" size={19} color="#0D132B" />
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Teacher Area ───────────────────────────────────────── */}
      <View style={styles.teacherArea}>
        {/* Background photo — blurred room */}
        <Image
          source={{ uri: "https://picsum.photos/seed/livingroom-warm/800/700" }}
          style={StyleSheet.absoluteFillObject}
          resizeMode="cover"
        />
        {/* Subtle dark overlay for depth */}
        <View style={styles.overlay} />

        {/* AI Teacher mascot */}
        <Image
          source={images.mascotWelcome}
          style={styles.mascot}
          resizeMode="contain"
        />

        {/* Speech bubble */}
        {isActive && teacherPhrase && (
          <View style={styles.speechBubble}>
            <View style={styles.speechTexts}>
              <Text style={styles.speechMain}>{teacherPhrase.text}</Text>
              <Text style={styles.speechSub}>
                {teacherPhrase.translation} 👏
              </Text>
            </View>
            <TouchableOpacity activeOpacity={0.7}>
              <Ionicons name="volume-high" size={26} color={PRIMARY} />
            </TouchableOpacity>
            {/* Bubble tail */}
            <View style={styles.speechTail} />
          </View>
        )}

        {/* Connecting overlay */}
        {!isActive && (
          <View style={styles.connectingBadge}>
            <Text style={styles.connectingText}>Connecting to AI teacher…</Text>
          </View>
        )}
      </View>

      {/* ── Control Buttons ────────────────────────────────────── */}
      <View style={styles.controls}>
        <ControlBtn
          icon={cameraActive ? "videocam" : "videocam-off"}
          label="Camera"
          active={cameraActive}
          onPress={() => setCameraActive((v) => !v)}
        />
        <ControlBtn
          icon={micActive ? "mic" : "mic-off"}
          label="Mic"
          active={micActive}
          onPress={() => setMicActive((v) => !v)}
        />
        <ControlBtn
          icon="text"
          label="Subtitles"
          active={subtitlesActive}
          onPress={() => setSubtitlesActive((v) => !v)}
        />
        <ControlBtn
          icon="call"
          label="End Call"
          isEndCall
          onPress={handleEndCall}
        />
      </View>

      {/* ── Feedback Card ──────────────────────────────────────── */}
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

  // Header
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
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  participantBadge: {
    height: 28,
    paddingHorizontal: 10,
    borderRadius: 14,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  participantCount: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 13,
    color: "#0D132B",
  },

  // Teacher area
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

  // Mascot — in normal flex flow so centering works
  mascot: {
    width: "75%",
    height: "80%",
    zIndex: 1,
  },

  // Speech bubble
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
    marginRight: 12,
  },
  speechMain: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 16,
    color: "#0D132B",
    lineHeight: 22,
  },
  speechSub: {
    fontFamily: "Poppins-Regular",
    fontSize: 14,
    color: "#374151",
    lineHeight: 20,
    marginTop: 2,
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

  // Connecting
  connectingBadge: {
    position: "absolute",
    bottom: 20,
    left: 14,
    right: 14,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  connectingText: {
    fontFamily: "Poppins-Medium",
    fontSize: 14,
    color: "#6B7280",
  },

  // Controls
  controls: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 18,
    paddingHorizontal: 12,
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  controlItem: {
    alignItems: "center",
    gap: 6,
  },
  controlCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  controlCircleDark: {
    backgroundColor: DARK_BTN,
  },
  controlCircleInactive: {
    backgroundColor: "#E5E7EB",
  },
  controlCircleRed: {
    backgroundColor: END_CALL_RED,
  },
  controlLabel: {
    fontFamily: "Poppins-Regular",
    fontSize: 11,
    color: "#6B7280",
  },

  // Feedback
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
