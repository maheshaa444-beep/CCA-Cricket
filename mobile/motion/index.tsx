import React from 'react'
import { MotiView, MotiText } from 'moti'
import { useReducedMotion } from 'react-native-reanimated'

// MotiTransitionProp has a complex type signature with index signatures
// Use explicit typing to avoid type mismatches
type TimingTransition = { type: 'timing'; duration: number; delay?: number }
type SpringTransition = { type: 'spring'; damping: number; stiffness?: number; mass?: number; delay?: number }
type MotiTransition = TimingTransition | SpringTransition

export const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const reducedMotion = useReducedMotion()

  const transition: MotiTransition = reducedMotion
    ? { type: 'timing', duration: 150 }
    : { type: 'timing', duration: 300, delay }

  return (
    <MotiView
      from={{ opacity: 0, translateY: reducedMotion ? 0 : 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={transition as any}
    >
      {children}
    </MotiView>
  )
}

export const AnimatedTitle = ({ text }: { text: string }) => {
  const reducedMotion = useReducedMotion()

  const transition: MotiTransition = reducedMotion
    ? { type: 'timing', duration: 150 }
    : { type: 'spring', damping: 10 }

  return (
    <MotiText
      from={{ opacity: 0, scale: reducedMotion ? 1 : 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={transition as any}
      style={{
        fontSize: 48,
        fontFamily: 'BarlowCondensed_700Bold',
        color: '#FFFFFF',
        textAlign: 'center',
        letterSpacing: 2,
      }}
    >
      {text}
    </MotiText>
  )
}