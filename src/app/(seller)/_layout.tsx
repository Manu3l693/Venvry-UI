import { Stack } from "expo-router";

import RoleSplashHeader from "@/components/roleSplashHeader";

export default function RootLayout(){
          
    return <Stack>
        <Stack.Screen name="sellerSplash" options={{
            header: () => <RoleSplashHeader user='SELLER' />
        }}/>

        <Stack.Screen name="(auth)" options={{headerShown: false}}/>
    </Stack>
}