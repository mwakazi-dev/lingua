import { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LanguageCard } from "@/components/LanguageCard";
import { languages } from "@/data/languages";
import { images } from "@/constants/images";
import { useLanguageStore } from "@/store/useLanguageStore";
import type { LanguageId } from "@/types/learning";
import { posthog } from "@/lib/posthog";

export default function LanguageSelectionScreen() {
  const router = useRouter();
  const storedLanguageId = useLanguageStore((state) => state.selectedLanguageId);
  const setSelectedLanguage = useLanguageStore((state) => state.setSelectedLanguage);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<LanguageId>(
    storedLanguageId ?? "spanish",
  );

  const filteredLanguages = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return languages;

    return languages.filter((language) => {
      return (
        language.name.toLowerCase().includes(normalized) ||
        language.nativeName.toLowerCase().includes(normalized) ||
        language.code.toLowerCase().includes(normalized)
      );
    });
  }, [query]);

  function handleSelect(id: LanguageId) {
    setSelectedId(id);
    setSelectedLanguage(id);
    posthog?.capture("language_selected", { language_id: id });
  }

  function handleContinue() {
    posthog?.capture("language_selection_completed", {
      language_id: selectedId,
    });
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }} edges={["top"]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        {/* Header */}
        <View className="h-11 items-center justify-center px-6">
          <TouchableOpacity
            className="absolute left-4 w-10 h-10 items-center justify-center"
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <Ionicons name="chevron-back" size={24} color="#0d132b" />
          </TouchableOpacity>
          <Text
            className="text-[18px] text-text-primary"
            style={{ fontFamily: "Poppins-SemiBold" }}
          >
            Choose a language
          </Text>
        </View>

        {/* Search */}
        <View className="px-6 mt-4">
          <View className="flex-row items-center h-[52px] rounded-full border border-border bg-white px-4">
            <Ionicons name="search-outline" size={20} color="#9ca3af" />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search languages"
              placeholderTextColor="#9ca3af"
              autoCapitalize="none"
              autoCorrect={false}
              style={styles.searchInput}
            />
          </View>
        </View>

        <ScrollView
          className="flex-1"
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {!query.trim() && (
            <Text
              className="text--h4 mb-2"
              style={{ fontFamily: "Poppins-SemiBold" }}
            >
              Popular
            </Text>
          )}

          {filteredLanguages.length === 0 ? (
            <Text className="text--body-sm text-center mt-8">
              No languages found
            </Text>
          ) : (
            <View className="gap-1">
              {filteredLanguages.map((language) => (
                <LanguageCard
                  key={language.id}
                  language={language}
                  selected={language.id === selectedId}
                  onPress={() => handleSelect(language.id)}
                />
              ))}
            </View>
          )}
        </ScrollView>

        {/* Confirmation button — replaces "See all languages" */}
        <View className="px-6 pt-2 pb-3">
          <TouchableOpacity
            className="btn--primary"
            onPress={handleContinue}
            activeOpacity={0.85}
          >
            <Text className="btn--primary__label">Continue</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.earthWrap} pointerEvents="none">
          <Image
            source={images.earth}
            style={styles.earthImage}
            resizeMode="contain"
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const SCREEN_WIDTH = Dimensions.get("window").width;
const EARTH_SIZE = SCREEN_WIDTH * 1.2;

const styles = StyleSheet.create({
  searchInput: {
    flex: 1,
    marginLeft: 10,
    padding: 0,
    fontFamily: "Poppins-Regular",
    fontSize: 15,
    color: "#0d132b",
  },
  listContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 8,
  },
  earthWrap: {
    width: SCREEN_WIDTH,
    height: 220,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  earthImage: {
    width: EARTH_SIZE,
    height: EARTH_SIZE,
    marginBottom: -(EARTH_SIZE * 0.16),
  },
});
