import { StyleSheet, Text, TextInput, View, Pressable } from 'react-native'

import Textstyle from '@/components/generalStyles'

import { Ionicons } from '@expo/vector-icons'
import { Link, useRouter } from 'expo-router'

import Animated, {
  useSharedValue, useAnimatedStyle,
  withRepeat, withTiming, Easing,
  ZoomIn, FadeInDown, FadeIn 
} from 'react-native-reanimated'

export default function ForgotPassword() {

  const router = useRouter()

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
              <TextInput style={styles.textInputStyles} placeholder='you@example.com' placeholderTextColor='#757575'/>
            </View>

            <View style={styles.messageContainer}>
              <Text style={Textstyle.labelText}></Text>
            </View>
          </Animated.View>
        </View>

        <View style={styles.sendCodeContainer}>
          <View style={styles.sendCodeContainer_1}>
            <View style={styles.buttonContainer}>
              <Animated.View entering={FadeInDown.duration(1000).delay(2500)} style={styles.buttonContainer_1}>
                <Pressable style={styles.codeButtonStyles} onPress={() => router.push('/(auth)/setNewPassword')}>
                  <Text style={[Textstyle.link, {fontSize: 15, textDecorationLine: 'none'}]}>Send code</Text>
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

  rememberContainer: {
    // backgroundColor: 'gold',
    width: '100%',
    height: '25%',
    alignItems: 'center',
    justifyContent: 'center'
  }
})