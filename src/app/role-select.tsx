import { StyleSheet, Text, View, Pressable} from 'react-native'
import React, { useEffect } from 'react'

import Animated, {
  useSharedValue, useAnimatedStyle,
  withRepeat, withTiming, Easing,
  ZoomIn, FadeInDown, FadeIn 
} from 'react-native-reanimated'

import Textstyle from '@/components/generalStyles'

import { Ionicons } from '@expo/vector-icons'
import { useRouter, Stack } from 'expo-router'


function NudgeChevron({ color = '#C6FF00' }: { color?: string }) {
  const x = useSharedValue(0)

  useEffect(() => {
    x.value = withRepeat(
      withTiming(5, { duration: 700, easing: Easing.inOut(Easing.ease) }),
      -1,    // forever
      true   // reverse: go right, then back left
    )
  }, [])

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }],
  }))

  return (
    <Animated.View style={animatedStyle}>
      <Ionicons name='chevron-forward' size={13} color={color} />
    </Animated.View>
  )
}

export default function SelectRole() {

    const router = useRouter()

  return (
    <View style={styles.roleContainer}>
        
        <View style={styles.roleContainer_1}>
            <Stack.Screen options={{ headerBackVisible: false, gestureEnabled: false }} />

            <View style={styles.roleContainer_2}>
                <Animated.View entering={FadeInDown.duration(500).delay(500)} style={styles.questionContainer}>
                    <View style={styles.questionContainer_1}>
                        <Text style={Textstyle.roleHeader}>How will you use Venvry?</Text>
                        <Text style={Textstyle.roleText}>Pick one to start. You can add another role later.</Text>
                    </View>
                </Animated.View>

                <Animated.View entering={FadeInDown.duration(500).delay(1000)} style={styles.buyerContainer}>
                    <View style={styles.buyerContainer_1}>
                        <Pressable style={({ pressed }) => [styles.roleButton, {backgroundColor: '#0A0A0A'}, pressed && { transform: [{ scale: 0.97 }] }]} onPress={() => {router.push('/(onboarding)/buyerSplash')}}>
                            <View style={styles.iconContainer}>
                                <View style={[styles.iconContainer_1, {backgroundColor: '#C6FF00'}]}>
                                    <Ionicons name='bag' size={20} color='#0A0A0A'/>
                                </View>
                            </View>

                            <View style={styles.userRoleContainer}>
                                <View style={styles.userRoleContainer_1}>
                                    <View style={styles.roleTextContainer}>
                                        <Text style={Textstyle.userRoleHeader}>I want to buy</Text>
                                        <Text style={Textstyle.userRoleText}>Watch videos from trusted sellers and order in a few taps.</Text>
                                    </View>
                                </View>
                            </View>

                            <View style={styles.chevronArrowContainer}>
                                <View style={styles.chevronArrowContainer_1}>
                                    <NudgeChevron />
                                </View>
                            </View>
                        </Pressable>
                    </View>
                </Animated.View>

                <Animated.View entering={FadeInDown.duration(500).delay(1500)} style={styles.sellerContainer}>
                    <View style={styles.sellerContainer_1}>
                        <Pressable style={({ pressed }) => [styles.roleButton, {backgroundColor: '#C6FF00'}, pressed && { transform: [{ scale: 0.97 }] }]} onPress={() => {router.push('/(onboarding)/sellerSplash')}}>
                            <View style={styles.iconContainer}>
                                <View style={[styles.iconContainer_1, {backgroundColor: '#0A0A0A'}]}>
                                    <Ionicons name='videocam' size={20} color='#C6FF00'/>
                                </View>
                            </View>

                            <View style={styles.userRoleContainer}>
                                <View style={styles.userRoleContainer_1}>
                                    <View style={styles.roleTextContainer}>
                                        <Text style={[Textstyle.userRoleHeader, {color: '#0A0A0A'}]}>I want to sell</Text>
                                        <Text style={[Textstyle.userRoleText, {color: '#0A0A0A'}]}>Post videos of what you sell and reach more buyers.</Text>
                                    </View>
                                </View>
                            </View>

                            <View style={styles.chevronArrowContainer}>
                                <View style={styles.chevronArrowContainer_1}>
                                    <NudgeChevron color='#0A0A0A'/>
                                </View>
                            </View>
                        </Pressable>
                    </View>
                </Animated.View>

                <Animated.View entering={FadeInDown.duration(500).delay(2000)} style={styles.riderContainer}>
                    <View style={styles.riderContainer_1}>
                        <Pressable style={({ pressed }) => [styles.roleButton, {backgroundColor: '#F6F5F0'}, pressed && { transform: [{ scale: 0.97 }] }]} onPress={() => {router.push('/(onboarding)/riderSplash')}}>
                            <View style={styles.iconContainer}>
                                <View style={[styles.iconContainer_1, {backgroundColor: '#0A0A0A'}]}>
                                    <Ionicons name='bicycle' size={20} color='#C6FF00'/>
                                </View>
                            </View>

                            <View style={styles.userRoleContainer}>
                                <View style={styles.userRoleContainer_1}>
                                    <View style={styles.roleTextContainer}>
                                        <Text style={[Textstyle.userRoleHeader, {color: '#0A0A0A'}]}>I want to deliver</Text>
                                        <Text style={[Textstyle.userRoleText, {color: '#0A0A0A'}]}>Deliver orders from verified sellers and get rewarded.</Text>
                                    </View>
                                </View>
                            </View>

                            <View style={styles.chevronArrowContainer}>
                                <View style={styles.chevronArrowContainer_1}>
                                    <NudgeChevron color='#0A0A0A'/>
                                </View>
                            </View>
                        </Pressable>
                    </View>
                </Animated.View>


                <View style={styles.blankSpace}></View>
            </View>
        </View>
    </View>
  )
}

