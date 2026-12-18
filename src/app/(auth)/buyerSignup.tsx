import { Keyboard, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import {  ComponentRef, useEffect, useRef, useState } from 'react'
import Animated, {
  useSharedValue, useAnimatedStyle,
  withRepeat, withTiming, Easing,
  ZoomIn, FadeInDown, FadeIn 
} from 'react-native-reanimated'

import { GoogleIcon, AppleIcon } from '@/components/socialIcons'
import { Ionicons } from '@expo/vector-icons'
import Textstyle from '@/components/generalStyles'

import { Colors } from '@/constants/colors'

import { Link, useRouter } from 'expo-router'

import { api, getApiErrors, messagesFor, FieldError } from '@/api/client'


const PUSH_UP = 80 // how many pixels the page moves up when the keyboard opens. Smaller = less, bigger = more


export default function BuyerSignup() {

  const router = useRouter()

  const [name, setName] = useState('')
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

  // the first error message for a field (shows one at a time, the next one appears as the user fixes it)
  const errorFor = (field: string) => messagesFor(errors, field)[0]

  // when the user edits a field, clear that field's error (and any general error)
  const clearErrors = (field: string) =>
    setErrors((prev) => prev.filter((e) => e.field !== field && e.field !== 'form'))

  const handleSignUp = async () => {
    if (status !== 'idle') return

    Keyboard.dismiss()
    setErrors([])
    setStatus('loading')

    try {
      const { data } = await api.post('/auth/register', {
        name,
        email: email.trim(),
        password,
        role: 'buyer',
      })

      // show the tick for a moment, then go to the verify screen
      setStatus('success')
      setTimeout(() => {
        router.push({
          pathname: '/verifyEmail',
          params: { email: data.email, role: 'buyer', purpose: 'verify' },
        })
        setStatus('idle') // resets the button, in case the user comes back to this screen
      }, 900)
    } catch (err) {
      setErrors(getApiErrors(err))
      setStatus('idle')
    }
  }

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
          <View style={styles.container_1}>
            <View style={styles.createAccountHeader}>
              <Animated.View entering={FadeInDown.duration(1000).delay(500)} style={styles.createAccountHeader_1}>
                <Text style={[Textstyle.loginHeader, {fontSize: 30}]}>Create your account</Text>
                <Text style={Textstyle.roleText}>Join to watch, save and order from trusted sellers.</Text>
              </Animated.View>
            </View>

            <View style={styles.textInputContainer}>
              <View style={styles.textInputContainer_1}>
                <Animated.View entering={FadeInDown.duration(1000).delay(1000)} style={styles.inputFieldContainer}>

                  <View style={styles.inputLabel}>
                    <Text style={Textstyle.signUplabel}>Full name</Text>
                  </View>

                  <View style={styles.textInputField}>
                    <TextInput
                      style={styles.textInputStyle}
                      placeholder='e.g. Ada Okafor'
                      placeholderTextColor='#757575'
                      value={name}
                      onChangeText={(t) => { setName(t); clearErrors('name') }}
                      autoCapitalize='words'
                      autoCorrect={false}
                    />
                  </View>

                  <View style={styles.inputMessage}>
                    <Text style={[Textstyle.labelText, {color: Colors.alert}]} numberOfLines={2}>{errorFor('name')}</Text>
                  </View>

                </Animated.View>

                <Animated.View entering={FadeInDown.duration(1000).delay(1500)} style={styles.inputFieldContainer}>

                  <View style={styles.inputLabel}>
                    <Text style={Textstyle.signUplabel}>Email</Text>
                  </View>

                  <View style={styles.textInputField}>
                    <TextInput
                      style={styles.textInputStyle}
                      placeholder='you@example.com'
                      placeholderTextColor='#757575'
                      value={email}
                      onChangeText={(t) => { setEmail(t); clearErrors('email') }}
                      keyboardType='email-address'
                      autoCapitalize='none'
                      autoCorrect={false}
                    />
                  </View>

                  <View style={styles.inputMessage}>
                    <Text style={[Textstyle.labelText, {color: Colors.alert}]} numberOfLines={2}>{errorFor('email')}</Text>
                  </View>

                </Animated.View>

                <Animated.View entering={FadeInDown.duration(1000).delay(2000)} style={styles.inputFieldContainer}>

                  <View style={styles.inputLabel}>
                    <Text style={Textstyle.signUplabel}>Password</Text>
                  </View>

                  <View style={styles.textInputField}>
                    <TextInput
                      style={[styles.textInputStyle, { paddingRight: '14%' }]}
                      placeholder='At least 8 characters'
                      placeholderTextColor='#757575'
                      value={password}
                      onChangeText={(t) => { setPassword(t); clearErrors('password') }}
                      secureTextEntry={!showPassword}
                      autoCapitalize='none'
                      autoCorrect={false}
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

                  <View style={styles.inputMessage}>
                    {/* password errors, or a general error (no internet, too many attempts, ...) */}
                    <Text style={[Textstyle.labelText, {color: Colors.alert}]} numberOfLines={2}>
                      {errorFor('password') ?? errorFor('form')}
                    </Text>
                  </View>

                </Animated.View>

              </View>
            </View>

            <View style={styles.buttonContainer}>
              <View style={styles.buttonContainer_1}>
                <Animated.View entering={FadeInDown.duration(1000).delay(2500)} style={styles.signupButtonContainer}>
                  <Pressable
                    onPress={handleSignUp}
                    disabled={status !== 'idle'}
                    style={({ pressed }) => [
                      styles.signupButtonStyles,
                      pressed && { transform: [{ scale: 0.97 }] },
                      status === 'loading' && { opacity: 0.6 },
                    ]}
                  >
                    {status === 'success' ? (
                      <Animated.View entering={ZoomIn.duration(300)} style={styles.successCircle}>
                        <Ionicons name='checkmark' size={18} color='#C6FF00' />
                      </Animated.View>
                    ) : (
                      <Text style={[Textstyle.link, {fontSize: 15, textDecorationLine: 'none'}]}>
                        {status === 'loading' ? 'Creating...' : 'Create account'}
                      </Text>
                    )}
                  </Pressable>
                </Animated.View>

                <Animated.View entering={FadeInDown.duration(1000).delay(3000)} style={styles.orContinue_1}>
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

                <View style={styles.otherOptions}>
                  <Animated.View entering={FadeInDown.duration(1000).delay(3500)} style={styles.loginOption_1}>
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
                  </Animated.View>
                </View>

                <View style={styles.alreadyHaveAnAccount}>
                  <Animated.View entering={FadeInDown.duration(1000).delay(4000)} style={styles.alreadyHaveAnAccount_1}>
                    <Text style={[Textstyle.roleText]}>Already have an account?{''}<Link href={{ pathname: '/login', params: { role: 'buyer' } }} replace style={[Textstyle.link, {fontSize: 13}]}>Log in</Link></Text>
                  </Animated.View>
                </View>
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

  container_1: {
    // backgroundColor: 'red',
    width: '90%',
    height: '80%',
    position: 'absolute',
    top: 1
  },

  createAccountHeader: {
    // backgroundColor: 'yellow',
    width: '100%',
    height: '13%',
    alignItems: 'center'
  },

  createAccountHeader_1: {
    // backgroundColor: 'aqua',
    width: '85%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'space-around'
  },

  textInputContainer: {
    // backgroundColor: 'green',
    width: '100%',
    height: '52%',
  },

  textInputContainer_1: {
    // backgroundColor: 'yellow',
    width: '100%',
    height: '90%',
    position: 'absolute',
    bottom: 0,
    justifyContent: 'space-between'
  },

  inputFieldContainer: {
    // backgroundColor: 'orange',
    width: '100%',
    height: '33%'
  },

  inputLabel: {
    // backgroundColor: 'red',
    width: '100%',
    height: '25%',
    justifyContent: 'flex-start'
  },

  textInputField: {
    // backgroundColor: 'green',
    width: '100%',
    height: '50%',
    justifyContent: 'center'
  },

  inputMessage: {
    // backgroundColor: 'aqua',
    width: '100%',
    height: '25%',
  },

  textInputStyle: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    height: '100%',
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

  buttonContainer: {
    // backgroundColor: 'blue',
    width: '100%',
    height: '35%',
  },

  buttonContainer_1: {
    // backgroundColor: 'gold',
    width: '100%',
    height: '95%',
    position: 'absolute',
    bottom: 0
  },

  signupButtonContainer: {
    // backgroundColor: 'blue',
    width: '100%',
    height: '30%',
    alignItems: 'center',
    justifyContent: 'center'
  },

  signupButtonStyles: {
    backgroundColor: '#C6FF00',
    width: '100%',
    height: '86%',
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

  orContinue_1: {
    // backgroundColor: 'brown',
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

  otherOptions: {
    // backgroundColor: 'aqua',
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

  alreadyHaveAnAccount: {
    // backgroundColor: 'greenyellow',
    width: '100%',
    height: '15%',
    alignItems: 'center',
    justifyContent: 'flex-end'
  },

  alreadyHaveAnAccount_1: {
    // backgroundColor: 'green',
    width: '70%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end'
  }

})