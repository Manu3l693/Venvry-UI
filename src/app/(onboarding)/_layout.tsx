import { Stack } from "expo-router";

import RoleSplashHeader from "@/components/roleSplashHeader";

export default function OnboardingLayout() {
    return <Stack>
        <Stack.Screen name="buyerSplash" options={{
            header: () => <RoleSplashHeader user='BUYER' />, statusBarStyle: 'light'
        }}/>

        <Stack.Screen name="sellerSplash" options={{
            header: () => <RoleSplashHeader user='SELLER' />, statusBarStyle: 'light'
        }}/>

        <Stack.Screen name="riderSplash" options={{
            header: () => <RoleSplashHeader user='RIDER' />, statusBarStyle: 'light'
        }}/>
    </Stack>
}