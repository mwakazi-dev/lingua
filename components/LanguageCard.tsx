import { View, Text, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { Language } from "@/types/learning";

type LanguageCardProps = {
  language: Language;
  selected: boolean;
  onPress: () => void;
};

export function LanguageCard({ language, selected, onPress }: LanguageCardProps) {
  return (
    <TouchableOpacity
      className={`language-card ${selected ? "language-card--selected" : ""}`}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View className="w-11 h-11 rounded-full overflow-hidden mr-3.5 border border-border">
        <Image
          source={{ uri: language.flagEmoji }}
          className="w-full h-full"
          resizeMode="cover"
        />
      </View>

      <View className="flex-1">
        <Text className="text--h4" style={{ fontFamily: "Poppins-SemiBold" }}>
          {language.name}
        </Text>
        <Text className="text--body-sm -mt-0.5">{language.learnerCountLabel}</Text>
      </View>

      {selected ? (
        <View className="w-7 h-7 rounded-full bg-primary items-center justify-center">
          <Ionicons name="checkmark" size={16} color="#ffffff" />
        </View>
      ) : (
        <Ionicons name="chevron-forward" size={20} color="#c4c9d4" />
      )}
    </TouchableOpacity>
  );
}
