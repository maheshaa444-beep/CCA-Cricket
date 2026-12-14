import React, { useCallback, useEffect, useState } from 'react'
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { useRouter } from 'expo-router'
import Animated, {
  useSharedValue,
  withTiming,
  useAnimatedStyle,
  useDerivedValue,
  useReducedMotion,
} from 'react-native-reanimated'
import { WelcomeSlide } from '../../components/onboarding/WelcomeSlide'
import { FadeIn } from '../../motion'
import { Colors } from '../../theme'
import { useFirstLaunch } from '../../hooks/useFirstLaunch'

const SLIDES = [
  {
    title: 'Train Like a Pro',
    subtitle:
      'Master professional drills designed by elite coaches.',
  },
  {
    title: 'Track Every Ball',
    subtitle:
      'Real-time analytics on bowling speed, accuracy, and consistency.',
  },
  {
    title: 'Join the Team',
    subtitle:
      'Connect with coaches, teammates, and the cricket community.',
  },
] as const

const SLIDE_WIDTH_FACTOR = 300

export default function Welcome() {
  const router = useRouter()
  const reducedMotion = useReducedMotion()
  const { markAsLaunched } = useFirstLaunch()
  const [activeIndex, setActiveIndex] = useState(0)

  // Drive the pager from React state; the shared value only mirrors it
  // for interpolation. Never mutate shared values inside event handlers
  // (react-hooks/immutability) — sync via effect instead.
  const progress = useSharedValue(0)

  useEffect(() => {
    progress.value = withTiming(activeIndex, {
      duration: reducedMotion ? 150 : 500,
    })
  }, [activeIndex, reducedMotion, progress])

  const translateX = useDerivedValue(
    () => -progress.value * SLIDE_WIDTH_FACTOR,
  )

  const slideStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }))

  const goToLogin = useCallback(async () => {
    await markAsLaunched()
    router.replace('/(auth)/login')
  }, [router, markAsLaunched])

  const handleNext = useCallback(() => {
    if (activeIndex < SLIDES.length - 1) {
      setActiveIndex(activeIndex + 1)
    } else {
      goToLogin()
    }
  }, [activeIndex, goToLogin])

  const handleSkip = useCallback(() => {
    goToLogin()
  }, [goToLogin])

  const isLastSlide = activeIndex === SLIDES.length - 1

  return (
    <View style={styles.container}>
      <View style={styles.skipContainer}>
        <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.slidesViewport}>
        <Animated.View style={[styles.slidesContainer, slideStyle]}>
          {SLIDES.map((slide, index) => (
            <View key={index} style={styles.slideWrapper}>
              <WelcomeSlide
                slideIndex={index}
                isActive={index === activeIndex}
              />
              <View style={styles.textContainer}>
                <Text style={styles.slideTitle}>{slide.title}</Text>
                <Text style={styles.slideSubtitle}>{slide.subtitle}</Text>
              </View>
            </View>
          ))}
        </Animated.View>
      </View>

      <View style={styles.bottomContainer}>
        <View style={styles.dotsContainer}>
          {SLIDES.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, index === activeIndex && styles.dotActive]}
            />
          ))}
        </View>

        <FadeIn delay={100}>
          <TouchableOpacity
            onPress={handleNext}
            style={[styles.nextButton, isLastSlide && styles.nextButtonLast]}
            activeOpacity={0.85}
          >
            <Text style={styles.nextButtonText}>
              {isLastSlide ? 'Get Started' : 'Next'}
            </Text>
          </TouchableOpacity>
        </FadeIn>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  skipContainer: {
    position: 'absolute',
    top: 60,
    right: 24,
    zIndex: 10,
  },
  skipButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.gray[100],
    borderRadius: 20,
  },
  skipText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: Colors.black,
  },
  slidesViewport: {
    flex: 1,
    overflow: 'hidden',
  },
  slidesContainer: {
    flex: 1,
    flexDirection: 'row',
    width: '300%',
  },
  slideWrapper: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  textContainer: {
    marginTop: 24,
    alignItems: 'center',
  },
  slideTitle: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 28,
    color: Colors.black,
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: 1,
  },
  slideSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    color: Colors.grey,
    textAlign: 'center',
    lineHeight: 22,
  },
  bottomContainer: {
    paddingBottom: 50,
    paddingHorizontal: 24,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 32,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.gray[300],
  },
  dotActive: {
    width: 24,
    backgroundColor: Colors.red,
  },
  nextButton: {
    minWidth: 120,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.red,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    alignSelf: 'center',
  },
  nextButtonLast: {
    minWidth: 180,
  },
  nextButtonText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    color: Colors.white,
  },
})
