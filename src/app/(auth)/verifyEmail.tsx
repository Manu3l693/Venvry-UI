import {
  Keyboard, NativeSyntheticEvent, Pressable, StyleSheet, Text,
  TextInput, TextInputKeyPressEvent, View
} from 'react-native'

import Animated, {
  useSharedValue, useAnimatedStyle,
  withRepeat, withTiming, Easing,
  ZoomIn, FadeInDown, FadeIn 
} from 'react-native-reanimated'

import { ComponentRef, useRef, useState } from 'react'

import { useRouter } from 'expo-router'

import Textstyle from '@/components/generalStyles'

import { Ionicons } from '@expo/vector-icons'

export default function VerifyEmail() {

    

    const [focusedIndex, setFocusedIndex] = useState<number | null>(null)

    const inputs = useRef<(ComponentRef<typeof TextInput> | null)[]>([])
    const [code, setCode] = useState<string[]>(['', '', '', '', '', ''])

    const handleChange = (text: string, i: number) => {
    const digits = text.replace(/\D/g, '') // numbers only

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

  const router = useRouter()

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
                    <Text style={[Textstyle.roleHeader, {fontSize: 13}]}>ada@example.com</Text>
                </Animated.View>
            </View>
        </View>

        <View style={styles.codeContainer}>
            <View style={styles.codeContainer_1}>
                <Animated.View entering={FadeInDown.duration(1000).delay(2000)} style={styles.textInputContainer}>
                    <TextInput
                      ref={(el) => { inputs.current[0] = el }}
                      value={code[0]}
                      style={[styles.textInputStyles, { borderColor: focusedIndex === 0 ? '#C6FF00' : 'transparent' }]}
                      keyboardType='number-pad' selectionColor='#C6FF00'
                      onChangeText={(t) => handleChange(t, 0)}
                      onKeyPress={(e) => handleKeyPress(e, 0)}
                      onFocus={() => setFocusedIndex(0)} onBlur={() => setFocusedIndex(null)}
                    />
                    <TextInput
                      ref={(el) => { inputs.current[1] = el }}
                      value={code[1]}
                      style={[styles.textInputStyles, { borderColor: focusedIndex === 1 ? '#C6FF00' : 'transparent' }]}
                      keyboardType='number-pad' selectionColor='#C6FF00'
                      onChangeText={(t) => handleChange(t, 1)}
                      onKeyPress={(e) => handleKeyPress(e, 1)}
                      onFocus={() => setFocusedIndex(1)} onBlur={() => setFocusedIndex(null)}
                    />
                    <TextInput
                      ref={(el) => { inputs.current[2] = el }}
                      value={code[2]}
                      style={[styles.textInputStyles, { borderColor: focusedIndex === 2 ? '#C6FF00' : 'transparent' }]}
                      keyboardType='number-pad' selectionColor='#C6FF00'
                      onChangeText={(t) => handleChange(t, 2)}
                      onKeyPress={(e) => handleKeyPress(e, 2)}
                      onFocus={() => setFocusedIndex(2)} onBlur={() => setFocusedIndex(null)}
                    />
                    <TextInput
                      ref={(el) => { inputs.current[3] = el }}
                      value={code[3]}
                      style={[styles.textInputStyles, { borderColor: focusedIndex === 3 ? '#C6FF00' : 'transparent' }]}
                      keyboardType='number-pad' selectionColor='#C6FF00'
                      onChangeText={(t) => handleChange(t, 3)}
                      onKeyPress={(e) => handleKeyPress(e, 3)}
                      onFocus={() => setFocusedIndex(3)} onBlur={() => setFocusedIndex(null)}
                    />
                    <TextInput
                      ref={(el) => { inputs.current[4] = el }}
                      value={code[4]}
                      style={[styles.textInputStyles, { borderColor: focusedIndex === 4 ? '#C6FF00' : 'transparent' }]}
                      keyboardType='number-pad' selectionColor='#C6FF00'
                      onChangeText={(t) => handleChange(t, 4)}
                      onKeyPress={(e) => handleKeyPress(e, 4)}
                      onFocus={() => setFocusedIndex(4)} onBlur={() => setFocusedIndex(null)}
                    />
                    <TextInput
                      ref={(el) => { inputs.current[5] = el }}
                      value={code[5]}
                      style={[styles.textInputStyles, { borderColor: focusedIndex === 5 ? '#C6FF00' : 'transparent' }]}
                      keyboardType='number-pad' selectionColor='#C6FF00'
                      onChangeText={(t) => handleChange(t, 5)}
                      onKeyPress={(e) => handleKeyPress(e, 5)}
                      onFocus={() => setFocusedIndex(5)} onBlur={() => setFocusedIndex(null)}
                    />
                </Animated.View>

                <Animated.View entering={FadeInDown.duration(1000).delay(2500)} style={styles.messageContainer}>
                    <Text style={Textstyle.roleText}>Enter the code we sent you</Text>
                </Animated.View>
            </View>
        </View>

        <View style={styles.buttonContainer}>
            <View style={styles.buttonContainer_1}>
                <View style={styles.verifyButtonContainer}>
                    <Animated.View entering={FadeInDown.duration(1000).delay(3000)} style={styles.verifyButtonContainer_1}>
                        <Pressable style={styles.verifyButton}>
                            <Text style={[Textstyle.link, {fontSize: 15, textDecorationLine: 'none'}]}>Continue</Text>
                        </Pressable>
                    </Animated.View>

                    <Animated.View entering={FadeInDown.duration(1000).delay(3500)} style={styles.resendContainer}>
                        <Text style={Textstyle.roleText}>Didn't get a code?{''}<Text style={[Textstyle.link, {fontSize: 13}]}> Resend</Text> in </Text>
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

    resendContainer: {
        // backgroundColor: 'brown',
        width: '100%',
        height: '25%',
        alignItems: 'center',
        justifyContent: 'center'
    }
})