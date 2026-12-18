import {
  Keyboard, Pressable, StyleSheet, Text,
  TextInput, TextInputKeyPressEvent, View
} from 'react-native'

import Animated, {
  ZoomIn, FadeInDown
} from 'react-native-reanimated'

import { ComponentRef, useEffect, useRef, useState } from 'react'

import { useLocalSearchParams, useRouter } from 'expo-router'

import Textstyle from '@/components/generalStyles'

import { Colors } from '@/constants/colors'

import { Ionicons } from '@expo/vector-icons'

import { api, getApiErrors } from '@/api/client'

const RESEND_SECONDS = 60

export default function VerifyEmail() {

    const router = useRouter()

    // email, role and purpose ('verify' | 'reset') come from the page that sent the user here
    const { email, role, purpose } = useLocalSearchParams<{ email: string; role: string; purpose?: string }>()
    const isReset = purpose === 'reset'

    const [focusedIndex, setFocusedIndex] = useState<number | null>(null)

    const inputs = useRef<(ComponentRef<typeof TextInput> | null)[]>([])
    const [code, setCode] = useState<string[]>(['', '', '', '', '', ''])

    const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')
    const [error, setError] = useState('')
    const [info, setInfo] = useState('')
    const [cooldown, setCooldown] = useState(RESEND_SECONDS)
    const [resending, setResending] = useState(false)

    // resend countdown
    useEffect(() => {
      if (cooldown <= 0) return
      const t = setTimeout(() => setCooldown((c) => c - 1), 1000)
      return () => clearTimeout(t)
    }, [cooldown])

    const handleChange = (text: string, i: number) => {
      const digits = text.replace(/\D/g, '') // numbers only
      setError('')
      setInfo('')

      // pasted code (or autofill): spread it across the boxes
      if (digits.length > 1) {
        const next = [...code]
        digits.slice(0, 6 - i).split('').forEach((d, k) => { next[i + k] = d })
        setCode(next)
        const last = Math.min(i + digits.length, 6) - 1
        if (last >= 5) Keyboard.dismiss()
        else inputs.current[last + 1]?.focus()
        return
      }

      const next = [...code]
      next[i] = digits          // a single digit, or '' if deleted
      setCode(next)

      if (digits && i < 5) inputs.current[i + 1]?.focus()
      if (digits && i === 5) Keyboard.dismiss()
    }

    const handleKeyPress = (e: TextInputKeyPressEvent, i: number) => {
      // backspace on an empty box: go back and clear the previous one
      if (e.nativeEvent.key === 'Backspace' && !code[i] && i > 0) {
        const next = [...code]
        next[i - 1] = ''
        setCode(next)
        inputs.current[i - 1]?.focus()
      }
    }

    const resetBoxes = () => {
      setCode(['', '', '', '', '', ''])
      setTimeout(() => inputs.current[0]?.focus(), 50)
    }

    const handleVerify = async () => {
      if (status !== 'idle') return
      const joined = code.join('')

      if (joined.length < 6) {
        setError('Enter the 6-digit code')
        return
      }

      Keyboard.dismiss()
      setError('')
      setInfo('')
      setStatus('loading')

      try {
        if (isReset) {
          const res = await api.post('/auth/verify-reset-code', { email, role, code: joined })
          setStatus('success')
          setTimeout(() => {
            router.replace({
              pathname: '/setNewPassword',
              params: { email, role, resetToken: res.data.resetToken },
            } as any)
          }, 900)
        } else {
          await api.post('/auth/verify-email', { email, role, code: joined })
          setStatus('success')
          // email verified: send them to log in as the same role
          setTimeout(() => {
            router.replace({ pathname: '/login', params: { role } } as any)
          }, 900)
        }
      } catch (err) {
        const errors = getApiErrors(err)
        setError(errors[0]?.message ?? 'Something went wrong. Please try again.')
        setStatus('idle')
        resetBoxes()
      }
    }

    const handleResend = async () => {
      if (cooldown > 0 || resending) return
      setResending(true)
      setError('')
      setInfo('')

      try {
        await api.post('/auth/resend-code', { email, role, purpose: isReset ? 'reset' : 'verify' })
        setCooldown(RESEND_SECONDS)
        setInfo('A new code has been sent')
        resetBoxes()
      } catch (err) {
        const errors = getApiErrors(err)
        setError(errors[0]?.message ?? 'Could not resend the code. Please try again.')
      } finally {
        setResending(false)
      }
    }

  return (
    <View style={styles.container}>
      <View style={styles.verifyContainer}>
        <View style={styles.emailLogoContainer}>
            <Animated.View entering={FadeInDown.duration(1000).delay(500)} style={styles.emailLogoContainer_1}>
                <Ionicons name='mail' size={25} color='#0A0A0A' />
            </Animated.View>
        </View>

        <View style={styles.verifyEmailHeader}>
            <View style={styles.verifyEmailHeader_1}>
                <Animated.View entering={FadeInDown.duration(1000).delay(1000)} style={styles.verifyHeaderText}>
                    <Text style={[Textstyle.loginHeader, {fontSize: 30}]}>Verify your email</Text>
                </Animated.View>

                <Animated.View entering={FadeInDown.duration(1000).delay(1500)} style={styles.verifyOtherText}>
                    <Text style={Textstyle.roleText}>We sent a 6-digit code to</Text>
                    <Text style={[Textstyle.roleHeader, {fontSize: 13}]} numberOfLines={1}>{email}</Text>
                </Animated.View>
            </View>
        </View>

        <View style={styles.codeContainer}>
            <View style={styles.codeContainer_1}>
                <Animated.View entering={FadeInDown.duration(1000).delay(2000)} style={styles.textInputContainer}>
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <TextInput
                        key={i}
                        ref={(el) => { inputs.current[i] = el }}
                        value={code[i]}
                        style={[
                          styles.textInputStyles,
                          { borderColor: error ? Colors.alert : focusedIndex === i ? '#C6FF00' : 'transparent' }
                        ]}
                        keyboardType='number-pad' selectionColor='#C6FF00'
                        editable={status === 'idle'}
                        onChangeText={(t) => handleChange(t, i)}
                        onKeyPress={(e) => handleKeyPress(e, i)}
                        onFocus={() => setFocusedIndex(i)} onBlur={() => setFocusedIndex(null)}
                      />
                    ))}
                </Animated.View>

                <Animated.View entering={FadeInDown.duration(1000).delay(2500)} style={styles.messageContainer}>
                    <Text
                      numberOfLines={2}
                      style={[Textstyle.roleText, error ? { color: Colors.alert } : null, { textAlign: 'center' }]}
                    >
                      {error || info || 'Enter the code we sent you'}
                    </Text>
                </Animated.View>
            </View>
        </View>

        <View style={styles.buttonContainer}>
            <View style={styles.buttonContainer_1}>
                <View style={styles.verifyButtonContainer}>
                    <Animated.View entering={FadeInDown.duration(1000).delay(3000)} style={styles.verifyButtonContainer_1}>
                        <Pressable
                          onPress={handleVerify}
                          disabled={status !== 'idle'}
                          style={({ pressed }) => [styles.verifyButton, pressed && { transform: [{ scale: 0.97 }] }]}
                        >
                            {status === 'success' ? (
                              <Animated.View entering={ZoomIn.duration(300)} style={styles.successCircle}>
                                <Ionicons name='checkmark' size={20} color='#C6FF00' />
                              </Animated.View>
                            ) : (
                              <Text style={[Textstyle.link, {fontSize: 15, textDecorationLine: 'none'}]}>
                                {status === 'loading' ? 'Verifying...' : 'Continue'}
                              </Text>
                            )}
                        </Pressable>
                    </Animated.View>

                    <Animated.View entering={FadeInDown.duration(1000).delay(3500)} style={styles.resendContainer}>
                        {cooldown > 0 ? (
                          <Text style={Textstyle.roleText}>Didn't get a code? Resend in {cooldown}s</Text>
                        ) : (
                          <Text style={Textstyle.roleText}>
                            Didn't get a code?
                            <Text onPress={handleResend} style={[Textstyle.link, {fontSize: 13}]}>
                              {resending ? ' Sending...' : ' Resend'}
                            </Text>
                          </Text>
                        )}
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

    verifyContainer: {
        // backgroundColor: 'green',
        width: '90%',
        height: '65%',
        position: 'absolute',
        top: 0
    },

    emailLogoContainer: {
        // backgroundColor: 'blue',
        width: '100%',
        height: '20%',
        alignItems: 'center',
        justifyContent: 'center'
    },

    emailLogoContainer_1: {
        backgroundColor: '#C6FF00',
        width: '18%',
        height: '65%',
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center'
    },

    verifyEmailHeader: {
        // backgroundColor: 'purple',
        width: '100%',
        height: '20%',
        alignItems: 'center',
        justifyContent: 'center'
    },

    verifyEmailHeader_1: {
        // backgroundColor: 'aqua',
        width: '70%',
        height: '100%'
    },

    verifyHeaderText: {
        // backgroundColor: 'yellow',
        width: '100%',
        height: '55%',
        alignItems: 'center',
        justifyContent: 'flex-start'
    },

    verifyOtherText: {
        // backgroundColor: 'pink',
        width: '100%',
        height: '45%',
        alignItems: 'center',
        justifyContent: 'space-around'
    },

    codeContainer: {
        // backgroundColor: 'yellow',
        width: '100%',
        height: '30%',
        justifyContent: 'center'
    },

    codeContainer_1: {
        // backgroundColor: 'blue',
        width: '100%',
        height: '80%',
        alignItems: 'center',
        justifyContent: 'space-around'
    },

    textInputContainer: {
        // backgroundColor: 'aqua',
        width: '100%',
        height: '46%',
        flexDirection: 'row',
        justifyContent: 'space-between'
    },

    textInputStyles: {
        backgroundColor: '#FFFFFF',
        width: '14%',
        height: '100%',
        borderRadius: 10,
        borderWidth: 2,
        fontSize: 24,
        fontWeight: '800',
        color: '#0A0A0A',
        textAlign: 'center',
        textAlignVertical: 'center',
        padding: 0,
    },

    messageContainer: {
        // backgroundColor: 'pink',
        width: '100%',
        height: '20%',
        alignItems: 'center',
        justifyContent: 'flex-end'
    },

    buttonContainer: {
        // backgroundColor: 'red',
        width: '100%',
        height: '30%',
    },

    buttonContainer_1: {
        // backgroundColor: 'blue',
        width: '100%',
        height: '100%',
    },

    verifyButtonContainer: {
        // backgroundColor: 'yellow',
        width: '100%',
        height: '75%',
        justifyContent: 'space-between'
    },

    verifyButtonContainer_1: {
        // backgroundColor: 'green',
        width: '100%',
        height: '50%'
    },

    verifyButton: {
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

    resendContainer: {
        // backgroundColor: 'brown',
        width: '100%',
        height: '25%',
        alignItems: 'center',
        justifyContent: 'center'
    }
})