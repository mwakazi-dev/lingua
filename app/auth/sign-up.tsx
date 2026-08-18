import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Modal,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useState, useRef } from "react";
import { Ionicons } from "@expo/vector-icons";
import { images } from "@/constants/images";
import { useSignUp, useOAuth } from "@clerk/expo";
import { posthog } from "@/lib/posthog";

const inputShadow = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.05,
  shadowRadius: 4,
  elevation: 2,
};

const socialButtonShadow = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.06,
  shadowRadius: 4,
  elevation: 2,
};

export default function SignUpScreen() {
  const router = useRouter();
  const { signUp, errors, fetchStatus } = useSignUp();
  const { startOAuthFlow: startGoogleOAuth } = useOAuth({ strategy: "oauth_google" });
  const { startOAuthFlow: startFacebookOAuth } = useOAuth({ strategy: "oauth_facebook" });
  const { startOAuthFlow: startAppleOAuth } = useOAuth({ strategy: "oauth_apple" });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpError, setOtpError] = useState("");
  const otpRefs = useRef<(TextInput | null)[]>([]);

  const isLoading = fetchStatus === "fetching";

  const globalError =
    errors?.global?.[0]?.message ??
    errors?.fields?.emailAddress?.message ??
    errors?.fields?.password?.message ?? "";

  async function handleSignUp() {
    const { error } = await signUp.password({ emailAddress: email, password });
    if (error) return;
    await signUp.verifications.sendEmailCode();
    setShowModal(true);
  }

  async function handleVerify(updatedOtp?: string[]) {
    const code = (updatedOtp ?? otp).join("");
    if (code.length < 6) return;
    setOtpError("");
    const { error } = await signUp.verifications.verifyEmailCode({ code });
    if (error) {
      setOtpError(error.message ?? "Invalid code. Please try again.");
      setOtp(["", "", "", "", "", ""]);
      otpRefs.current[0]?.focus();
      return;
    }
    if (signUp.status === "complete") {
      const { error: finalizeError } = await signUp.finalize();
      if (finalizeError) {
        setOtpError(finalizeError.message ?? "Something went wrong. Please try again.");
        return;
      }
      posthog?.capture("sign_up_completed", { auth_method: "email_password" });
      setShowModal(false);
    }
  }

  async function handleResend() {
    await signUp.verifications.sendEmailCode();
    setOtp(["", "", "", "", "", ""]);
    setOtpError("");
    otpRefs.current[0]?.focus();
  }

  async function handleOAuth(provider: "google" | "facebook" | "apple") {
    const startFlow =
      provider === "google" ? startGoogleOAuth :
      provider === "facebook" ? startFacebookOAuth :
      startAppleOAuth;
    const { createdSessionId, setActive } = await startFlow();
    if (createdSessionId && setActive) {
      await setActive({ session: createdSessionId });
      posthog?.capture("sign_up_completed", { auth_method: provider });
    }
  }

  function handleOtpChange(value: string, index: number) {
    if (!/^\d*$/.test(value)) return;

    const updated = [...otp];
    updated[index] = value.slice(-1);
    setOtp(updated);

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }

    if (value && index === 5) {
      const code = updated.join("");
      if (code.length === 6) {
        handleVerify(updated);
      }
    }
  }

  function handleOtpKeyPress(key: string, index: number) {
    if (key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Back button */}
        <TouchableOpacity
          className="w-10 h-10 items-center justify-center rounded-xl"
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={24} color="#0d132b" />
        </TouchableOpacity>

        {/* Header */}
        <View className="mt-5">
          <Text
            className="text-[28px] text-text-primary"
            style={{ fontFamily: "Poppins-Bold", lineHeight: 36 }}
          >
            Create your account
          </Text>
          <Text
            className="mt-1 text-body-md text-text-secondary"
            style={{ fontFamily: "Poppins-Regular" }}
          >
            Start your language journey today ✨
          </Text>
        </View>

        {/* Mascot */}
        <View className="items-center mt-5 mb-6">
          <Image
            source={images.mascotAuth}
            className="w-36 h-36"
            resizeMode="contain"
          />
        </View>

        {/* Email Input */}
        <View
          className="bg-white border border-border rounded-2xl px-4 pt-3 pb-3 mb-3"
          style={inputShadow}
        >
          <Text
            className="text-caption text-text-secondary mb-1"
            style={{ fontFamily: "Poppins-Medium" }}
          >
            Email
          </Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="alex@gmail.com"
            placeholderTextColor="#c4c9d4"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.textInput}
          />
        </View>

        {/* Password Input */}
        <View
          className="bg-white border border-border rounded-2xl px-4 pt-3 pb-3 mb-5"
          style={inputShadow}
        >
          <Text
            className="text-caption text-text-secondary mb-1"
            style={{ fontFamily: "Poppins-Medium" }}
          >
            Password
          </Text>
          <View className="flex-row items-center">
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              placeholderTextColor="#c4c9d4"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              style={[styles.textInput, { flex: 1 }]}
            />
            <TouchableOpacity
              onPress={() => setShowPassword((v) => !v)}
              activeOpacity={0.7}
              className="ml-2"
            >
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={20}
                color="#9ca3af"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Error message */}
        {!!globalError && (
          <Text
            className="text-body-sm text-red-500 mb-3 text-center"
            style={{ fontFamily: "Poppins-Regular" }}
          >
            {globalError}
          </Text>
        )}

        {/* Sign Up Button */}
        <TouchableOpacity
          className="bg-primary rounded-2xl py-4 items-center mb-5"
          onPress={handleSignUp}
          activeOpacity={0.85}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text
              className="text-base text-white"
              style={{ fontFamily: "Poppins-SemiBold" }}
            >
              Sign Up
            </Text>
          )}
        </TouchableOpacity>

        {/* Divider */}
        <View className="flex-row items-center mb-5">
          <View className="flex-1 h-px bg-border" />
          <Text
            className="mx-3 text-body-sm text-text-secondary"
            style={{ fontFamily: "Poppins-Regular" }}
          >
            or continue with
          </Text>
          <View className="flex-1 h-px bg-border" />
        </View>

        {/* Social Buttons */}
        <View className="gap-3">
          <TouchableOpacity
            className="flex-row items-center bg-white border border-border rounded-2xl py-3.5 px-5"
            style={socialButtonShadow}
            activeOpacity={0.8}
            onPress={() => handleOAuth("google")}
          >
            <Ionicons name="logo-google" size={20} color="#EA4335" style={{ marginRight: 12 }} />
            <Text
              className="text-base text-text-primary"
              style={{ fontFamily: "Poppins-Medium" }}
            >
              Continue with Google
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row items-center bg-white border border-border rounded-2xl py-3.5 px-5"
            style={socialButtonShadow}
            activeOpacity={0.8}
            onPress={() => handleOAuth("facebook")}
          >
            <Ionicons name="logo-facebook" size={20} color="#1877F2" style={{ marginRight: 12 }} />
            <Text
              className="text-base text-text-primary"
              style={{ fontFamily: "Poppins-Medium" }}
            >
              Continue with Facebook
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row items-center bg-white border border-border rounded-2xl py-3.5 px-5"
            style={socialButtonShadow}
            activeOpacity={0.8}
            onPress={() => handleOAuth("apple")}
          >
            <Ionicons name="logo-apple" size={20} color="#0d132b" style={{ marginRight: 12 }} />
            <Text
              className="text-base text-text-primary"
              style={{ fontFamily: "Poppins-Medium" }}
            >
              Continue with Apple
            </Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View className="flex-row items-center justify-center mt-8 mb-4">
          <Text
            className="text-body-sm text-text-secondary"
            style={{ fontFamily: "Poppins-Regular" }}
          >
            Already have an account?{" "}
          </Text>
          <TouchableOpacity
            onPress={() => router.replace("/auth/sign-in")}
            activeOpacity={0.7}
          >
            <Text
              className="text-body-sm text-primary"
              style={{ fontFamily: "Poppins-SemiBold" }}
            >
              Log in
            </Text>
          </TouchableOpacity>
        </View>

        {/* CAPTCHA placeholder (required for Clerk bot protection on web) */}
        <View nativeID="clerk-captcha" />
      </ScrollView>

      {/* Verification Modal */}
      <Modal
        visible={showModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowModal(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalOverlay}
        >
          <TouchableOpacity
            style={styles.modalBackdrop}
            activeOpacity={1}
            onPress={() => setShowModal(false)}
          />
          <View style={styles.modalCard}>
            {/* Handle bar */}
            <View className="w-10 h-1 bg-border rounded-full self-center mb-5" />

            <Text
              className="text-[22px] text-text-primary text-center"
              style={{ fontFamily: "Poppins-Bold", lineHeight: 30 }}
            >
              Check your email
            </Text>
            <Text
              className="text-body-md text-text-secondary text-center mt-2 mb-7"
              style={{ fontFamily: "Poppins-Regular" }}
            >
              We sent a 6-digit verification code to{"\n"}
              <Text className="text-text-primary" style={{ fontFamily: "Poppins-SemiBold" }}>
                {email || "your email"}
              </Text>
            </Text>

            {/* OTP Boxes */}
            <View className="flex-row justify-center gap-3 mb-6">
              {otp.map((digit, i) => (
                <TextInput
                  key={i}
                  ref={(ref) => { otpRefs.current[i] = ref; }}
                  value={digit}
                  onChangeText={(val) => handleOtpChange(val, i)}
                  onKeyPress={({ nativeEvent }) => handleOtpKeyPress(nativeEvent.key, i)}
                  keyboardType="number-pad"
                  maxLength={1}
                  textAlign="center"
                  style={[
                    styles.otpBox,
                    digit ? styles.otpBoxFilled : null,
                  ]}
                />
              ))}
            </View>

            {!!otpError && (
              <Text
                className="text-body-sm text-red-500 text-center mb-3"
                style={{ fontFamily: "Poppins-Regular" }}
              >
                {otpError}
              </Text>
            )}

            {isLoading && (
              <ActivityIndicator color="#6c4ef5" style={{ marginBottom: 12 }} />
            )}

            <Text
              className="text-body-sm text-text-secondary text-center mb-5"
              style={{ fontFamily: "Poppins-Regular" }}
            >
              Didn&apos;t receive the code?{" "}
              <Text
                className="text-primary"
                style={{ fontFamily: "Poppins-SemiBold" }}
                onPress={handleResend}
              >
                Resend
              </Text>
            </Text>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 24,
  },
  textInput: {
    fontFamily: "Poppins-Regular",
    fontSize: 15,
    color: "#0d132b",
    padding: 0,
    margin: 0,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  modalCard: {
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 16,
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  otpBox: {
    width: 48,
    height: 56,
    borderWidth: 1.5,
    borderColor: "#e5e7eb",
    borderRadius: 14,
    fontSize: 22,
    fontFamily: "Poppins-SemiBold",
    color: "#0d132b",
    backgroundColor: "#f6f7fb",
  },
  otpBoxFilled: {
    borderColor: "#6c4ef5",
    backgroundColor: "#ede9fe",
  },
});
