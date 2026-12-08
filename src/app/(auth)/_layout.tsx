import { Stack } from "expo-router";

import MyHeader from "@/components/myHeader";

export default function RootLayout(){
    return <Stack>
        <Stack.Screen name="login" options={{
            header: () => <MyHeader />
        }}/>

        <Stack.Screen name="buyerSignup"    options={{headerShown: false}}/>
        <Stack.Screen name="sellerSignup"   options={{headerShown: false}}/>
        <Stack.Screen name="riderSignup"    options={{headerShown: false}}/>
        <Stack.Screen name="forgotPassword" options={{headerShown: false}}/>
    </Stack>
}