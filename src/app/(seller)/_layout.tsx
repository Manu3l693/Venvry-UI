import { Stack } from "expo-router";

import RoleSplashHeader from "@/components/roleSplashHeader";

export default function RootLayout(){
          
    return <Stack>
        <Stack.Screen name="sellerSplash" options={{
            header: () => <RoleSplashHeader user='SELLER' />, statusBarStyle: 'light'
        }}/>

        <Stack.Screen name="(auth)" options={{headerShown: false}}/>
    </Stack>
}