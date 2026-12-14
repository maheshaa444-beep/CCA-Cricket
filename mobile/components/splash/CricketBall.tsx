import React from 'react'
import { Svg, Circle, Path } from 'react-native-svg'
import Animated, {
  useSharedValue,
  withTiming,
  useAnimatedProps,
} from 'react-native-reanimated'
import { StyleProp, ViewStyle } from 'react-native'

interface CricketBallProps {
  size?: number
  onAnimationComplete?: () => void
  style?: StyleProp<ViewStyle>
}

const AnimatedPath = Animated.createAnimatedComponent(Path)

export const CricketBall = React.forwardRef<
  React.ElementRef<typeof Svg>,
  CricketBallProps
>(({ size = 120, onAnimationComplete, style }, ref) => {
  const seamProgress = useSharedValue(0)

  const animatedSeamProps = useAnimatedProps(() => {
    return {
      strokeDashoffset: seamProgress.value,
    }
  })

  React.useEffect(() => {
    seamProgress.value = withTiming(1, { duration: 1000 }, (finished) => {
      if (finished && onAnimationComplete) {
        onAnimationComplete()
      }
    })
  }, [])

  const radius = size / 2
  const center = size / 2
  const seamRadius = radius * 0.85

  const seamPath = `
      M ${center - seamRadius} ${center}
      A ${seamRadius} ${seamRadius} 0 0 1 ${center + seamRadius} ${center}
      A ${seamRadius} ${seamRadius} 0 0 1 ${center - seamRadius} ${center}
      M ${center} ${center - seamRadius}
      A ${seamRadius * 0.3} ${seamRadius} 0 0 1 ${center} ${center + seamRadius}
      A ${seamRadius * 0.3} ${seamRadius} 0 0 1 ${center} ${center - seamRadius}
    `.trim()

  const pathLength = seamRadius * 4 * 2.5

  return (
    <Svg
      ref={ref}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={style}
    >
      <Circle cx={center} cy={center} r={radius} fill="#C8102E" />
      <AnimatedPath
        d={seamPath}
        stroke="#FFFFFF"
        strokeWidth={size * 0.05}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={pathLength}
        animatedProps={animatedSeamProps}
      />
    </Svg>
  )
})

CricketBall.displayName = 'CricketBall'
