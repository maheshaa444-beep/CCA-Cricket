import React, {
  useRef,
  useImperativeHandle,
  forwardRef,
  useState,
  useCallback,
} from 'react'
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Modal,
  Platform,
  Dimensions,
} from 'react-native'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
  useReducedMotion,
  Easing,
} from 'react-native-reanimated'
import { Colors, Spacing } from '../../theme'

export interface BottomSheetRef {
  open: () => void
  close: () => void
  toggle: () => void
  snapTo: (index: number) => void
}

export interface BottomSheetProps {
  children: React.ReactNode
  snapPoints?: (number | string)[]
  initialSnap?: number
  enableHandle?: boolean
  handleIndicator?: boolean
  closeOnOverlayPress?: boolean
  closeOnDragDown?: boolean
  keyboardBehavior?: 'extend' | 'resize' | 'ignore'
  onClose?: () => void
  onOpen?: () => void
  onChange?: (index: number) => void
  backgroundColor?: string
  testID?: string
  style?: object
  contentStyle?: object
}

const SCREEN_HEIGHT = Dimensions.get('window').height

const BottomSheet = forwardRef<BottomSheetRef, BottomSheetProps>(
  (
    {
      children,
      snapPoints = ['25%', '50%', '90%'],
      initialSnap = 1,
      enableHandle = true,
      handleIndicator = true,
      closeOnOverlayPress = true,
      closeOnDragDown = true,
      keyboardBehavior = 'extend',
      onClose,
      onOpen,
      onChange,
      backgroundColor = Colors.white,
      testID,
      style,
      contentStyle,
    },
    ref,
  ) => {
    const reducedMotion = useReducedMotion()
    const [visible, setVisible] = useState(false)
    const isOpen = useSharedValue(false)
    const translateY = useSharedValue(SCREEN_HEIGHT)
    const currentSnap = useSharedValue(initialSnap)
    const containerHeight = useSharedValue(SCREEN_HEIGHT)

    const duration = reducedMotion ? 150 : 300
    const easing = Easing.out(Easing.cubic)

    const calculateSnap = useCallback(
      (height: number) => {
        return snapPoints.map((p) => {
          if (typeof p === 'string' && p.endsWith('%')) {
            return (parseFloat(p) / 100) * height
          }
          return p as number
        })
      },
      [snapPoints],
    )

    const snapValuesRef = useRef<number[]>([])
    snapValuesRef.current = calculateSnap(containerHeight.value)

    const snapToPoint = useCallback(
      (index: number) => {
        const snaps = snapValuesRef.current
        const clamped = Math.max(0, Math.min(index, snaps.length - 1))
        const targetY = containerHeight.value - snaps[clamped]
        currentSnap.value = clamped
        translateY.value = withTiming(
          targetY,
          { duration, easing },
          (finished) => {
            if (finished && onChange) {
              runOnJS(() => onChange(clamped))()
            }
          },
        )
      },
      [duration, easing, onChange],
    )

    const open = useCallback(() => {
      setVisible(true)
      isOpen.value = true
      const snaps = snapValuesRef.current
      const targetY = containerHeight.value - snaps[initialSnap]
      translateY.value = withTiming(
        targetY,
        { duration, easing },
        (finished) => {
          if (finished) {
            runOnJS(() => {
              onOpen?.()
              onChange?.(initialSnap)
            })()
          }
        },
      )
    }, [duration, easing, initialSnap, onChange, onOpen])

    const close = useCallback(() => {
      translateY.value = withTiming(
        containerHeight.value,
        { duration, easing },
        (finished) => {
          if (finished) {
            isOpen.value = false
            runOnJS(() => {
              setVisible(false)
              onClose?.()
              onChange?.(-1)
            })()
          }
        },
      )
    }, [duration, easing, onChange, onClose])

    const toggle = useCallback(() => {
      if (isOpen.value) close()
      else open()
    }, [close, open])

    const snapTo = useCallback(
      (index: number) => {
        snapToPoint(index)
      },
      [snapToPoint],
    )

    useImperativeHandle(ref, () => ({
      open,
      close,
      toggle,
      snapTo,
    }))

    const animatedSheetStyle = useAnimatedStyle(() => ({
      transform: [{ translateY: translateY.value }],
    }))

    const animatedOverlayStyle = useAnimatedStyle(() => ({
      opacity: withTiming(isOpen.value ? 0.5 : 0, { duration }),
    }))

    const panGesture = Gesture.Pan()
      .onUpdate((event) => {
        const minY =
          containerHeight.value -
          snapValuesRef.current[snapValuesRef.current.length - 1]
        const maxY = containerHeight.value
        const baseY =
          containerHeight.value - snapValuesRef.current[currentSnap.value]
        const newY = Math.max(minY, Math.min(maxY, baseY + event.translationY))
        translateY.value = newY
      })
      .onEnd((event) => {
        const velocity = event.velocityY
        const currentY = translateY.value

        if (closeOnDragDown && velocity > 800) {
          runOnJS(close)()
          return
        }

        let closestIndex = 0
        let minDistance = Infinity
        snapValuesRef.current.forEach((snap, idx) => {
          const snapY = containerHeight.value - snap
          const dist = Math.abs(currentY - snapY)
          if (dist < minDistance) {
            minDistance = dist
            closestIndex = idx
          }
        })

        if (velocity < -500) {
          closestIndex = Math.min(
            closestIndex + 1,
            snapValuesRef.current.length - 1,
          )
        } else if (velocity > 500) {
          closestIndex = Math.max(closestIndex - 1, 0)
        }

        snapToPoint(closestIndex)
      })

    const handleLayout = (e: {
      nativeEvent: { layout: { height: number } }
    }) => {
      const h = e.nativeEvent.layout.height
      containerHeight.value = h
      snapValuesRef.current = calculateSnap(h)
      if (!visible) {
        translateY.value = h
      }
    }

    if (!visible) {
      return <View style={{ display: 'none' }} />
    }

    return (
      <Modal
        visible={visible}
        transparent
        animationType="none"
        statusBarTranslucent
        testID={testID}
      >
        <View style={styles.root}>
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            onPress={closeOnOverlayPress ? close : undefined}
            activeOpacity={1}
          >
            <Animated.View style={[styles.overlay, animatedOverlayStyle]} />
          </TouchableOpacity>

          <Animated.View
            style={[styles.sheetContainer, animatedSheetStyle]}
            onLayout={handleLayout}
          >
            <GestureDetector gesture={panGesture}>
              <View style={[styles.sheet, { backgroundColor }, style]}>
                {enableHandle && (
                  <View style={styles.handleContainer}>
                    {handleIndicator && (
                      <View
                        style={[
                          styles.handle,
                          isOpen.value && styles.handleOpen,
                        ]}
                      />
                    )}
                  </View>
                )}
                <View style={[styles.content, contentStyle]}>{children}</View>
              </View>
            </GestureDetector>
          </Animated.View>
        </View>
      </Modal>
    )
  },
)

BottomSheet.displayName = 'BottomSheet'

export { BottomSheet }

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: Colors.black,
  },
  sheetContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    paddingBottom: Platform.OS === 'ios' ? 20 : 16,
  },
  handleContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
  },
  handle: {
    width: 40,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: Colors.gray[400],
  },
  handleOpen: {
    backgroundColor: Colors.red,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
})
