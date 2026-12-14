import React, {
  useRef,
  useEffect,
  useImperativeHandle,
  forwardRef,
  useState,
} from 'react'
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Animated,
  Easing,
  Platform,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
  useReducedMotion,
} from 'react-native-reanimated'
import {
  X,
  CheckCircle,
  AlertTriangle,
  AlertCircle,
  Info,
} from 'lucide-react-native'
import { Colors, Spacing, Typography } from '../../theme'

export type ToastType = 'success' | 'warning' | 'error' | 'info' | 'default'
export type ToastPosition = 'top' | 'bottom' | 'center'

export interface ToastProps {
  message: string
  type?: ToastType
  position?: ToastPosition
  duration?: number
  action?: { label: string; onPress: () => void }
  onDismiss?: () => void
  testID?: string
  style?: object
}

export interface ToastRef {
  show: (toast: Omit<ToastProps, 'testID' | 'style'> & { id: string }) => void
  hide: (id: string) => void
  hideAll: () => void
}

interface ToastItem extends ToastProps {
  id: string
  visible: boolean
}

const iconMap: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle size={20} color={Colors.green} />,
  warning: <AlertTriangle size={20} color={Colors.amber} />,
  error: <AlertCircle size={20} color={Colors.red} />,
  info: <Info size={20} color={Colors.red} />,
  default: <Info size={20} color={Colors.grey} />,
}

const bgColorMap: Record<ToastType, string> = {
  success: 'rgba(11, 122, 62, 0.12)',
  warning: 'rgba(242, 169, 0, 0.15)',
  error: 'rgba(200, 16, 46, 0.12)',
  info: 'rgba(59, 130, 246, 0.12)',
  default: Colors.gray[100],
}

const borderColorMap: Record<ToastType, string> = {
  success: Colors.green,
  warning: Colors.amber,
  error: Colors.red,
  info: '#3B82F6',
  default: Colors.gray[300],
}

export const Toast = forwardRef<ToastRef, ToastProps>((_, ref) => {
  const reducedMotion = useReducedMotion()
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const duration = reducedMotion ? 150 : 300

  const show = (
    toast: Omit<ToastProps, 'testID' | 'style'> & { id: string },
  ) => {
    setToasts((prev) => [...prev, { ...toast, visible: true }])
    if (toast.duration !== 0) {
      setTimeout(() => hide(toast.id), toast.duration ?? 4000)
    }
  }

  const hide = (id: string) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, visible: false } : t)),
    )
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, duration)
  }

  const hideAll = () => {
    setToasts((prev) => prev.map((t) => ({ ...t, visible: false })))
    setTimeout(() => setToasts([]), duration)
  }

  useImperativeHandle(ref, () => ({ show, hide, hideAll }))

  return (
    <SafeAreaView style={styles.container} pointerEvents="none">
      {toasts.map((toast) => (
        <ToastItemComponent
          key={toast.id}
          toast={toast}
          onDismiss={() => hide(toast.id)}
          duration={duration}
        />
      ))}
    </SafeAreaView>
  )
})

Toast.displayName = 'Toast'

const ToastItemComponent = ({
  toast,
  onDismiss,
  duration,
}: {
  toast: ToastItem
  onDismiss: () => void
  duration: number
}) => {
  const translateY = useSharedValue(toast.position === 'top' ? -100 : 100)
  const opacity = useSharedValue(0)
  const scale = useSharedValue(0.9)

  useEffect(() => {
    if (toast.visible) {
      translateY.value = withTiming(0, {
        duration,
        easing: Easing.out(Easing.cubic),
      })
      opacity.value = withTiming(1, { duration })
      scale.value = withTiming(1, {
        duration,
        easing: Easing.out(Easing.cubic),
      })
    } else {
      translateY.value = withTiming(
        toast.position === 'top' ? -100 : 100,
        { duration, easing: Easing.in(Easing.cubic) },
        () => {
          runOnJS(onDismiss)()
        },
      )
      opacity.value = withTiming(0, { duration })
      scale.value = withTiming(0.9, { duration })
    }
  }, [toast.visible])

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { scale: scale.value },
    ],
    opacity: opacity.value,
  }))

  const {
    message,
    type = 'default',
    position = 'bottom',
    action,
    testID,
    style,
  } = toast
  const bgColor = bgColorMap[type]
  const borderColor = borderColorMap[type]
  const icon = iconMap[type]

  const containerStyle = {
    ...styles.toastBase,
    backgroundColor: bgColor,
    borderLeftColor: borderColor,
    ...(position === 'top' && styles.toastTop),
    ...(position === 'bottom' && styles.toastBottom),
    ...(position === 'center' && styles.toastCenter),
  }

  return (
    <Animated.View
      style={[containerStyle, animatedStyle, style]}
      testID={testID}
      pointerEvents="auto"
    >
      <View style={styles.toastContent}>
        <View style={styles.iconWrapper}>{icon}</View>
        <Text
          style={[Typography.body, styles.message, { color: Colors.black }]}
        >
          {message}
        </Text>
        {action && (
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => {
              action.onPress()
              onDismiss()
            }}
            activeOpacity={0.7}
          >
            <Text style={styles.actionText}>{action.label}</Text>
          </TouchableOpacity>
        )}
      </View>
      <TouchableOpacity
        style={styles.dismissButton}
        onPress={onDismiss}
        activeOpacity={0.7}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        accessibilityLabel="Dismiss toast"
      >
        <X size={18} color={Colors.gray[500]} />
      </TouchableOpacity>
    </Animated.View>
  )
}

ToastItemComponent.displayName = 'ToastItem'

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
    zIndex: 9999,
    paddingHorizontal: Spacing.md,
  },
  toastBase: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    borderLeftWidth: 4,
    padding: Spacing.md,
    gap: Spacing.sm,
    minHeight: 56,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  toastTop: {
    marginTop: Spacing.lg + (Platform.OS === 'ios' ? 44 : 0),
  },
  toastBottom: {
    marginBottom: Spacing.lg + (Platform.OS === 'ios' ? 34 : 0),
  },
  toastCenter: {
    position: 'absolute',
    top: '50%',
    left: Spacing.md,
    right: Spacing.md,
    transform: [{ translateY: -50 }],
  },
  toastContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: Spacing.sm,
  },
  iconWrapper: {
    flexShrink: 0,
  },
  message: {
    flex: 1,
    lineHeight: 22,
  },
  actionButton: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.gray[300],
  },
  actionText: {
    fontFamily: 'BarlowCondensed_600SemiBold',
    fontSize: 13,
    color: Colors.red,
  },
  dismissButton: {
    padding: Spacing.xs,
    flexShrink: 0,
  },
})

let toastRef: React.MutableRefObject<ToastRef | null> | null = null

export const setToastRef = (ref: React.MutableRefObject<ToastRef | null>) => {
  toastRef = ref
}

export const showToast = (
  toast: Omit<ToastProps, 'testID' | 'style'> & { id: string },
) => {
  toastRef?.current?.show(toast)
}

export const hideToast = (id: string) => {
  toastRef?.current?.hide(id)
}

export const hideAllToasts = () => {
  toastRef?.current?.hideAll()
}
