import { useEffect } from "react";
import { Stack, useRouter } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import {
  useFonts,
  Manrope_500Medium,
  Manrope_700Bold,
  Manrope_800ExtraBold,
} from "@expo-google-fonts/manrope";

import { Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import MyHeader from "@/components/myHeader";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    Manrope_500Medium,
    Manrope_700Bold,
    Manrope_800ExtraBold,
  });

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  const router = useRouter()

  if (!loaded) return null;

  return  <Stack>
              <Stack.Screen name="index"  options={{headerShown: false}}/>
              <Stack.Screen name="role-select" options={{
                header: () => <MyHeader />
              }} />

              <Stack.Screen name="(buyer)"  options={{headerShown: false}}/>
              <Stack.Screen name="(seller)" options={{headerShown: false}}/>
              <Stack.Screen name="(rider)"  options={{headerShown: false}}/> 
              <Stack.Screen name="(auth)"  options={{headerShown: false}}/> 
          </Stack>;
}