import {
  ScrollView,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useUser } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { useLanguageStore } from "@/store/useLanguageStore";
import { getLanguageById } from "@/data/languages";
import { getUnitsByLanguageId } from "@/data/units";
import { getLessonsByUnitId } from "@/data/lessons";
import { images } from "@/constants/images";

const PURPLE = "#5B4FE8";

type PlanItem = {
  id: string;
  iconName: keyof typeof Ionicons.glyphMap;
  iconBg: string;
  title: string;
  subtitle: string;
  completed: boolean;
};

export default function HomeScreen() {
  const { user } = useUser();
  const selectedLanguageId = useLanguageStore(
    (state) => state.selectedLanguageId,
  );

  const language = selectedLanguageId
    ? getLanguageById(selectedLanguageId)
    : null;
  const units = selectedLanguageId
    ? getUnitsByLanguageId(selectedLanguageId)
    : [];
  const currentUnit = units[0] ?? null;
  const unitLessons = currentUnit ? getLessonsByUnitId(currentUnit.id) : [];
  const firstLesson = unitLessons[0] ?? null;

  const firstName = user?.firstName ?? "there";
  const currentXP = 15;
  const goalXP = 20;
  const streakDays = 12;
  const xpProgress = Math.min(currentXP / goalXP, 1);

  const todayPlan: PlanItem[] = [
    {
      id: "lesson",
      iconName: "book",
      iconBg: "#4B7BF5",
      title: "Lesson",
      subtitle: firstLesson?.title ?? "At the café",
      completed: true,
    },
    {
      id: "conversation",
      iconName: "headset",
      iconBg: PURPLE,
      title: "AI Conversation",
      subtitle: "Talk about your day",
      completed: false,
    },
    {
      id: "words",
      iconName: "chatbubble",
      iconBg: "#EF4444",
      title: "New words",
      subtitle: `${firstLesson?.vocabulary?.length ?? 10} words`,
      completed: false,
    },
  ];

  const greeting = language
    ? `${language.greeting}, ${firstName}! 👋`
    : `Hey, ${firstName}! 👋`;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ── Header ───────────────────────────────── */}
        <View className="flex-row items-center justify-between px-5 pt-3 pb-1">
          <View className="flex-row items-center gap-2.5">
            {language ? (
              <Image
                source={{ uri: language.flagEmoji }}
                style={styles.flagImage}
              />
            ) : (
              <View style={styles.flagPlaceholder}>
                <Ionicons name="globe-outline" size={20} color="#9CA3AF" />
              </View>
            )}
            <Text style={styles.greetingText}>{greeting}</Text>
          </View>

          <View className="flex-row items-center gap-3">
            <View className="flex-row items-center gap-1">
              <Image source={images.streakFire} style={styles.streakIcon} />
              <Text style={styles.streakCount}>{streakDays}</Text>
            </View>
            <TouchableOpacity activeOpacity={0.7}>
              <Ionicons name="notifications-outline" size={24} color="#111827" />
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Daily Goal Card ───────────────────────── */}
        <View style={styles.goalCard} className="mx-5 mt-4 rounded-2xl p-5 flex-row items-center justify-between">
          <View className="flex-1 pr-3">
            <Text style={styles.goalLabel}>Daily goal</Text>
            <View className="flex-row items-baseline gap-1 mt-0.5">
              <Text style={styles.goalXPCurrent}>{currentXP}</Text>
              <Text style={styles.goalXPTotal}>/ {goalXP} XP</Text>
            </View>
            <View style={styles.progressTrack} className="mt-3 rounded-full overflow-hidden">
              <View
                style={[styles.progressFill, { width: `${xpProgress * 100}%` }]}
              />
            </View>
          </View>
          <Image
            source={images.treasure}
            style={styles.treasureImage}
            resizeMode="contain"
          />
        </View>

        {/* ── Continue Learning Banner ──────────────── */}
        {language && currentUnit && (
          <View style={styles.continueBanner} className="mx-5 mt-4 rounded-2xl overflow-hidden">
            <View className="flex-row items-center justify-between px-5 py-5">
              <View className="flex-1">
                <Text style={styles.continueLabel}>Continue learning</Text>
                <Text style={styles.continueLanguage}>{language.name}</Text>
                <Text style={styles.continueLevel}>
                  {currentUnit.cefrLevel} • Unit {currentUnit.order}
                </Text>
                <TouchableOpacity style={styles.continueBtn} activeOpacity={0.85}>
                  <Text style={styles.continueBtnText}>Continue</Text>
                </TouchableOpacity>
              </View>
              <Image
                source={images.palace}
                style={styles.palaceImage}
                resizeMode="contain"
              />
            </View>
          </View>
        )}

        {/* ── Today's Plan ──────────────────────────── */}
        <View className="mx-5 mt-6">
          <View className="flex-row items-center justify-between mb-3">
            <Text style={styles.sectionTitle}>Today's plan</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.viewAllText}>View all</Text>
            </TouchableOpacity>
          </View>

          {todayPlan.map((item, index) => (
            <View
              key={item.id}
              className="flex-row items-center py-3"
              style={index < todayPlan.length - 1 ? styles.planItemBorder : undefined}
            >
              <View
                style={[styles.planIconBox, { backgroundColor: item.iconBg }]}
                className="rounded-xl items-center justify-center mr-3"
              >
                <Ionicons name={item.iconName} size={20} color="#ffffff" />
              </View>
              <View className="flex-1">
                <Text style={styles.planItemTitle}>{item.title}</Text>
                <Text style={styles.planItemSubtitle}>{item.subtitle}</Text>
              </View>
              {item.completed ? (
                <View style={[styles.checkCircle, { backgroundColor: PURPLE }]}>
                  <Ionicons name="checkmark" size={15} color="#ffffff" />
                </View>
              ) : (
                <View style={styles.emptyCircle} />
              )}
            </View>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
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
  flagImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  flagPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  greetingText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 17,
    color: "#111827",
  },
  streakIcon: {
    width: 22,
    height: 22,
    resizeMode: "contain",
  },
  streakCount: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 15,
    color: "#111827",
  },
  // Daily Goal
  goalCard: {
    backgroundColor: "#FFF3E8",
  },
  goalLabel: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: "#6B7280",
  },
  goalXPCurrent: {
    fontFamily: "Poppins-Bold",
    fontSize: 26,
    color: "#111827",
    lineHeight: 32,
  },
  goalXPTotal: {
    fontFamily: "Poppins-Regular",
    fontSize: 18,
    color: "#9CA3AF",
  },
  progressTrack: {
    height: 10,
    backgroundColor: "#E5E7EB",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#F97316",
    borderRadius: 999,
  },
  treasureImage: {
    width: 76,
    height: 76,
  },
  // Continue Learning
  continueBanner: {
    backgroundColor: PURPLE,
  },
  continueLabel: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
  },
  continueLanguage: {
    fontFamily: "Poppins-Bold",
    fontSize: 28,
    color: "#ffffff",
    marginTop: 2,
  },
  continueLevel: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: "rgba(255,255,255,0.8)",
    marginTop: 2,
  },
  continueBtn: {
    marginTop: 14,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingVertical: 9,
    paddingHorizontal: 22,
    alignSelf: "flex-start",
  },
  continueBtnText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 14,
    color: PURPLE,
  },
  palaceImage: {
    width: 110,
    height: 120,
  },
  // Today's Plan
  sectionTitle: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 17,
    color: "#111827",
  },
  viewAllText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 14,
    color: PURPLE,
  },
  planItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  planIconBox: {
    width: 44,
    height: 44,
  },
  planItemTitle: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 15,
    color: "#111827",
  },
  planItemSubtitle: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: "#6B7280",
    marginTop: 2,
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#D1D5DB",
  },
});
