import { useEffect } from "react";
import { View, Text, TouchableOpacity, Dimensions, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const TAB_COUNT = 5;
const TAB_WIDTH = SCREEN_WIDTH / TAB_COUNT;
const CIRCLE_SIZE = 52;
const TAB_BAR_HEIGHT = 72;

const ACTIVE_COLOR = "#5B4FE8";
const INACTIVE_COLOR = "#9CA3AF";

type TabConfig = {
  name: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconActive: keyof typeof Ionicons.glyphMap;
};

const TAB_CONFIG: TabConfig[] = [
  {
    name: "index",
    label: "Home",
    icon: "home-outline",
    iconActive: "home",
  },
  {
    name: "learn",
    label: "Learn",
    icon: "book-outline",
    iconActive: "book",
  },
  {
    name: "ai-teacher",
    label: "AI Teacher",
    icon: "sparkles-outline",
    iconActive: "sparkles",
  },
  {
    name: "chat",
    label: "Chat",
    icon: "chatbubble-outline",
    iconActive: "chatbubble",
  },
  {
    name: "profile",
    label: "Profile",
    icon: "person-outline",
    iconActive: "person",
  },
];

function circleLeft(index: number): number {
  return index * TAB_WIDTH + TAB_WIDTH / 2 - CIRCLE_SIZE / 2;
}

export default function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const activeIndex = state.index;
  const translateX = useSharedValue(circleLeft(activeIndex));

  useEffect(() => {
    translateX.value = withSpring(circleLeft(activeIndex), {
      damping: 22,
      stiffness: 200,
      mass: 0.8,
    });
  }, [activeIndex]);

  const animatedCircleStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View style={styles.wrapper}>
      {/* Fixed-height content row */}
      <View style={styles.content}>
        {/* Animated active circle */}
        <Animated.View style={[styles.circle, animatedCircleStyle]} />

        {/* Tab buttons */}
        {state.routes.map((route, index) => {
          const tab = TAB_CONFIG[index];
          const isActive = activeIndex === index;

          function onPress() {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isActive && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          }

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              activeOpacity={0.7}
              style={styles.tab}
            >
              <Ionicons
                name={isActive ? tab.iconActive : tab.icon}
                size={22}
                color={isActive ? "#ffffff" : INACTIVE_COLOR}
              />
              {!isActive && (
                <Text style={styles.label} numberOfLines={1}>
                  {tab.label}
                </Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Safe area spacer */}
      <View style={{ height: insets.bottom > 0 ? insets.bottom : 8 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 10,
  },
  content: {
    flexDirection: "row",
    height: TAB_BAR_HEIGHT,
    alignItems: "center",
  },
  circle: {
    position: "absolute",
    top: (TAB_BAR_HEIGHT - CIRCLE_SIZE) / 2,
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: ACTIVE_COLOR,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: TAB_BAR_HEIGHT,
    gap: 3,
  },
  label: {
    fontFamily: "Poppins-Regular",
    fontSize: 10,
    color: INACTIVE_COLOR,
    textAlign: "center",
  },
});
