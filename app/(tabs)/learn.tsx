import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { useRouter } from "expo-router";
import { useLanguageStore } from "@/store/useLanguageStore";
import { useLessonStore } from "@/store/useLessonStore";
import { getUnitsByLanguageId } from "@/data/units";
import { getLessonsByUnitId } from "@/data/lessons";
import { getLanguageById } from "@/data/languages";
import { images } from "@/constants/images";
import type { Unit } from "@/types/learning";

const PRIMARY = "#6C4EF5";
const GREEN = "#21C16B";
const GRAY = "#9CA3AF";

type UnitStatus = "completed" | "current" | "locked";

const UNIT_CARD_IMAGES = [
  images.mascotWelcome,
  images.earth,
  images.palace,
  images.treasure,
  images.mascotAuth,
  images.earth,
];

// Picsum hero backgrounds keyed by unit theme keyword
function getHeroImageUri(unitTitle: string, seed: string): string {
  const title = unitTitle.toLowerCase();
  if (title.includes("café") || title.includes("cafe") || title.includes("food") || title.includes("restaurant")) {
    return `https://picsum.photos/seed/cafe-${seed}/800/500`;
  }
  if (title.includes("travel") || title.includes("transport") || title.includes("station") || title.includes("direction")) {
    return `https://picsum.photos/seed/travel-${seed}/800/500`;
  }
  if (title.includes("shopping")) {
    return `https://picsum.photos/seed/market-${seed}/800/500`;
  }
  if (title.includes("family") || title.includes("friend")) {
    return `https://picsum.photos/seed/family-${seed}/800/500`;
  }
  return `https://picsum.photos/seed/greet-${seed}/800/500`;
}

function getUnitStatus(
  unit: Unit,
  allUnits: Unit[],
  completedLessonIds: string[],
): UnitStatus {
  const unitLessons = getLessonsByUnitId(unit.id);
  const allComplete =
    unitLessons.length > 0 &&
    unitLessons.every((l) => completedLessonIds.includes(l.id));

  if (allComplete) return "completed";

  // First not-fully-completed unit is "current"
  const currentUnit = allUnits.find((u) => {
    const lessons = getLessonsByUnitId(u.id);
    return (
      lessons.length === 0 ||
      !lessons.every((l) => completedLessonIds.includes(l.id))
    );
  });

  if (currentUnit?.id === unit.id) return "current";
  return "locked";
}

