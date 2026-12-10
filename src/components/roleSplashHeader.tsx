import { View, Pressable, StyleSheet, Text } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Animated, { ZoomIn, FadeInDown, Easing, FadeIn } from "react-native-reanimated";

type Role = {
  user: String
}

export default function RoleSplashHeader({user}:Role) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.header, { paddingTop: insets.top }]}>
      <Pressable onPress={() => router.back()} hitSlop={12} style={styles.backButton}>
        <Ionicons name="chevron-back" size={20} color="#FFFFFF" />
      </Pressable>

      <Animated.View entering={ZoomIn.duration(1000).delay(500)} style={styles.roleButton}>
        <Text style={styles.rolseButtonText}>{user}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: '100%',
    height: 150,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: "space-between",
    paddingHorizontal: 20,
    backgroundColor: "transparent",
    position: 'absolute',
    zIndex: 100
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0A0A0A",
  },

  roleButton: {
    backgroundColor: '#c6ff00',
    width: 55,
    height: 25,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center'
  },

  rolseButtonText: {
    color: '#0a0a0a', 
    fontFamily: 'Manrope_800ExtraBold', 
    fontSize: 11
  }
  
});