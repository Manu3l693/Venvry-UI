import { Keyboard, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { ComponentRef, useEffect, useRef, useState } from 'react'

import Textstyle from '@/components/generalStyles'
import { GoogleIcon, AppleIcon } from '@/components/socialIcons'
import { Colors } from '@/constants/colors'
import { Ionicons } from '@expo/vector-icons'
import Animated, { ZoomIn, FadeInDown } from 'react-native-reanimated'

import { Link, useLocalSearchParams, Href, router } from 'expo-router'

import { api, getApiErrors, getErrorCode, messagesFor, FieldError } from '@/api/client'
import { useAuth } from '@/context/AuthContext'


const PUSH_UP = 40 // how many pixels the page moves up when the keyboard opens. Smaller = less, bigger = more

const signupRoutes: Record<string, Href> = {
  buyer: '/buyerSignup',     // your buyer sign-up file name
  seller: '/sellerSignup',   // your seller sign-up file name
  rider: '/riderSignup',     // your rider sign-up file name
}

export default function Login() {

    const { role } = useLocalSearchParams<{ role?: string }>()
    const signupHref: Href = (role && signupRoutes[role]) || '/role-select'

    const { signIn } = useAuth()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errors, setErrors] = useState<FieldError[]>([])
    const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')

    const [showPassword, setShowPassword] = useState(false)

    const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null)
    const passwordFocused = useRef(false)

    const [pageHeight, setPageHeight] = useState<number | undefined>(undefined) // locked at first layout
    const [viewHeight, setViewHeight] = useState(0)                             // current visible height
    const [keyboardHeight, setKeyboardHeight] = useState(0)

    useEffect(() => {
        const show = Keyboard.addListener('keyboardDidShow', (e) =>
            setKeyboardHeight(e.endCoordinates.height)
        )
        const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboardHeight(0))
        return () => {
            show.remove()
            hide.remove()
        }
    }, [])

    // extra space needed under the page (zero if Android already shrank the window itself)
    const extraSpace = pageHeight
        ? Math.max(0, keyboardHeight - (pageHeight - viewHeight))
        : 0

    const pushPageUp = () => {
        scrollRef.current?.scrollTo({ y: PUSH_UP, animated: true })
    }

    // once the keyboard is up, push the page up so the password field is visible
    useEffect(() => {
        if (keyboardHeight > 0 && passwordFocused.current) {
            setTimeout(pushPageUp, 100)
        }
    }, [keyboardHeight])

    // first error message for a field (email, password or form)
    const firstError = (field: string) => messagesFor(errors, field)[0] ?? ''

    const handleLogin = async () => {
        if (status !== 'idle') return

        Keyboard.dismiss()
        setErrors([])

        if (!role) {
            setErrors([{ field: 'form', message: 'Choose a role first, then log in.' }])
            return
        }

        const found: FieldError[] = []
        if (!email.trim()) found.push({ field: 'email', message: 'Enter your email' })
        if (!password) found.push({ field: 'password', message: 'Enter your password' })
        if (found.length) {
            setErrors(found)
            return
        }

        setStatus('loading')

        try {
            const res = await api.post('/auth/login', {
                email: email.trim().toLowerCase(),
                password,
                role,
            })
            setStatus('success')
            // signIn flips the guards in the root layout, which moves the user to their home screen
            setTimeout(() => signIn(res.data), 900)
        } catch (err) {
            // account exists but the email was never verified: the backend sent a new code
            if (getErrorCode(err) === 'EMAIL_NOT_VERIFIED') {
                setStatus('idle')
                router.push({
                    pathname: '/verifyEmail',
                    params: { email: email.trim().toLowerCase(), role, purpose: 'verify' },
                } as any)
                return
            }

            const apiErrors = getApiErrors(err)
            setErrors(apiErrors.length ? apiErrors : [{ field: 'form', message: 'Something went wrong. Please try again.' }])
            setStatus('idle')
        }
    }

    const emailError = firstError('email')
    const passwordError = firstError('password') || firstError('form')

  return (
    <ScrollView
        ref={scrollRef}
        style={{ backgroundColor: '#F6F5F0' }}
        contentContainerStyle={{ flexGrow: 1 }}
        onLayout={(e) => {
            const h = e.nativeEvent.layout.height
            setPageHeight((prev) => prev ?? h)
            setViewHeight(h)
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
    >
        <View style={{ height: pageHeight }}>
            <View style={styles.container}>
                <View style={styles.loginContainer}>
                    <View style={styles.welcomeBackContainer}>
                        <View style={styles.welcomeBackHeader}>
                            <Animated.View entering={FadeInDown.duration(1000).delay(500)} style={styles.welcomeBackHeader_1}>
                                <Text style={Textstyle.loginHeader}>Welcome back</Text>
                                <Text style={Textstyle.roleText}>Log in to keep buying, selling or delivering.</Text>
                            </Animated.View>
                        </View>

                        <View style={styles.textInputContainer}>
                            <View style={styles.textInputContainer_1}>
                                <Animated.View entering={FadeInDown.duration(1000).delay(1000)} style={styles.emailContainer}>
                                    <View style={styles.labelContainer}>
                                        <Text style={Textstyle.signUplabel}>Email</Text>
                                    </View>

                                    <View style={styles.emailTextInputContainer}>
                                        <TextInput
                                            style={[styles.emailTextInput, emailError ? { borderColor: '#DADADA' } : null]}
                                            placeholder='you@example.com'
                                            placeholderTextColor='#757575'
                                            value={email}
                                            onChangeText={(t) => { setEmail(t); if (errors.length) setErrors([]) }}
                                            keyboardType='email-address'
                                            autoCapitalize='none'
                                            autoCorrect={false}
                                            editable={status === 'idle'}
                                        />
                                    </View>

                                    <View style={styles.MessageContainer}>
                                        <Text numberOfLines={2} style={[Textstyle.labelText, { color: Colors.alert }]}>{emailError}</Text>
                                    </View>
                                </Animated.View>

                                <Animated.View entering={FadeInDown.duration(1000).delay(1500)} style={styles.passwordContainer}>
                                    <View style={styles.labelContainer}>
                                        <Text style={Textstyle.signUplabel}>Password</Text>
                                    </View>

                                    <View style={styles.emailTextInputContainer}>
                                        <TextInput
                                            style={[
                                                styles.emailTextInput,
                                                { paddingRight: '14%' },
                                                passwordError ? { borderColor: '#DADADA' } : null
                                            ]}
                                            placeholder='Enter your password'
                                            placeholderTextColor='#757575'
                                            value={password}
                                            onChangeText={(t) => { setPassword(t); if (errors.length) setErrors([]) }}
                                            secureTextEntry={!showPassword}
                                            autoCapitalize='none'
                                            autoCorrect={false}
                                            editable={status === 'idle'}
                                            onFocus={() => {
                                                passwordFocused.current = true
                                                if (keyboardHeight > 0) pushPageUp()
                                            }}
                                            onBlur={() => { passwordFocused.current = false }}
                                        />
                                        <Pressable
                                            style={styles.eyeButton}
                                            onPress={() => setShowPassword((prev) => !prev)}
                                            hitSlop={12}
                                            accessibilityRole='button'
                                            accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                                        >
                                            <Ionicons
                                                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                                                size={20}
                                                color='#757575'
                                            />
                                        </Pressable>
                                    </View>

                                    <View style={styles.MessageContainer}>
                                        <Text numberOfLines={2} style={[Textstyle.labelText, { color: Colors.alert }]}>{passwordError}</Text>
                                    </View>
                                </Animated.View>
                            </View>
                        </View>
                        
                        <Animated.View entering={FadeInDown.duration(1000).delay(2000)} style={styles.forgotPasswordContainer}>
                            <View style={styles.forgotPasswordContainer_1}>
                                <Link
                                    href={{ pathname: '/(auth)/forgotPassword', params: { role } } as Href}
                                    style={Textstyle.link}
                                >
                                    Forgot password?
                                </Link>
                            </View>
                        </Animated.View>
                    </View>

                    <View style={styles.loginButtonContainer}>
                        <View style={styles.loginButtonContainer_1}>
                            <Animated.View entering={FadeInDown.duration(1000).delay(2500)} style={styles.loginButton}>
                                <Pressable
                                    style={({ pressed }) => [styles.loginButtonStyles, pressed && { transform: [{ scale: 0.97 }] }]}
                                    onPress={handleLogin}
                                    disabled={status !== 'idle'}
                                >
                                    {status === 'success' ? (
                                        <Animated.View entering={ZoomIn.duration(300)} style={styles.successCircle}>
                                            <Ionicons name='checkmark' size={20} color='#C6FF00' />
                                        </Animated.View>
                                    ) : (
                                        <Text style={[Textstyle.link, {fontSize: 15, textDecorationLine: 'none'}]}>
                                            {status === 'loading' ? 'Logging in...' : 'Log in'}
                                        </Text>
                                    )}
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
                                    <Text style={[Textstyle.roleText]}>Don't have an account?{''}<Link href={signupHref} replace style={[Textstyle.link, {fontSize: 13}]}>Sign up</Link></Text>
                                </View>
                            </Animated.View>
                        </View>
                    </View>
                </View>
            </View>
        </View>

        <View style={{ height: Math.min(extraSpace, PUSH_UP) }} />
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

    eyeButton: {
        position: 'absolute',
        right: 0,
        width: '14%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center'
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

    successCircle: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: '#0A0A0A',
        alignItems: 'center',
        justifyContent: 'center'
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