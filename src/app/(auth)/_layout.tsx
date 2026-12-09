import { Stack } from "expo-router";

import MyHeader from "@/components/myHeader";

export default function RootLayout(){
    return <Stack>
        <Stack.Screen name="login" options={{
            header: () => <MyHeader />, statusBarStyle: 'dark'
        }}/>

        <Stack.Screen name="buyerSignup"    options={{header: ()=> <MyHeader />, statusBarStyle: 'dark'}}/>
        <Stack.Screen name="sellerSignup"   options={{header: ()=> <MyHeader />, statusBarStyle: 'dark'}}/>
        <Stack.Screen name="riderSignup"    options={{header: ()=> <MyHeader />, statusBarStyle: 'dark'}}/>
        <Stack.Screen name="forgotPassword" options={{headerShown: false}}/>
    </Stack>
}