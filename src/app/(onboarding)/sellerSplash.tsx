import { Image, Pressable, StyleSheet, Text, View } from 'react-native'

import Animated, { ZoomIn, FadeInDown, Easing, FadeIn } from "react-native-reanimated";

import { useRouter } from 'expo-router';

import Textstyle from '@/components/generalStyles'
import NudgeIcon from '@/components/NudgeIcon'

import splashImage from '@/assets/images/sellerSplash.png'

export default function SellerSplash() {

  const router = useRouter()
  return (
    <View style={styles.container}>
      <Image source={splashImage} style={styles.splashImageStyles}/>

      <View style={styles.textButtonContainer}>
        <View style={styles.textButtonContainer_1}>
          <View style={styles.splashCaptionContainer}>
            <View style={styles.boldCaptionContainer}>
              <Animated.View entering={FadeInDown.duration(1000).delay(1000)} style={styles.boldCaptionContainer_1}>
                <Text style={[Textstyle.roleHeader, {color: '#f6f5f0'}]}>Show it. Sell it. <Text style={{color: '#C6FF00'}}>Grow your shop.</Text></Text>
              </Animated.View>
            </View>

            <View style={styles.captionBelow}>
              <Animated.View entering={FadeInDown.duration(1000).delay(1500)} style={styles.captionBelow_1}>
                <Text style={[Textstyle.roleText, {color: '#d8d8d1', textAlign: 'center'}]}>Post videos of what you sell, chat with buyers and build a trusted name.</Text>
              </Animated.View>
            </View>
          </View>

          <View style={styles.splashScreenButton}>
            <Animated.View entering={FadeInDown.duration(1000).delay(2500)} style={styles.splashScreenButton_1}>
              <Pressable style={({ pressed }) => [styles.getStartedButton, pressed && { transform: [{ scale: 0.97 }] }]} onPress={() => router.replace({ pathname: '/(auth)/login', params: { role: 'seller' } })}>
                <View style={styles.buttonText}>
                  <Text style={styles.getStartedTextStyle}>
                    Get started
                  </Text>
                </View>

                <View style={styles.buttonAnimation}>
                  <View style={styles.buttonAnimation_1}>
                    <NudgeIcon name='arrow-forward' size={15} color='#C6FF00'/>
                  </View>
                </View>
              </Pressable>
            </Animated.View>
          </View>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    // backgroundColor:  'red',
    width: '100%',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },

  splashImageStyles: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },

  textButtonContainer: {
    // backgroundColor: 'green',
    width: '90%',
    height: '77%',
    position: 'absolute',
    zIndex: 1,
    bottom: '6%'
  },

  textButtonContainer_1: {
    // backgroundColor: 'orange',
    width: '100%',
    height: '100%',
  },

  splashCaptionContainer: {
    // backgroundColor: 'blue',
    width: '100%',
    height: '85%',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  boldCaptionContainer: {
    // backgroundColor: 'aqua',
    width: '100%',
    height: '15%'
  },

  boldCaptionContainer_1: {
    // backgroundColor: 'green',
    width: '71%',
    height: '100%'
  },

  captionBelow: {
    // backgroundColor: 'black',
    width: '100%',
    height: '7%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '6%'
  },

  captionBelow_1: {
    // backgroundColor: 'green',
    width: '87%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  },

  splashScreenButton: {
    // backgroundColor: 'yellow',
    width: '100%',
    height: '15%',
    alignItems: 'center',
    justifyContent: 'center'
  },

  splashScreenButton_1: {
    // backgroundColor: 'pink',
    width: '100%',
    height: '55%',
    alignItems: 'center',
    justifyContent: 'center'
  },

   getStartedButton: {
    backgroundColor: '#C5FE00',
    width: '95%',
    height: '100%',
    borderRadius: 50,
    flexDirection: 'row'
  },

  buttonText: {
    // backgroundColor: 'blue',
    width: '82%',
    height: '100%',
    borderTopLeftRadius: 50,
    borderBottomLeftRadius: 50,
    alignItems: 'center',
    justifyContent: 'center'
  },

  getStartedTextStyle: {
    fontFamily: 'Manrope_800ExtraBold',
    fontSize: 15,
    color: '#0A0A0A',
    left: '12%'
  },

  buttonAnimation: {
    // backgroundColor: 'red',
    width: '18%',
    height: '100%',
    borderTopRightRadius: 50,
    borderBottomRightRadius: 50,
    alignItems: 'center',
    justifyContent: 'center'
  },

  buttonAnimation_1: {
    backgroundColor: '#0A0A0A',
    width: '75%',
    height: '80%',
    borderRadius: '50%',
    alignItems: 'center',
    justifyContent: 'center'
  },


  
})