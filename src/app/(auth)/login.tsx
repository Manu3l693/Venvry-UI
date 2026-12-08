import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { useState } from 'react'

import Textstyle from '@/components/generalStyles'
import { GoogleIcon, AppleIcon } from '@/components/socialIcons'

import Animated, {
  useSharedValue, useAnimatedStyle,
  withRepeat, withTiming, Easing,
  ZoomIn, FadeInDown, FadeIn 
} from 'react-native-reanimated'

import { Link, useLocalSearchParams, Href } from 'expo-router'


const signupRoutes: Record<string, Href> = {
  buyer: '/buyerSignup',     // your buyer sign-up file name
  seller: '/sellerSignup',   // your seller sign-up file name
  rider: '/riderSignup',     // your rider sign-up file name
}

export default function Login() {

    const { role } = useLocalSearchParams<{ role?: string }>()
    const signupHref: Href = (role && signupRoutes[role]) || '/role-select'

    const [pageHeight, setPageHeight] = useState<number | undefined>(undefined)

    console.log('role on login:', role)

  return (
    <ScrollView
        style={{ backgroundColor: '#F6F5F0' }}
        contentContainerStyle={{ flexGrow: 1, height: pageHeight }}
        onLayout={(e) =>
            setPageHeight((prev) => prev ?? e.nativeEvent.layout.height)
        }
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        showsVerticalScrollIndicator={false}
    >
        <View style={styles.container}>
            <View style={styles.loginContainer}>
                <View style={styles.welcomeBackContainer}>
                    <View style={styles.welcomeBackHeader}>
                        <Animated.View entering={FadeInDown.duration(1000)} style={styles.welcomeBackHeader_1}>
                            <Text style={Textstyle.loginHeader}>Welcome back</Text>
                            <Text style={Textstyle.roleText}>Log in to keep buying, selling and delivering.</Text>
                        </Animated.View>
                    </View>

                    <View style={styles.textInputContainer}>
                        <View style={styles.textInputContainer_1}>
                            <Animated.View entering={FadeInDown.duration(1000).delay(1000)} style={styles.emailContainer}>
                                <View entering={FadeInDown.duration(1000).delay(1000)} style={styles.labelContainer}>
                                    <Text style={Textstyle.labelText}>Email</Text>
                                </View>

                                <View style={styles.emailTextInputContainer}>
                                    <TextInput style={styles.emailTextInput} placeholder='you@example.com' placeholderTextColor='#757575' />
                                </View>

                                <View style={styles.MessageContainer}>
                                    <Text style={Textstyle.labelText}></Text>
                                </View>
                            </Animated.View>

                            <Animated.View entering={FadeInDown.duration(1000).delay(1500)} style={styles.passwordContainer}>
                                <View style={styles.labelContainer}>
                                    <Text style={Textstyle.labelText}>Password</Text>
                                </View>

                                <View style={styles.emailTextInputContainer}>
                                    <TextInput style={styles.emailTextInput} placeholder='At least 5 characters' placeholderTextColor='#757575' />
                                </View>

                                <View style={styles.MessageContainer}>
                                    <Text style={Textstyle.labelText}></Text>
                                </View>
                            </Animated.View>
                        </View>
                    </View>
                    
                    <Animated.View entering={FadeInDown.duration(1000).delay(2000)} style={styles.forgotPasswordContainer}>
                        <View style={styles.forgotPasswordContainer_1}>
                            <Link href='/(auth)/forgotPassword' style={Textstyle.link}>Forgot password?</Link>
                        </View>
                    </Animated.View>
                </View>

                <View style={styles.loginButtonContainer}>
                    <View style={styles.loginButtonContainer_1}>
                        <Animated.View entering={FadeInDown.duration(1000).delay(2500)} style={styles.loginButton}>
                            <Pressable style={styles.loginButtonStyles}>
                                <Text style={[Textstyle.link, {fontSize: 15, textDecorationLine: 'none'}]}>Log in</Text>
                            </Pressable>
                        </Animated.View>

                        <Animated.View entering={FadeInDown.duration(1000).delay(3000)} style={styles.continueWith}>
                            <View style={styles.dash1}>
                                <View style={styles.dash_1}></View>
                            </View>

                            <View style={styles.orContinue}>
                                <Text style={[Textstyle.roleHeader, {color: '#3f3f3b', fontSize: 11}]}>or continue with</Text>
                            </View>

                            <View style={styles.dash2}>
                                <View style={styles.dash_2}></View>
                            </View>
                        </Animated.View>

                        <Animated.View entering={FadeInDown.duration(1000).delay(3500)} style={styles.loginOptions}>
                            <View style={styles.loginOption_1}>
                                <View style={styles.googleContainer}>
                                    <Pressable style={styles.googleStyles}>
                                        <GoogleIcon />
                                    </Pressable>
                                </View>

                                <View style={styles.appleContainer}>
                                    <Pressable style={styles.googleStyles}>
                                        <AppleIcon />
                                    </Pressable>
                                </View>
                            </View>
                        </Animated.View>

                        <Animated.View entering={FadeInDown.duration(1000).delay(4000)} style={styles.createAccount}>
                            <View style={styles.createAccount_1}>
                                <Text style={[Textstyle.roleText]}>Don't have an account?<Link href={signupHref} style={[Textstyle.link, {fontSize: 13}]}>Sign up</Link></Text>
                            </View>
                        </Animated.View>
                    </View>
                </View>
            </View>
        </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F6F5F0',
        width: '100%',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },

    loginContainer: {
        // backgroundColor: 'red',
        width: '90%',
        height: '80%',
        position: 'absolute',
        top: 0
    },

    welcomeBackContainer: {
        // backgroundColor: 'yellow',
        width: '100%',
        height: '65%'
    },

    welcomeBackHeader: {
        // backgroundColor: 'aqua',
        width: '100%',
        height: '20%',
        alignItems: 'center'
    },

    welcomeBackHeader_1: {
        // backgroundColor: 'yellow',
        width: '80%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'space-between'
    },

    textInputContainer: {
        // backgroundColor: 'greenyellow',
        width: '100%',
        height: '70%',
        justifyContent: 'flex-end'
    },

    textInputContainer_1: {
        // backgroundColor: 'red',
        width: '100%',
        height: '80%'
    },

    emailContainer: {
        // backgroundColor: 'yellow',
        width: '100%',
        height: '50%'
    },

    labelContainer: {
        // backgroundColor: 'blue',
        width: '100%',
        height: '25%',
        justifyContent: 'center'
    },

    emailTextInputContainer: {
        // backgroundColor: 'aqua',
        width: '100%',
        height: '50%',
        justifyContent: 'center'
    },

    emailTextInput: {
        backgroundColor: '#FFFFFF',
        width: '100%',
        height: '85%',
        borderRadius: 7,
        borderWidth: 1,
        borderColor: '#DADADA',
        paddingLeft: '5%'
    },

    MessageContainer : {
        // backgroundColor: 'pink',
        width: '100%',
        height: '25%',
        justifyContent: 'center'
    },

    passwordContainer: {
        // backgroundColor: 'green',
        width: '100%',
        height: '50%'
    },

    forgotPasswordContainer: {
        // backgroundColor: 'purple',
        width: '100%',
        height: '10%',
        alignItems: 'flex-end'
    },

    forgotPasswordContainer_1: {
        // backgroundColor: 'green',
        width: '50%',
        height: '100%',
        alignItems: 'flex-end',
        justifyContent: 'center'
    },

    loginButtonContainer: {
        // backgroundColor: 'blue',
        width: '100%',
        height: '35%',
        justifyContent: 'flex-end'
    },

    loginButtonContainer_1: {
        // backgroundColor: 'red',
        width: '100%',
        height: '95%'
    },

    loginButton: {
        // backgroundColor: 'blue',
        width: '100%',
        height: '30%'
    },

    loginButtonStyles: {
        backgroundColor: '#C6FF00',
        width: '100%',
        height: '90%',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 15
    },

    continueWith: {
        // backgroundColor: 'orange',
        width: '100%',
        height: '20%',
        flexDirection: 'row'
    },

    dash1: {
        // backgroundColor: 'green',
        width: '35%',
        height: '100%',
        alignItems: 'flex-start',
        justifyContent: 'center'
    },

    dash_1: {
        backgroundColor: '#C7C6C2',
        width: '95%',
        height: '1%'
    },

    orContinue: {
        // backgroundColor: 'aqua',
        width: '30%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center'
    },

    dash2: {
        // backgroundColor: 'green',
        width: '35%',
        height: '100%',
        alignItems: 'flex-end',
        justifyContent: 'center'
    },

    dash_2: {
        backgroundColor: '#C7C6C2',
        width: '95%',
        height: '1%'
    },

    loginOptions: {
        // backgroundColor: 'yellowgreen',
        width: '100%',
        height: '35%',
        alignItems: 'center'
    },

    loginOption_1: {
        // backgroundColor: 'blue',
        width: '40%',
        height: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around'
    },

    googleContainer: {
        // backgroundColor: 'red',
        width: '40%',
        height: '70%',
        alignItems: 'center',
        justifyContent: 'center'
        
    },

    appleContainer: {
        // backgroundColor: 'gold',
        width: '40%',
        height: '70%',
        alignItems: 'center',
        justifyContent: 'center'
        
    },

    googleStyles: {
        // backgroundColor: 'yellow',
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center'
    },

    createAccount: {
        // backgroundColor: 'brown',
        width: '100%',
        height: '15%',
        alignItems: 'center'
    },

    createAccount_1: {
        // backgroundColor: 'green',
        width: '70%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'flex-end'
    }
})