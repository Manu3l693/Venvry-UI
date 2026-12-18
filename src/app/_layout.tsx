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
import { AuthProvider, useAuth } from "@/context/AuthContext";

SplashScreen.preventAutoHideAsync();

// decides which screens exist, based on who is logged in
function Navigator() {
  const { user, isLoading } = useAuth();

  // hide the native splash only once we know if someone is logged in
  useEffect(() => {
    if (!isLoading) SplashScreen.hideAsync();
  }, [isLoading]);

  if (isLoading) return null;

  return (
    <Stack>
      {/* logged out: splash, role select, onboarding and all the auth pages */}
      <Stack.Protected guard={!user}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="role-select" options={{ header: () => <MyHeader showBack={false} />, statusBarStyle: 'dark' }} />
        <Stack.Screen name="(onboarding)" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      </Stack.Protected>

      {/* logged in: only the app for your own role */}
      <Stack.Protected guard={user?.role === 'buyer'}>
        <Stack.Screen name="(buyer)" options={{ headerShown: false }} />
      </Stack.Protected>

      <Stack.Protected guard={user?.role === 'seller'}>
        <Stack.Screen name="(seller)" options={{ headerShown: false }} />
      </Stack.Protected>

      <Stack.Protected guard={user?.role === 'rider'}>
        <Stack.Screen name="(rider)" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  // all hooks first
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

  // one early return, after every hook
  if (!loaded || !assets) return null;

  return (
    <AuthProvider>
      <Navigator />
    </AuthProvider>
  );
}