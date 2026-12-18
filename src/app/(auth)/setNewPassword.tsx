import { Keyboard, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { ComponentRef, useEffect, useRef, useState } from 'react'

import Textstyle from '@/components/generalStyles'
import { Colors } from '@/constants/colors'

import { Ionicons } from '@expo/vector-icons'
import { useLocalSearchParams, useRouter } from 'expo-router'

import Animated, { ZoomIn, FadeInDown } from 'react-native-reanimated'

import { api, getApiErrors, messagesFor, FieldError } from '@/api/client'


const PUSH_UP = 100 // how many pixels the page moves up when the keyboard opens. Smaller = less, bigger = more

export default function SetNewPassword() {

  const router = useRouter()

  // sent by the verify screen after the reset code was accepted
  const { role, resetToken } = useLocalSearchParams<{ email?: string; role?: string; resetToken?: string }>()

  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [errors, setErrors] = useState<FieldError[]>([])
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')

  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null)
  const inputFocused = useRef(false)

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

  // once the keyboard is up, push the page up so the fields are visible
  useEffect(() => {
    if (keyboardHeight > 0 && inputFocused.current) {
      setTimeout(pushPageUp, 100)
    }
  }, [keyboardHeight])

  // runs when either password field is focused or loses focus
  const onFieldFocus = () => {
    inputFocused.current = true
    if (keyboardHeight > 0) pushPageUp()
  }
  const onFieldBlur = () => { inputFocused.current = false }

  const handleReset = async () => {
    if (status !== 'idle') return

    Keyboard.dismiss()
    setErrors([])

    if (!resetToken) {
      setErrors([{ field: 'form', message: 'Your reset session expired. Start again from Forgot password.' }])
      return
    }

    if (!password) {
      setErrors([{ field: 'password', message: 'Enter a new password' }])
      return
    }

    if (password !== confirm) {
      setErrors([{ field: 'confirm', message: 'Passwords do not match' }])
      return
    }

    setStatus('loading')

    try {
      // password is sent under both names so it matches whichever one the backend reads
      await api.post('/auth/reset-password', { resetToken, password, newPassword: password })
      setStatus('success')
      // password changed: back to the login page for the same role
      setTimeout(() => {
        router.dismissTo({ pathname: '/login', params: { role } } as any)
      }, 900)
    } catch (err) {
      const apiErrors = getApiErrors(err)
      setErrors(apiErrors.length ? apiErrors : [{ field: 'form', message: 'Something went wrong. Please try again.' }])
      setStatus('idle')
    }
  }

  const passwordError = messagesFor(errors, 'password')[0] || messagesFor(errors, 'form')[0] || ''
  const confirmError = messagesFor(errors, 'confirm')[0] || ''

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
            <View style={styles.lockLogo}>
              <Animated.View entering={FadeInDown.duration(1000).delay(500)} style={styles.lockLogo_1}>
                <Ionicons name="lock-closed" size={25} color="#0A0A0A" />
              </Animated.View>
            </View>

            <View style={styles.headerContainer}>
              <View style={styles.headerContainer_1}>
                <Animated.View entering={FadeInDown.duration(1000).delay(1000)} style={styles.forgotHeader}>
                  <Text style={[Textstyle.loginHeader, {fontSize: 30}]}>Set new password</Text>
                </Animated.View>

                <Animated.View entering={FadeInDown.duration(1000).delay(1500)} style={styles.forgotText}>
                  <Text style={[Textstyle.roleText, {textAlign: 'center'}]}>Use 8+ characters with a number and a symbol</Text>
                </Animated.View>
              </View>
            </View>

            <View style={styles.textInputContainer}>
              <View style={styles.textInputContainer_1}>
                <Animated.View entering={FadeInDown.duration(1000).delay(2000)} style={styles.inputFieldContainer}>
                    <View style={styles.labelContainer}>
                    <Text style={Textstyle.signUplabel}>New password</Text>
                    </View>

                    <View style={styles.inputContainer}>
                    <TextInput
                      style={[styles.textInputStyles, { paddingRight: '14%' }, passwordError ? { borderColor: Colors.alert } : null]}
                      placeholder='At least 8 characters'
                      placeholderTextColor='#757575'
                      value={password}
                      onChangeText={(t) => { setPassword(t); if (errors.length) setErrors([]) }}
                      secureTextEntry={!showPassword}
                      autoCapitalize='none'
                      autoCorrect={false}
                      editable={status === 'idle'}
                      onFocus={onFieldFocus}
                      onBlur={onFieldBlur}
                    />
                    <Pressable
                      style={styles.eyeButton}
                      onPress={() => setShowPassword((prev) => !prev)}
                      hitSlop={12}
                      accessibilityRole='button'
                      accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                    >
                      <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color='#757575' />
                    </Pressable>
                    </View>

                    <View style={styles.messageContainer}>
                    <Text numberOfLines={2} style={[Textstyle.labelText, { color: Colors.alert }]}>{passwordError}</Text>
                    </View>
                </Animated.View>

                <Animated.View entering={FadeInDown.duration(1000).delay(2500)} style={styles.inputFieldContainer}>
                    <View style={styles.labelContainer}>
                    <Text style={Textstyle.signUplabel}>Confirm password</Text>
                    </View>

                    <View style={styles.inputContainer}>
                    <TextInput
                      style={[styles.textInputStyles, { paddingRight: '14%' }, confirmError ? { borderColor: Colors.alert } : null]}
                      placeholder='Repeat your new password'
                      placeholderTextColor='#757575'
                      value={confirm}
                      onChangeText={(t) => { setConfirm(t); if (errors.length) setErrors([]) }}
                      secureTextEntry={!showConfirm}
                      autoCapitalize='none'
                      autoCorrect={false}
                      editable={status === 'idle'}
                      onFocus={onFieldFocus}
                      onBlur={onFieldBlur}
                    />
                    <Pressable
                      style={styles.eyeButton}
                      onPress={() => setShowConfirm((prev) => !prev)}
                      hitSlop={12}
                      accessibilityRole='button'
                      accessibilityLabel={showConfirm ? 'Hide password' : 'Show password'}
                    >
                      <Ionicons name={showConfirm ? 'eye-off-outline' : 'eye-outline'} size={20} color='#757575' />
                    </Pressable>
                    </View>

                    <View style={styles.messageContainer}>
                    <Text numberOfLines={2} style={[Textstyle.labelText, { color: Colors.alert }]}>{confirmError}</Text>
                    </View>
                </Animated.View>

              </View>
            </View>

            <View style={styles.sendCodeContainer}>
              <View style={styles.sendCodeContainer_1}>
                <View style={styles.buttonContainer}>
                  <Animated.View entering={FadeInDown.duration(1000).delay(3000)} style={styles.buttonContainer_1}>
                    <Pressable
                      style={({ pressed }) => [styles.codeButtonStyles, pressed && { transform: [{ scale: 0.97 }] }]}
                      onPress={handleReset}
                      disabled={status !== 'idle'}
                    >
                      {status === 'success' ? (
                        <Animated.View entering={ZoomIn.duration(300)} style={styles.successCircle}>
                          <Ionicons name='checkmark' size={20} color='#C6FF00' />
                        </Animated.View>
                      ) : (
                        <Text style={[Textstyle.link, {fontSize: 15, textDecorationLine: 'none'}]}>
                          {status === 'loading' ? 'Resetting...' : 'Reset password'}
                        </Text>
                      )}
                    </Pressable>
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
    height: '65%',
    position: 'absolute',
    top: 0
  },

  lockLogo: {
    // backgroundColor: 'blue',
    width: '100%',
    height: '20%',
    alignItems: 'center',
    justifyContent: 'center'
  },

  lockLogo_1: {
    backgroundColor: '#C6FF00',
    width: '18%',
    height: '65%',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center'
  },

  headerContainer: {
    // backgroundColor: 'green',
    width: '100%',
    height: '20%',
    alignItems: 'center',
    justifyContent: 'center'
  },

  headerContainer_1: {
    // backgroundColor: 'aqua',
    width: '100%',
    height: '90%'
  },

  forgotHeader: {
    // backgroundColor: 'brown',
    width: '100%',
    height: '55%',
    alignItems: 'center',
    justifyContent: 'flex-start'
  },

  forgotText: {
    // backgroundColor: 'pink',
    width: '100%',
    height: '45%',
    alignItems: 'center',
    justifyContent: 'center'
  },

  textInputContainer: {
    // backgroundColor: 'yellow',
    width: '100%',
    height: '45%',
  },

  textInputContainer_1: {
    // backgroundColor: 'red',
    width: '100%',
    height: '90%',
    position: 'absolute',
    bottom: 0,
    justifyContent: 'space-between'
  },

  inputFieldContainer: {
    // backgroundColor: 'black',
    width: '100%',
    height: '50%'
  },

  labelContainer: {
    // backgroundColor: 'blue',
    width: '100%',
    height: '25%',
    justifyContent: 'flex-start'
  },

  inputContainer: {
    // backgroundColor: 'aqua',
    width: '100%',
    height: '50%',
    justifyContent: 'center'
  },

  textInputStyles: {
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

  messageContainer: {
    // backgroundColor: 'pink',
    width: '100%',
    height: '25%',
    justifyContent: 'flex-end'
  },

  sendCodeContainer: {
    // backgroundColor: 'brown',
    width: '100%',
    height: '15%'
  },

  sendCodeContainer_1: {
    // backgroundColor: 'green',
    width: '100%',
    height: '70%',
    position: 'absolute',
    bottom: 0
  },

  buttonContainer: {
    // backgroundColor: 'blue',
    width: '100%',
    height: '100%',
    justifyContent: 'space-between'
  },

  buttonContainer_1: {
    // backgroundColor: 'red',
    width: '100%',
    height: '100%'
  },

  codeButtonStyles: {
    backgroundColor: '#C6FF00',
    width: '100%',
    height: '100%',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center'
  },

  successCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#0A0A0A',
    alignItems: 'center',
    justifyContent: 'center'
  },
})