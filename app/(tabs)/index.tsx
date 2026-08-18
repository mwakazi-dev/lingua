import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuth } from "@clerk/expo";
import { useRouter } from "expo-router";
import { useLanguageStore } from "@/store/useLanguageStore";
import { getLanguageById } from "@/data/languages";

export default function HomeScreen() {
  const { signOut } = useAuth();
  const router = useRouter();
  const selectedLanguageId = useLanguageStore((state) => state.selectedLanguageId);
  const clearSelectedLanguage = useLanguageStore(
    (state) => state.clearSelectedLanguage,
  );

  const language = selectedLanguageId ? getLanguageById(selectedLanguageId) : null;

  async function handleSignOut() {
    await signOut();
    router.replace("/onboarding");
  }

  async function handleClearStorage() {
    await AsyncStorage.clear();
    clearSelectedLanguage();
  }

  return (
    <View style={styles.container}>
      <Text className="text--h2 mb-2">Duolingo 2 app</Text>

      {language && (
        <View style={styles.languageCard}>
          <Image
            source={{ uri: language.flagEmoji }}
            style={styles.flag}
            resizeMode="cover"
          />
          <View style={styles.languageInfo}>
            <Text style={styles.languageName}>{language.name}</Text>
            <Text style={styles.languageGreeting}>{language.greeting}</Text>
          </View>
        </View>
      )}
      <TouchableOpacity
        style={styles.link}
        onPress={() => router.push("/language")}
        activeOpacity={0.75}
      >
        <Text style={styles.linkText}>Choose a language →</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.link}
        onPress={handleSignOut}
        activeOpacity={0.75}
      >
        <Text style={styles.linkText}>Sign Out →</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.link}
        onPress={handleClearStorage}
        activeOpacity={0.75}
      >
        <Text style={styles.linkText}>Clear storage (test)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },
  languageCard: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#f5f3ff",
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#6c4ef5",
  },
  flag: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  languageInfo: {
    marginLeft: 12,
  },
  languageName: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 16,
    color: "#0d132b",
  },
  languageGreeting: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: "#6b7280",
    marginTop: 1,
  },
  link: {
    marginTop: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "#6c4ef5",
    borderRadius: 12,
  },
  linkText: {
    color: "#ffffff",
    fontFamily: "Poppins-SemiBold",
    fontSize: 15,
  },
});
