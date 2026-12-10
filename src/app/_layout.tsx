import { useEffect } from "react";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import {
  useFonts,
  Manrope_500Medium,
  Manrope_700Bold,
  Manrope_800ExtraBold,
} from "@expo-google-fonts/manrope";
import { useAssets } from "expo-asset";

import MyHeader from "@/components/myHeader";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // 1. all hooks first
  const [loaded] = useFonts({
    Manrope_500Medium,
    Manrope_700Bold,
    Manrope_800ExtraBold,
  });

  const [assets] = useAssets([
    require('@/assets/images/Splash-selection.png'),
    require('@/assets/images/VenvryLogo.png'),
    require('@/assets/images/buyerSplash.png'),
    require('@/assets/images/sellerSplash.png'),
    require('@/assets/images/riderSplash.png'),
  ]);

  // 2. one effect, hide the splash only when fonts AND images are ready
  useEffect(() => {
    if (loaded && assets) SplashScreen.hideAsync();
  }, [loaded, assets]);

  // 3. one early return, after every hook
  if (!loaded || !assets) return null;

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="role-select" options={{ header: () => <MyHeader showBack={false} />, statusBarStyle: 'dark'}} />
      <Stack.Screen name="(buyer)" options={{ headerShown: false }} />
      <Stack.Screen name="(seller)" options={{ headerShown: false }} />
      <Stack.Screen name="(rider)" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
    </Stack>
  );
}