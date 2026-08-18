import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useAuth } from "@clerk/expo";
import { useRouter } from "expo-router";

export default function Index() {
  const { signOut } = useAuth();
  const router = useRouter();

  async function handleSignOut() {
    await signOut();
    router.replace("/onboarding");
  }

  return (
    <View style={styles.container}>
      <Text className="text--h2 mb-2">Duolingo 2 app</Text>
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
