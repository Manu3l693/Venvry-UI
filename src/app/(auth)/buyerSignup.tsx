import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { useState } from 'react'
import Animated, {
  useSharedValue, useAnimatedStyle,
  withRepeat, withTiming, Easing,
  ZoomIn, FadeInDown, FadeIn 
} from 'react-native-reanimated'

import { GoogleIcon, AppleIcon } from '@/components/socialIcons'

import Textstyle from '@/components/generalStyles'

import { Link } from 'expo-router'

export default function BuyerSignup() {

  const [pageHeight, setPageHeight] = useState<number | undefined>(undefined)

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
        <View style={styles.container_1}>
          <View style={styles.createAccountHeader}>
            <Animated.View entering={FadeInDown.duration(1000)} style={styles.createAccountHeader_1}>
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
                  <TextInput style={styles.textInputStyle} placeholder='e.g. Ada Okafor' placeholderTextColor='#757575'/>
                </View>

                <View style={styles.inputMessage}>
                  <Text style={Textstyle.labelText}></Text>
                </View>

              </Animated.View>

              <Animated.View entering={FadeInDown.duration(1000).delay(1500)} style={styles.inputFieldContainer}>

                <View style={styles.inputLabel}>
                  <Text style={Textstyle.signUplabel}>Email</Text>
                </View>

                <View style={styles.textInputField}>
                  <TextInput style={styles.textInputStyle} placeholder='you@example.com' placeholderTextColor='#757575'/>
                </View>

                <View style={styles.inputMessage}>
                  <Text style={Textstyle.labelText}></Text>
                </View>

              </Animated.View>

              <Animated.View entering={FadeInDown.duration(1000).delay(2000)} style={styles.inputFieldContainer}>

                <View style={styles.inputLabel}>
                  <Text style={Textstyle.signUplabel}>Password</Text>
                </View>

                <View style={styles.textInputField}>
                  <TextInput style={styles.textInputStyle} placeholder='At least 8 characters' placeholderTextColor='#757575'/>
                </View>

                <View style={styles.inputMessage}>
                  <Text style={Textstyle.labelText}></Text>
                </View>

              </Animated.View>

            </View>
          </View>

          <View style={styles.buttonContainer}>
            <View style={styles.buttonContainer_1}>
              <Animated.View entering={FadeInDown.duration(1000).delay(2500)} style={styles.signupButtonContainer}>
                <Pressable style={styles.signupButtonStyles}>
                  <Text style={[Textstyle.link, {fontSize: 15, textDecorationLine: 'none'}]}>Create account</Text>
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