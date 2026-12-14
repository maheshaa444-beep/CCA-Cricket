import React from 'react'
import { View, Text, StyleSheet, Dimensions } from 'react-native'
import {
  Svg,
  Line,
  Circle,
  Rect,
  Path,
  G,
  Text as SvgText,
  TSpan,
} from 'react-native-svg'
import Animated, {
  useSharedValue,
  withTiming,
  withDelay,
  useAnimatedProps,
  runOnJS,
  useReducedMotion,
} from 'react-native-reanimated'
import { FadeIn } from '../../motion'
import { Colors } from '../../theme'

const AnimatedPath = Animated.createAnimatedComponent(Path)
const AnimatedCircle = Animated.createAnimatedComponent(Circle)
const AnimatedG = Animated.createAnimatedComponent(G)

interface WelcomeSlideProps {
  slideIndex: number
  isActive: boolean
  onAnimationComplete?: () => void
}

const { width: SCREEN_WIDTH } = Dimensions.get('window')
const SLIDE_WIDTH = SCREEN_WIDTH * 0.85

export const WelcomeSlide = React.memo(
  ({ slideIndex, isActive, onAnimationComplete }: WelcomeSlideProps) => {
    const reducedMotion = useReducedMotion()
    const duration = reducedMotion ? 150 : 800

    const pitchLinesProgress = useSharedValue(0)
    const statCountersProgress = useSharedValue(0)
    const avatarsProgress = useSharedValue(0)

    const pitchLinesAnimatedProps = useAnimatedProps(() => {
      return { strokeDashoffset: pitchLinesProgress.value }
    })

    const statCountersAnimatedProps = useAnimatedProps(() => {
      return { opacity: statCountersProgress.value }
    })

    const avatarsAnimatedProps = useAnimatedProps(() => {
      return {
        opacity: avatarsProgress.value,
        transform: [{ translateX: (1 - avatarsProgress.value) * 30 }],
      }
    })

    React.useEffect(() => {
      if (!isActive) {
        pitchLinesProgress.value = 0
        statCountersProgress.value = 0
        avatarsProgress.value = 0
        return
      }

      const runAnimations = async () => {
        if (slideIndex === 0) {
          pitchLinesProgress.value = withTiming(1, { duration }, (finished) => {
            if (finished && onAnimationComplete) runOnJS(onAnimationComplete)()
          })
        } else if (slideIndex === 1) {
          statCountersProgress.value = withTiming(
            1,
            { duration },
            (finished) => {
              if (finished && onAnimationComplete)
                runOnJS(onAnimationComplete)()
            },
          )
        } else if (slideIndex === 2) {
          avatarsProgress.value = withTiming(1, { duration }, (finished) => {
            if (finished && onAnimationComplete) runOnJS(onAnimationComplete)()
          })
        }
      }

      runAnimations()
    }, [isActive, slideIndex])

    if (slideIndex === 0) {
      return (
        <FadeIn delay={reducedMotion ? 0 : 100}>
          <View style={styles.slideContainer}>
            <Svg
              width={SLIDE_WIDTH}
              height={SLIDE_WIDTH * 0.7}
              style={styles.svg}
            >
              <Rect
                x={0}
                y={0}
                width={SLIDE_WIDTH}
                height={SLIDE_WIDTH * 0.7}
                fill={Colors.green}
                rx={16}
              />
              <AnimatedG
                stroke={Colors.white}
                strokeWidth={3}
                strokeDasharray={20}
                strokeDashoffset={20}
                animatedProps={pitchLinesAnimatedProps}
              >
                <Line x1={40} y1={40} x2={SLIDE_WIDTH - 40} y2={40} />
                <Line
                  x1={40}
                  y1={SLIDE_WIDTH * 0.7 - 40}
                  x2={SLIDE_WIDTH - 40}
                  y2={SLIDE_WIDTH * 0.7 - 40}
                />
                <Line
                  x1={SLIDE_WIDTH / 2}
                  y1={40}
                  x2={SLIDE_WIDTH / 2}
                  y2={SLIDE_WIDTH * 0.7 - 40}
                  strokeDasharray={15}
                  strokeDashoffset={15}
                />
                <AnimatedCircle
                  cx={SLIDE_WIDTH / 2}
                  cy={(SLIDE_WIDTH * 0.7) / 2}
                  r={50}
                  strokeDasharray={314}
                  strokeDashoffset={314}
                />
                <Circle
                  cx={SLIDE_WIDTH / 2}
                  cy={(SLIDE_WIDTH * 0.7) / 2}
                  r={8}
                  fill={Colors.white}
                />
                <Circle
                  cx={SLIDE_WIDTH * 0.18}
                  cy={(SLIDE_WIDTH * 0.7) / 2}
                  r={8}
                  fill={Colors.red}
                />
                <Circle
                  cx={SLIDE_WIDTH * 0.82}
                  cy={(SLIDE_WIDTH * 0.7) / 2}
                  r={8}
                  fill={Colors.red}
                />
              </AnimatedG>
              <AnimatedPath
                d={`M ${SLIDE_WIDTH * 0.1} ${(SLIDE_WIDTH * 0.7) / 2} Q ${SLIDE_WIDTH / 2} ${(SLIDE_WIDTH * 0.7) / 2 - 80} ${SLIDE_WIDTH * 0.9} ${(SLIDE_WIDTH * 0.7) / 2}`}
                stroke={Colors.red}
                strokeWidth={4}
                strokeDasharray={300}
                strokeDashoffset={300}
                animatedProps={pitchLinesAnimatedProps}
                fill="none"
                strokeLinecap="round"
              />
            </Svg>
            <View style={styles.textContainer}>
              <Text style={styles.slideTitle}>Train Like a Pro</Text>
              <Text style={styles.slideSubtitle}>
                Master professional drills designed by elite coaches. Every
                session builds technique, fitness, and game intelligence.
              </Text>
            </View>
          </View>
        </FadeIn>
      )
    }

    if (slideIndex === 1) {
      return (
        <FadeIn delay={reducedMotion ? 0 : 100}>
          <View style={styles.slideContainer}>
            <Svg
              width={SLIDE_WIDTH}
              height={SLIDE_WIDTH * 0.7}
              style={styles.svg}
            >
              <Rect
                x={0}
                y={0}
                width={SLIDE_WIDTH}
                height={SLIDE_WIDTH * 0.7}
                fill={Colors.black}
                rx={16}
              />
              <AnimatedG animatedProps={statCountersAnimatedProps}>
                <Rect
                  x={40}
                  y={60}
                  width={120}
                  height={120}
                  rx={16}
                  fill={Colors.gray[800]}
                />
                <SvgText
                  x={100}
                  y={135}
                  fill={Colors.white}
                  fontSize={42}
                  fontWeight="bold"
                  textAnchor="middle"
                  fontFamily="BarlowCondensed_700Bold"
                >
                  247
                </SvgText>
                <SvgText
                  x={100}
                  y={165}
                  fill={Colors.grey}
                  fontSize={14}
                  textAnchor="middle"
                  fontFamily="Inter_400Regular"
                >
                  SESSIONS
                </SvgText>

                <Rect
                  x={SLIDE_WIDTH - 160}
                  y={60}
                  width={120}
                  height={120}
                  rx={16}
                  fill={Colors.gray[800]}
                />
                <SvgText
                  x={SLIDE_WIDTH - 100}
                  y={135}
                  fill={Colors.red}
                  fontSize={42}
                  fontWeight="bold"
                  textAnchor="middle"
                  fontFamily="BarlowCondensed_700Bold"
                >
                  1,842
                </SvgText>
                <SvgText
                  x={SLIDE_WIDTH - 100}
                  y={165}
                  fill={Colors.grey}
                  fontSize={14}
                  textAnchor="middle"
                  fontFamily="Inter_400Regular"
                >
                  BALLS BOWLED
                </SvgText>

                <Rect
                  x={40}
                  y={SLIDE_WIDTH * 0.7 - 180}
                  width={120}
                  height={120}
                  rx={16}
                  fill={Colors.gray[800]}
                />
                <SvgText
                  x={100}
                  y={SLIDE_WIDTH * 0.7 - 105}
                  fill={Colors.green}
                  fontSize={42}
                  fontWeight="bold"
                  textAnchor="middle"
                  fontFamily="BarlowCondensed_700Bold"
                >
                  89%
                </SvgText>
                <SvgText
                  x={100}
                  y={SLIDE_WIDTH * 0.7 - 75}
                  fill={Colors.grey}
                  fontSize={14}
                  textAnchor="middle"
                  fontFamily="Inter_400Regular"
                >
                  ATTENDANCE
                </SvgText>

                <Rect
                  x={SLIDE_WIDTH - 160}
                  y={SLIDE_WIDTH * 0.7 - 180}
                  width={120}
                  height={120}
                  rx={16}
                  fill={Colors.gray[800]}
                />
                <SvgText
                  x={SLIDE_WIDTH - 100}
                  y={SLIDE_WIDTH * 0.7 - 105}
                  fill={Colors.amber}
                  fontSize={42}
                  fontWeight="bold"
                  textAnchor="middle"
                  fontFamily="BarlowCondensed_700Bold"
                >
                  12
                </SvgText>
                <SvgText
                  x={SLIDE_WIDTH - 100}
                  y={SLIDE_WIDTH * 0.7 - 75}
                  fill={Colors.grey}
                  fontSize={14}
                  textAnchor="middle"
                  fontFamily="Inter_400Regular"
                >
                  TOURNAMENTS
                </SvgText>
              </AnimatedG>
              <AnimatedCircle
                cx={SLIDE_WIDTH / 2}
                cy={(SLIDE_WIDTH * 0.7) / 2}
                r={80}
                stroke={Colors.red}
                strokeWidth={4}
                strokeDasharray={502}
                strokeDashoffset={502}
                animatedProps={statCountersAnimatedProps}
                fill="none"
              />
            </Svg>
            <View style={styles.textContainer}>
              <Text style={styles.slideTitle}>Track Every Ball</Text>
              <Text style={styles.slideSubtitle}>
                Real-time analytics on bowling speed, accuracy, and consistency.
                Your progress, visualized like never before.
              </Text>
            </View>
          </View>
        </FadeIn>
      )
    }

    return (
      <FadeIn delay={reducedMotion ? 0 : 100}>
        <View style={styles.slideContainer}>
          <Svg
            width={SLIDE_WIDTH}
            height={SLIDE_WIDTH * 0.7}
            style={styles.svg}
          >
            <Rect
              x={0}
              y={0}
              width={SLIDE_WIDTH}
              height={SLIDE_WIDTH * 0.7}
              fill={Colors.gray[100]}
              rx={16}
            />
            <AnimatedG animatedProps={avatarsAnimatedProps}>
              <Circle
                cx={SLIDE_WIDTH / 2}
                cy={(SLIDE_WIDTH * 0.7) / 2 - 20}
                r={50}
                fill={Colors.red}
                opacity={0.9}
              />
              <SvgText
                x={SLIDE_WIDTH / 2}
                y={(SLIDE_WIDTH * 0.7) / 2 - 5}
                fill={Colors.white}
                fontSize={28}
                fontWeight="bold"
                textAnchor="middle"
                fontFamily="BarlowCondensed_700Bold"
              >
                YOU
              </SvgText>

              {[1, 2, 3, 4, 5].map((i) => {
                const angle = (i * 60 - 30) * (Math.PI / 180)
                const radius = 100
                const cx = SLIDE_WIDTH / 2 + radius * Math.cos(angle)
                const cy =
                  (SLIDE_WIDTH * 0.7) / 2 + 20 + radius * Math.sin(angle)
                const colors = [
                  Colors.green,
                  Colors.amber,
                  Colors.red,
                  Colors.grey,
                  Colors.red,
                ]
                return (
                  <G key={i}>
                    <Circle
                      cx={cx}
                      cy={cy}
                      r={30}
                      fill={colors[i - 1]}
                      opacity={0.85}
                    />
                    <Circle cx={cx} cy={cy - 8} r={6} fill={Colors.white} />
                    <Circle
                      cx={cx + 10}
                      cy={cy - 8}
                      r={6}
                      fill={Colors.white}
                    />
                  </G>
                )
              })}
              <Path
                d={`M ${SLIDE_WIDTH / 2} ${(SLIDE_WIDTH * 0.7) / 2 + 30} Q ${SLIDE_WIDTH / 2 - 60} ${(SLIDE_WIDTH * 0.7) / 2 - 20} ${SLIDE_WIDTH / 2 - 100} ${(SLIDE_WIDTH * 0.7) / 2 + 60}`}
                stroke={Colors.gray[300]}
                strokeWidth={2}
                strokeDasharray={10}
                strokeDashoffset={10}
                fill="none"
              />
              <Path
                d={`M ${SLIDE_WIDTH / 2} ${(SLIDE_WIDTH * 0.7) / 2 + 30} Q ${SLIDE_WIDTH / 2 + 60} ${(SLIDE_WIDTH * 0.7) / 2 - 20} ${SLIDE_WIDTH / 2 + 100} ${(SLIDE_WIDTH * 0.7) / 2 + 60}`}
                stroke={Colors.gray[300]}
                strokeWidth={2}
                strokeDasharray={10}
                strokeDashoffset={10}
                fill="none"
              />
            </AnimatedG>
          </Svg>
          <View style={styles.textContainer}>
            <Text style={styles.slideTitle}>Join the Team</Text>
            <Text style={styles.slideSubtitle}>
              Connect with coaches, teammates, and the cricket community. Share
              achievements, track progress together, and celebrate every win.
            </Text>
          </View>
        </View>
      </FadeIn>
    )
  },
)

WelcomeSlide.displayName = 'WelcomeSlide'

const styles = StyleSheet.create({
  slideContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  svg: {
    marginBottom: 24,
  },
  textContainer: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  slideTitle: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 32,
    color: Colors.black,
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: 1,
  },
  slideSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    color: Colors.grey,
    textAlign: 'center',
    lineHeight: 24,
  },
})
