import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text className="text--h2 mb-2">Duolingo 2 app</Text>
      <TouchableOpacity
        style={styles.link}
        onPress={() => router.push("/onboarding")}
        activeOpacity={0.75}
      >
        <Text style={styles.linkText}>Open Onboarding →</Text>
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