export default function LearnScreen() {
  const [activeTab, setActiveTab] = useState<"lessons" | "practice">(
    "lessons",
  );
  const router = useRouter();
  const selectedLanguageId = useLanguageStore(
    (state) => state.selectedLanguageId,
  );
  const completedLessonIds = useLessonStore(
    (state) => state.completedLessonIds,
  );

  const language = selectedLanguageId
    ? getLanguageById(selectedLanguageId)
    : null;
  const units = selectedLanguageId
    ? getUnitsByLanguageId(selectedLanguageId)
    : [];

  // Find the current (first incomplete) unit
  const currentUnit =
    units.find((u) => {
      const lessons = getLessonsByUnitId(u.id);
      return (
        lessons.length === 0 ||
        !lessons.every((l) => completedLessonIds.includes(l.id))
      );
    }) ?? units[units.length - 1];

  // Total lesson count across all units
  const allLessons = units.flatMap((u) => getLessonsByUnitId(u.id));
  const completedCount = allLessons.filter((l) =>
    completedLessonIds.includes(l.id),
  ).length;

  if (!language || units.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View className="flex-1 items-center justify-center px-6">
          <Image
            source={images.mascotWelcome}
            style={styles.emptyMascot}
            resizeMode="contain"
          />
          <Text style={styles.emptyTitle}>No language selected</Text>
          <Text style={styles.emptySubtitle}>
            Choose a language from the Home tab to start learning.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const heroImageUri = getHeroImageUri(
    currentUnit?.title ?? "greetings",
    selectedLanguageId ?? "default",
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ── Header ──────────────────────────────────────────── */}
        <View className="flex-row items-center justify-between px-5 pt-2 pb-3">
          <TouchableOpacity activeOpacity={0.7} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={22} color="#0D132B" />
          </TouchableOpacity>

          <View className="flex-1 items-center">
            <Text style={styles.headerTitle}>
              {currentUnit?.title ?? language.name}
            </Text>
            <Text style={styles.headerSubtitle}>
              Unit {currentUnit?.order ?? 1} •{" "}
              {currentUnit ? currentUnit.order : 1} / {units.length} lessons
            </Text>
          </View>

          <TouchableOpacity activeOpacity={0.7} style={styles.bookmarkBtn}>
            <Ionicons name="bookmark-outline" size={22} color={PRIMARY} />
          </TouchableOpacity>
        </View>

        {/* ── Hero Image ──────────────────────────────────────── */}
        <View style={styles.heroContainer}>
          <Image
            source={{ uri: heroImageUri }}
            style={styles.heroBg}
            resizeMode="cover"
          />
          {/* Gradient overlay for readability */}
          <View style={styles.heroOverlay} />
          {/* Mascot */}
          <Image
            source={images.mascotWelcome}
            style={styles.heroMascot}
            resizeMode="contain"
          />
        </View>

        {/* ── Tabs ───────────────────────────────────────────── */}
        <View style={styles.tabRow}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setActiveTab("lessons")}
            style={[styles.tabBtn, activeTab === "lessons" && styles.tabBtnActive]}
          >
            <Text
              style={[
                styles.tabLabel,
                activeTab === "lessons" && styles.tabLabelActive,
              ]}
            >
              Lessons
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setActiveTab("practice")}
            style={[
              styles.tabBtn,
              activeTab === "practice" && styles.tabBtnActive,
            ]}
          >
            <Text
              style={[
                styles.tabLabel,
                activeTab === "practice" && styles.tabLabelActive,
              ]}
            >
              Practice
            </Text>
          </TouchableOpacity>
        </View>

        {/* ── Lesson List ─────────────────────────────────────── */}
        {activeTab === "lessons" && (
          <View className="px-5 pt-3 pb-6">
            {units.map((unit, index) => {
              const status = getUnitStatus(unit, units, completedLessonIds);
              const unitLessons = getLessonsByUnitId(unit.id);
              const completedInUnit = unitLessons.filter((l) =>
                completedLessonIds.includes(l.id),
              ).length;

              const firstLesson = unitLessons[0];

              return (
                <UnitCard
                  key={unit.id}
                  unit={unit}
                  status={status}
                  completedInUnit={completedInUnit}
                  totalInUnit={unitLessons.length}
                  cardImage={UNIT_CARD_IMAGES[index % UNIT_CARD_IMAGES.length]}
                  onPress={
                    firstLesson && status !== "locked"
                      ? () => router.push(`/lesson/${firstLesson.id}`)
                      : undefined
                  }
                />
              );
            })}

            {/* Summary footer */}
            <View className="mt-4 items-center">
              <Text style={styles.summaryText}>
                {completedCount} of {allLessons.length} lessons completed
              </Text>
            </View>
          </View>
        )}

        {activeTab === "practice" && (
          <View className="flex-1 items-center justify-center px-6 py-16">
            <Ionicons name="construct-outline" size={48} color={GRAY} />
            <Text style={styles.emptyTitle} className="mt-4">
              Practice coming soon
            </Text>
            <Text style={styles.emptySubtitle}>
              Vocabulary reviews and exercises will appear here.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

/* ── Unit Card ─────────────────────────────────────────────────────────── */

type UnitCardProps = {
  unit: Unit;
  status: UnitStatus;
  completedInUnit: number;
  totalInUnit: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  cardImage: any;
  onPress?: () => void;
};

function UnitCard({
  unit,
  status,
  completedInUnit,
  totalInUnit,
  cardImage,
  onPress,
}: UnitCardProps) {
  const isCurrent = status === "current";
  const isCompleted = status === "completed";

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[styles.card, isCurrent && styles.cardCurrent]}
    >
      {/* Left content */}
      <View className="flex-1">
        <Text style={[styles.cardLabel, isCurrent && styles.cardLabelActive]}>
          Lesson {unit.order}
        </Text>
        <Text
          style={[styles.cardTitle, isCurrent && styles.cardTitleActive]}
          numberOfLines={1}
        >
          {unit.title}
        </Text>

        {isCurrent && (
          <Text style={styles.cardInProgress}>In progress</Text>
        )}

        {status === "locked" && totalInUnit > 0 && (
          <Text style={styles.cardLocked}>
            {completedInUnit} / {totalInUnit} lessons
          </Text>
        )}
      </View>

      {/* Right indicator */}
      {isCompleted && (
        <View style={styles.completedCircle}>
          <Ionicons name="checkmark" size={16} color="#fff" />
        </View>
      )}

      {isCurrent && (
        <Image source={cardImage} style={styles.cardImage} resizeMode="contain" />
      )}

      {status === "locked" && (
        <Ionicons name="lock-closed-outline" size={22} color={GRAY} />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  scrollContent: {
    paddingBottom: 32,
  },

  // Header
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  bookmarkBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F5F3FF",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 17,
    color: "#0D132B",
  },
  headerSubtitle: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: GRAY,
    marginTop: 1,
  },

  // Hero
  heroContainer: {
    height: 220,
    marginHorizontal: 0,
    overflow: "hidden",
    position: "relative",
  },
  heroBg: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(108, 78, 245, 0.15)",
  },
  heroMascot: {
    position: "absolute",
    bottom: -8,
    left: 24,
    width: 130,
    height: 160,
  },

  // Tabs
  tabRow: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    paddingHorizontal: 20,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 14,
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  tabBtnActive: {
    borderBottomColor: PRIMARY,
  },
  tabLabel: {
    fontFamily: "Poppins-Medium",
    fontSize: 15,
    color: GRAY,
  },
  tabLabelActive: {
    fontFamily: "Poppins-SemiBold",
    color: PRIMARY,
  },

  // Unit cards
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    // shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardCurrent: {
    borderColor: PRIMARY,
    borderWidth: 1.5,
    backgroundColor: "#FAF8FF",
  },
  cardLabel: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: GRAY,
    marginBottom: 2,
  },
  cardLabelActive: {
    color: PRIMARY,
    fontFamily: "Poppins-SemiBold",
  },
  cardTitle: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 15,
    color: "#0D132B",
  },
  cardTitleActive: {
    color: PRIMARY,
  },
  cardInProgress: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: PRIMARY,
    marginTop: 3,
  },
  cardLocked: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: GRAY,
    marginTop: 3,
  },
  completedCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: GREEN,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },
  cardImage: {
    width: 52,
    height: 52,
    marginLeft: 12,
  },

  // Empty state
  emptyMascot: {
    width: 120,
    height: 120,
    marginBottom: 16,
  },
  emptyTitle: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 18,
    color: "#0D132B",
    textAlign: "center",
    marginBottom: 8,
  },
  emptySubtitle: {
    fontFamily: "Poppins-Regular",
    fontSize: 14,
    color: GRAY,
    textAlign: "center",
    lineHeight: 22,
  },

  // Summary
  summaryText: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: GRAY,
  },
});
