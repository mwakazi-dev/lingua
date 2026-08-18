import { View, Text, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { images } from "@/constants/images";
import { posthog } from "@/lib/posthog";

const bubbleShadow = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.08,
  shadowRadius: 10,
  elevation: 4,
};

export default function OnboardingScreen() {
  const router = useRouter();

  function handleGetStarted() {
    posthog?.capture("onboarding_started");
    router.push("/auth/sign-up" as never);
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }}>
      <View className="flex-1 px-6">
        {/* Logo Row */}
        <View className="flex-row items-center justify-center mt-6 gap-2">
          <Image
            source={images.mascotLogo}
            className="w-9 h-9"
            resizeMode="contain"
          />
          <Text
            className="text-[22px] text-text-primary"
            style={{ fontFamily: "Poppins-Bold" }}
          >
            muolingo
          </Text>
        </View>

        {/* Headline */}
        <View className="mt-8">
          <Text
            className="text-[34px] leading-10.5 text-text-primary"
            style={{ fontFamily: "Poppins-Bold" }}
          >
            Your AI language
          </Text>
          <View className="flex-row items-end">
            <Text
              className="text-[34px] leading-10.5 text-primary"
              style={{ fontFamily: "Poppins-Bold" }}
            >
              teacher
            </Text>
            <Text
              className="text-[34px] leading-10.5 text-text-primary"
              style={{ fontFamily: "Poppins-Bold" }}
            >
              .
            </Text>
          </View>
        </View>

        {/* Subtitle */}
        <Text
          className="mt-3 text-body-md leading-5.5 text-text-secondary"
          style={{ fontFamily: "Poppins-Regular" }}
        >
          Real conversations, personalized{"\n"}lessons, anytime, anywhere.
        </Text>

        {/* Illustration with floating speech bubbles */}
        <View className="flex-1 relative items-center justify-center mt-2">
          {/* Hello! bubble — left */}
          <View
            className="absolute left-0 top-[35%] rounded-2xl px-4 py-2.5 bg-white border border-[#efefef] z-10"
            style={bubbleShadow}
          >
            <Text
              className="text-base text-text-primary"
              style={{ fontFamily: "Poppins-SemiBold" }}
            >
              Hello!
            </Text>
          </View>

          {/* Mascot */}
          <Image
            source={images.mascotWelcome}
            className="w-65 h-70"
            resizeMode="contain"
          />

          {/* ¡Hola! bubble — top right */}
          <View
            className="absolute right-0 top-[10%] rounded-2xl px-4 py-2.5 bg-[#ede9fe] z-10"
            style={bubbleShadow}
          >
            <Text
              className="text-base text-primary"
              style={{ fontFamily: "Poppins-SemiBold" }}
            >
              ¡Hola!
            </Text>
          </View>

          {/* 你好！bubble — bottom right */}
          <View
            className="absolute right-0 bottom-[20%] rounded-2xl px-4 py-2.5 bg-[#fff0f0] z-10"
            style={bubbleShadow}
          >
            <Text
              className="text-base text-[#e53935]"
              style={{ fontFamily: "Poppins-SemiBold" }}
            >
              你好！
            </Text>
          </View>
        </View>

        {/* Get Started Button */}
        <TouchableOpacity
          className="flex-row items-center justify-center bg-primary rounded-2xl py-4.25 mb-6"
          onPress={handleGetStarted}
          activeOpacity={0.85}
        >
          <Text
            className="text-base text-white mr-2"
            style={{ fontFamily: "Poppins-SemiBold" }}
          >
            Get Started
          </Text>
          <Text
            className="text-xl text-white leading-5.5"
            style={{ fontFamily: "Poppins-SemiBold" }}
          >
            ›
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
