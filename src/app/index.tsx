import { Text, View, StyleSheet, Image, Pressable } from "react-native";
import Animated, { ZoomIn, FadeInDown, Easing, FadeIn } from "react-native-reanimated";
import { useEffect } from "react";
import Svg, { Path } from "react-native-svg";
import {
  useSharedValue, useAnimatedStyle,
  withRepeat, withSequence, withTiming, withDelay,
} from "react-native-reanimated";

import { useRouter } from "expo-router";

import venvryBackground from '@/assets/images/Splash-selection.png'
import venvryLogo from '@/assets/images/VenvryLogo.png'


function Chevron({ d, delay, scale = 1  }: { d: string; delay: number; scale?: number }) {
  const v = useSharedValue(0);

  useEffect(() => {
    v.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 480, easing: Easing.inOut(Easing.ease) }),
          withTiming(0, { duration: 720, easing: Easing.inOut(Easing.ease) })
        ),
        -1
      )
    );
  }, []);

  // same as the design: fades 25% -> 100% and slides -2px -> +2px
  const style = useAnimatedStyle(() => ({
    opacity: 0.25 + 0.75 * v.value,
    transform: [{ translateX: -2 + 4 * v.value }],
  }));

  return (
    <Animated.View style={[{ position: "absolute", left: 0, top: 0 }, style]}>
      <Svg
        width={30}
        height={22}
        viewBox="0 0 30 22"
        fill="none"
        stroke="#C6FF00"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Path d={d} />
      </Svg>
    </Animated.View>
  );
}


export default function Index() {
  const driftX = useSharedValue(-18);

  useEffect(() => {
    driftX.value = withRepeat(
      withTiming(18, { duration: 8000, easing: Easing.inOut(Easing.ease) }),
      -1,   // repeat forever
      true  // reverse: go there and back instead of jumping to the start
    );
  }, []);

  const driftStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: driftX.value }],
  }));


  const router = useRouter();

  return (
    <View style={styles.splashScreen}>
      <View style={styles.appDisplay}>
        <View style={styles.venvryLogoContainer}>
          <View style={styles.venvryLogoContainer_1}>
            <View style={styles.venvryLogo}>
              <Animated.View entering={FadeIn.duration(1500)} style={styles.venvryLogo_1}>
                <Image source={venvryLogo} style={styles.venvoryLogoStyles} />
              </Animated.View>
            </View>

            <View style={styles.venvryName}>
              <Animated.Text entering={FadeInDown.delay(2000).duration(1500)} style={styles.appNameStyle}>Venvry</Animated.Text>
            </View>

            <View style={styles.venvryStanza}>
              <View style={styles.venvoryStanza_1}>
                <Animated.Text entering={FadeInDown.delay(3500).duration(1500)} style={styles.stanzaTextStyle}>
                  Watch it. Chat with the seller. Get it delivered by a verified rider.
                </Animated.Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.getStartedContainer}>
          <Animated.View entering={FadeIn.delay(5000).duration(1500)} style={styles.getStartedContainer_1}>
            <Pressable style={({ pressed }) => [styles.getStartedButton, pressed && { transform: [{ scale: 0.97 }] }]} onPress={() => {router.replace('/role-select')}}>
              <View style={styles.buttonText}>
                <Text style={styles.getStartedTextStyle}>Get started</Text>
              </View>

              <View style={styles.buttonAnimation}>
                <View style={styles.buttonAnimation_1}>
                  <View style={{ width: 30, height: 22, transform: [{ scale: 0.7 }] }}>
                    <Chevron d="M4 4l7 7-7 7" delay={0} />
                    <Chevron d="M11.5 4l7 7-7 7" delay={200} />
                    <Chevron d="M19 4l7 7-7 7" delay={400} />
                  </View>
                </View>
              </View>
            </Pressable>
          </Animated.View>
        </View>
      </View>

      <Animated.View style={[styles.backgroundV, driftStyle]}>
        <Image source={venvryBackground} style={[styles.venvryBackgroundLogo]}/>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  splashScreen: {
    backgroundColor: '#000',
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  appDisplay: {
    // backgroundColor: 'gold',
    width: '85%',
    height: '58%',
    position: 'absolute',
    zIndex: 2,
    bottom: '5%'
  },

  venvryLogoContainer: {
    // backgroundColor: 'purple',
    width: '100%',
    height: '50%',
    alignItems: 'center',
  },

  venvryLogoContainer_1: {
    // backgroundColor: 'yellow',
    width: '90%',
    height: '75%',
    position: 'relative',
    
  },

  venvryLogo: {
    // backgroundColor: 'red',
    width: '100%',
    height: '40%',
    alignItems: 'center',
    justifyContent: 'center'
  },

  venvryLogo_1: {
    // backgroundColor: 'pink',
    width: '24%',
    height: '89%'
  },

  venvoryLogoStyles: {
    width: '100%',
    height: '100%',
    objectFit: 'contain'
  },

  venvryName: {
    // backgroundColor: 'green',
    width: '100%',
    height: '25%',
    alignItems: 'center',
    justifyContent: 'center'
  },

  appNameStyle: {
    fontFamily: 'Manrope_800ExtraBold',
    fontSize: 28,
    color: '#f6f5f0'
  },

  venvryStanza: {
    // backgroundColor: 'indigo',
    width: '100%',
    height: '35%',
    alignItems: 'center',
    justifyContent: 'center'
  },

  venvoryStanza_1: {
    // backgroundColor: 'red',
    width: '80%',
    height: '60%',
    alignItems: 'center',
    justifyContent: 'space-around'
  },

  stanzaTextStyle: {
    color: '#c9c9c2',
    fontFamily: 'Manrope_500Medium',
    fontSize: 14,
    textAlign: 'center'
  },

  getStartedContainer: {
    // backgroundColor: 'pink',
    width: '100%',
    height: '50%'
  },

  getStartedContainer_1: {
    // backgroundColor: 'purple',
    width: '100%',
    height: '50%',
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    bottom: 0
  },

  getStartedButton: {
    backgroundColor: '#C5FE00',
    width: '95%',
    height: 50,
    borderRadius: 50,
    flexDirection: 'row'
  },

  buttonText: {
    // backgroundColor: 'blue',
    width: '80%',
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
    left: '10%'
  },

  buttonAnimation: {
    // backgroundColor: 'red',
    width: '20%',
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

  backgroundV: {
    // backgroundColor: 'red',
    // width: '100%',
    height:  '90%',
    position: 'absolute',
    bottom: 0,
    left: -20,
    right: -20,
  },

  venvryBackgroundLogo: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  }


});
