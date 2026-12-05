import { Stack } from "expo-router";

import RoleSplashHeader from "@/components/roleSplashHeader";

export default function RootLayout(){
    return <Stack>
        <Stack.Screen  name="buyerSplash" options={{
            header: () => <RoleSplashHeader user='BUYER' />
        }}/>

        <Stack.Screen name="(auth)" options={{headerShown: false}}/>
    </Stack>
}