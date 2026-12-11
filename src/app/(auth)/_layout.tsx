import { Stack } from "expo-router";

import MyHeader from "@/components/myHeader";

export default function RootLayout(){
    return <Stack>
        <Stack.Screen name="login" options={{
            header: () => <MyHeader />, statusBarStyle: 'dark'
        }}/>

        <Stack.Screen name="buyerSignup"    options={{header: () => <MyHeader />, statusBarStyle: 'dark'}}/>
        <Stack.Screen name="sellerSignup"   options={{header: () => <MyHeader />, statusBarStyle: 'dark'}}/>
        <Stack.Screen name="riderSignup"    options={{header: () => <MyHeader />, statusBarStyle: 'dark'}}/>
        <Stack.Screen name="verifyEmail"    options={{header: () => <MyHeader showBack={false} />, statusBarStyle: 'dark'}} />
        <Stack.Screen name="forgotPassword" options={{header: () => <MyHeader />, statusBarStyle: 'dark'}}/>
        <Stack.Screen name="setNewPassword" options={{header: () => <MyHeader showBack={false} />, statusBarStyle: 'dark'}} />
    </Stack>
}