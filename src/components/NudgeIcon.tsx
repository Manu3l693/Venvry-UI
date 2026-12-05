import { useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  useSharedValue, useAnimatedStyle,
  withRepeat, withTiming, Easing,
} from "react-native-reanimated";

type NudgeIconProps = {
  name: React.ComponentProps<typeof Ionicons>["name"];
  size?: number;
  color?: string;
  distance?: number;   // pixels to move; use a negative number to nudge left
  duration?: number;   // milliseconds for one way
};

export default function NudgeIcon({
  name,
  size = 20,
  color = "#FFFFFF",
  distance = 5,
  duration = 700,
}: NudgeIconProps) {
  const x = useSharedValue(0);

  useEffect(() => {
    x.value = withRepeat(
      withTiming(distance, { duration, easing: Easing.inOut(Easing.ease) }),
      -1,    // forever
      true   // go there and back
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <Ionicons name={name} size={size} color={color} />
    </Animated.View>
  );
}