import { Keyboard, StyleSheet, Text, TextInput, View, Pressable } from 'react-native'
import { useState } from 'react'

import Textstyle from '@/components/generalStyles'
import { Colors } from '@/constants/colors'

import { Ionicons } from '@expo/vector-icons'
import { Link, useLocalSearchParams, useRouter } from 'expo-router'

import Animated, { ZoomIn, FadeInDown } from 'react-native-reanimated'

import { api, getApiErrors, messagesFor, FieldError } from '@/api/client'

export default function ForgotPassword() {

  const router = useRouter()

  // the role comes from the login page, so we reset the right account
  const { role } = useLocalSearchParams<{ role?: string }>()

  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<FieldError[]>([])
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')

  const handleSendCode = async () => {
    if (status !== 'idle') return

    Keyboard.dismiss()
    setErrors([])

    if (!role) {
      setErrors([{ field: 'form', message: 'Go back to the login page and try again.' }])
      return
    }

    if (!email.trim()) {
      setErrors([{ field: 'email', message: 'Enter your email' }])
      return
    }

    setStatus('loading')

    try {
      const cleanEmail = email.trim().toLowerCase()
      await api.post('/auth/forgot-password', { email: cleanEmail, role })
      setStatus('success')
      setTimeout(() => {
        router.push({
          pathname: '/verifyEmail',
          params: { email: cleanEmail, role, purpose: 'reset' },
        } as any)
        // let the button go back to normal if they come back to this page
        setTimeout(() => setStatus('idle'), 400)
      }, 900)
    } catch (err) {
      const apiErrors = getApiErrors(err)
      setErrors(apiErrors.length ? apiErrors : [{ field: 'form', message: 'Something went wrong. Please try again.' }])
      setStatus('idle')
    }
  }

  const emailError = messagesFor(errors, 'email')[0] || messagesFor(errors, 'form')[0] || ''

  return (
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
              <Text style={[Textstyle.loginHeader, {fontSize: 30}]}>Forgot password?</Text>
            </Animated.View>

            <Animated.View entering={FadeInDown.duration(1000).delay(1500)} style={styles.forgotText}>
              <Text style={[Textstyle.roleText, {textAlign: 'center'}]}>No stress. Enter your email and we'll send you a code to reset it.</Text>
            </Animated.View>
          </View>
        </View>

        <View style={styles.textInputContainer}>
          <Animated.View entering={FadeInDown.duration(1000).delay(2000)} style={styles.textInputContainer_1}>
            <View style={styles.labelContainer}>
              <Text style={Textstyle.signUplabel}>Email</Text>
            </View>

            <View style={styles.inputContainer}>
              <TextInput
                style={[styles.textInputStyles, emailError ? { borderColor: Colors.alert } : null]}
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

            <View style={styles.messageContainer}>
              <Text numberOfLines={2} style={[Textstyle.labelText, { color: Colors.alert }]}>{emailError}</Text>
            </View>
          </Animated.View>
        </View>

        <View style={styles.sendCodeContainer}>
          <View style={styles.sendCodeContainer_1}>
            <View style={styles.buttonContainer}>
              <Animated.View entering={FadeInDown.duration(1000).delay(2500)} style={styles.buttonContainer_1}>
                <Pressable
                  style={({ pressed }) => [styles.codeButtonStyles, pressed && { transform: [{ scale: 0.97 }] }]}
                  onPress={handleSendCode}
                  disabled={status !== 'idle'}
                >
                  {status === 'success' ? (
                    <Animated.View entering={ZoomIn.duration(300)} style={styles.successCircle}>
                      <Ionicons name='checkmark' size={20} color='#C6FF00' />
                    </Animated.View>
                  ) : (
                    <Text style={[Textstyle.link, {fontSize: 15, textDecorationLine: 'none'}]}>
                      {status === 'loading' ? 'Sending...' : 'Send code'}
                    </Text>
                  )}
                </Pressable>
              </Animated.View>

              <Animated.View entering={FadeInDown.duration(1000).delay(3000)} style={styles.rememberContainer}>
                <Text style={Textstyle.roleText}>Remembered it? {''} <Link href='/(auth)/login' dismissTo style={Textstyle.link}>Log in</Link> </Text>
              </Animated.View>
            </View>
          </View>
        </View>
      </View>
    </View>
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
    height: '22%',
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
    height: '28%'
  },

  textInputContainer_1: {
    // backgroundColor: 'red',
    width: '100%',
    height: '70%',
    position: 'absolute',
    bottom: 0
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

  messageContainer: {
    // backgroundColor: 'pink',
    width: '100%',
    height: '25%',
    justifyContent: 'flex-end'
  },

  sendCodeContainer: {
    // backgroundColor: 'brown',
    width: '100%',
    height: '30%'
  },

  sendCodeContainer_1: {
    // backgroundColor: 'green',
    width: '100%',
    height: '90%',
    position: 'absolute',
    bottom: 0
  },

  buttonContainer: {
    // backgroundColor: 'blue',
    width: '100%',
    height: '65%',
    justifyContent: 'space-between'
  },

  buttonContainer_1: {
    // backgroundColor: 'red',
    width: '100%',
    height: '60%'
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

  rememberContainer: {
    // backgroundColor: 'gold',
    width: '100%',
    height: '25%',
    alignItems: 'center',
    justifyContent: 'center'
  }
})