const styles = StyleSheet.create({
    roleContainer: {
        backgroundColor: '#F6F5F0',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },

    roleContainer_1: {
        // backgroundColor: 'red',
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center'
    },

    roleContainer_2: {
        // backgroundColor: 'gold',
        width: '100%',
        height: '100%'
    },

    questionContainer: {
        // backgroundColor: 'green',
        width: '100%',
        height: '24%',
        alignItems: 'center',
        justifyContent: 'center'
    },

    questionContainer_1: {
        // backgroundColor: 'blue',
        width: '90%',
        height: '65%',
        alignItems: 'flex-start',
        justifyContent: 'space-around'
    },

    buyerContainer: {
        // backgroundColor: 'orange',
        width: '100%',
        height: '22%',
        alignItems: 'center',
        justifyContent: 'center'
    },

    buyerContainer_1: {
        // backgroundColor: 'aqua',
        width: '90%',
        height: '85%',
        borderRadius: 20
    },

    roleButton: {
        // backgroundColor: 'pink',
        width: '100%',
        height: '100%',
        borderRadius: 20,
        flexDirection: 'row'
    },

    iconContainer: {
        // backgroundColor: 'blue',
        width: '25%',
        height: '100%',
        borderTopLeftRadius: 20,
        borderBottomLeftRadius: 20,
        alignItems: 'center',
        justifyContent: 'center'
    },

    iconContainer_1: {
        width: '63%',
        height: '42%',
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center'
    },

    userRoleContainer: {
        // backgroundColor: 'green',
        width: '65%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center'
    },

    userRoleContainer_1: {
        // backgroundColor: 'aqua',
        width: '100%',
        height: '50%',
        justifyContent: 'center'  
    },

    roleTextContainer: {
        // backgroundColor: 'red',
        width: '90%',
        height: '100%',
    },

    chevronArrowContainer: {
        // backgroundColor: 'red',
        width: '10%',
        height: '100%',
        borderTopRightRadius: 20,
        borderBottomRightRadius: 20,
        justifyContent: 'center'
    },

    chevronArrowContainer_1: {
        // backgroundColor: 'blue',
        width: '40%',
        height: '15%',
        alignItems: 'center',
        justifyContent: 'center'
    },

    sellerContainer: {
        // backgroundColor: 'purple',
        width: '100%',
        height: '22%',
        alignItems: 'center',
        justifyContent: 'center'
    },

    sellerContainer_1: {
        // backgroundColor: 'red',
        width: '90%',
        height: '85%',
        borderRadius: 20
    },

    riderContainer: {
        // backgroundColor: 'brown',
        width: '100%',
        height: '22%',
        alignItems: 'center',
        justifyContent: 'center'
    },

    riderContainer_1: {
        // backgroundColor: 'yellow',
        width: '90%',
        height: '85%',
        borderRadius: 20
    },

    blankSpace: {
        // backgroundColor: 'aqua',
        width: '100%',
        height: '10%'
    }
})