import React, { useEffect, useRef } from 'react'
import { View, Text, StyleSheet, Animated, Easing } from 'react-native'
import type { ViewStyle } from 'react-native'
import { CheckCircle, AlertCircle, Info } from 'lucide-react-native'
import { Colors, Spacing } from '../../theme'

type ToastType = 'success' | 'error' | 'info'

interface ToastProps {
  visible: boolean
  message: string
  type: ToastType
  onClose: () => void
  duration?: number
}

export const Toast = ({
  visible,
  message,
  type,
  onClose,
  duration = 3000,
}: ToastProps) => {
  const translateY = useRef(new Animated.Value(80)).current
  const opacity = useRef(new Animated.Value(0)).current

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: 0,
          duration: 300,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start()

      const timer = setTimeout(() => {
        hide()
      }, duration)

      return () => clearTimeout(timer)
    } else {
      hide()
    }
  }, [visible, duration])

  const hide = () => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: -80,
        duration: 250,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onClose()
    })
  }

  const iconColors: Record<ToastType, string> = {
    success: Colors.green,
    error: Colors.red,
    info: Colors.red,
  }

  const bgColors: Record<ToastType, string> = {
    success: Colors.green + '15',
    error: Colors.red + '15',
    info: Colors.red + '15',
  }

  const borderColors: Record<ToastType, string> = {
    success: Colors.green,
    error: Colors.red,
    info: Colors.red,
  }

  const Icons: Record<ToastType, React.ElementType> = {
    success: CheckCircle,
    error: AlertCircle,
    info: Info,
  }

  const Icon = Icons[type]

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ translateY }],
          opacity,
          backgroundColor: bgColors[type],
          borderColor: borderColors[type],
        } as unknown as ViewStyle,
      ]}
      pointerEvents={visible ? 'auto' : 'none'}
    >
      <View style={styles.content}>
        <Icon size={20} color={iconColors[type]} style={styles.icon} />
        <Text style={[styles.text, { color: iconColors[type] }]}>
          {message}
        </Text>
      </View>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    left: Spacing.md,
    right: Spacing.md,
    borderWidth: 1,
    borderRadius: 12,
    padding: Spacing.md,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    zIndex: 999,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  icon: {
    flexShrink: 0,
  },
  text: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    flex: 1,
  },
})
