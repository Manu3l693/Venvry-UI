import { Stack } from "expo-router";

import RoleSplashHeader from "@/components/roleSplashHeader";

export default function RootLayout(){
    return <Stack>
        <Stack.Screen  name="buyerSplash" options={{
            header: () => <RoleSplashHeader user='BUYER' />, statusBarStyle: 'light'
        }}/>

        <Stack.Screen name="(auth)" options={{headerShown: false}}/>
    </Stack>
}