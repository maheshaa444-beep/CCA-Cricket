import React, { useEffect } from 'react'
import { StyleSheet, View } from 'react-native'
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useReducedMotion,
  withTiming,
  withDelay,
  Easing as ReanimatedEasing,
} from 'react-native-reanimated'
import { Colors, Spacing } from '../../theme'

export type SkeletonVariant =
  | 'text'
  | 'circular'
  | 'rectangular'
  | 'avatar'
  | 'card'
  | 'list'
  | 'button'
  | 'stat'

export interface SkeletonProps {
  variant?: SkeletonVariant
  width?: number | string
  height?: number
  lines?: number
  lineHeight?: number
  lineSpacing?: number
  borderRadius?: number
  animated?: boolean
  testID?: string
  style?: object
  containerStyle?: object
}

const SIZES: Record<
  string,
  { w: number | string; h: number; borderRadius: number }
> = {
  sm: { w: 24, h: 24, borderRadius: 12 },
  md: { w: 40, h: 40, borderRadius: 8 },
  lg: { w: 56, h: 56, borderRadius: 8 },
}

const SKELETON_STYLES: Record<SkeletonVariant, string> = {
  text: 'line',
  circular: 'circular',
  rectangular: 'rect',
  avatar: 'avatar',
  card: 'card',
  list: 'list',
  button: 'button',
  stat: 'stat',
}

const STROKE: Record<SkeletonVariant, number> = {
  text: 1,
  circular: 0,
  rectangular: 1,
  avatar: 0,
  card: 1,
  list: 1,
  button: 0,
  stat: 1,
}

export const Skeleton = ({
  variant = 'text',
  width = '100%',
  height,
  lines = 1,
  lineHeight = 16,
  lineSpacing = 8,
  borderRadius: borderRadiusProp = 8,
  animated = true,
  testID,
  style,
  containerStyle,
}: SkeletonProps) => {
  const reducedMotion = useReducedMotion()
  const translateX = useSharedValue(0)

  const duration = reducedMotion ? 0 : 1200

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }))

  const startShimmer = () => {
    if (!animated || reducedMotion) return

    translateX.value = withTiming(
      300,
      {
        duration,
        easing: ReanimatedEasing.linear,
      },
      () => {
        translateX.value = withDelay(100, withTiming(0, { duration: 0 }))
      },
    )
  }

  useEffect(() => {
    startShimmer()
  }, [animated, reducedMotion])

  const baseStyle = {
    backgroundColor: Colors.gray[200],
    borderRadius: borderRadiusProp,
    overflow: 'hidden' as const,
  }

  const renderLine = (lineIndex: number, totalLines: number) => (
    <Animated.View
      key={lineIndex}
      style={[
        styles.line,
        shimmerStyle,
        {
          width:
            lineIndex === totalLines - 1 && typeof width === 'number'
              ? width * 0.7
              : width,
          height: lineHeight,
          marginBottom: lineIndex < totalLines - 1 ? lineSpacing : 0,
          borderRadius: borderRadiusProp,
        },
        style,
      ]}
      testID={testID ? `${testID}-line-${lineIndex}` : undefined}
    />
  )

  const renderShape = () => {
    const w = typeof width === 'string' ? '100%' : width
    const h = height ?? lineHeight

    switch (variant) {
      case 'circular':
        return (
          <Animated.View
            style={[
              styles.shape,
              shimmerStyle,
              baseStyle,
              { width: w, height: h, borderRadius: 999 },
              style,
            ]}
            testID={testID}
          />
        )
      case 'rectangular':
        return (
          <Animated.View
            style={[
              styles.shape,
              shimmerStyle,
              baseStyle,
              { width: w, height: h, borderRadius: borderRadiusProp },
              style,
            ]}
            testID={testID}
          />
        )
      case 'avatar':
        return (
          <Animated.View
            style={[
              styles.shape,
              shimmerStyle,
              baseStyle,
              { width: w, height: h, borderRadius: 999 },
              style,
            ]}
            testID={testID}
          />
        )
      case 'card':
        return (
          <View style={[styles.cardSkeleton, containerStyle]}>
            <Animated.View
              style={[
                styles.shape,
                shimmerStyle,
                baseStyle,
                { width: '100%', height: 160, borderRadius: 12 },
              ]}
            />
            <View style={styles.cardContent}>
              <Animated.View
                style={[
                  styles.line,
                  shimmerStyle,
                  {
                    width: '60%',
                    height: 20,
                    borderRadius: 4,
                    marginBottom: Spacing.sm,
                  },
                ]}
              />
              <Animated.View
                style={[
                  styles.line,
                  shimmerStyle,
                  {
                    width: '40%',
                    height: 14,
                    borderRadius: 4,
                    marginBottom: Spacing.md,
                  },
                ]}
              />
              <Animated.View
                style={[
                  styles.line,
                  shimmerStyle,
                  {
                    width: '80%',
                    height: 14,
                    borderRadius: 4,
                    marginBottom: Spacing.xs,
                  },
                ]}
              />
              <Animated.View
                style={[
                  styles.line,
                  shimmerStyle,
                  { width: '50%', height: 14, borderRadius: 4 },
                ]}
              />
            </View>
          </View>
        )
      case 'list':
        return (
          <View style={[styles.listSkeleton, containerStyle]}>
            {Array.from({ length: lines }, (_, i) => (
              <View key={i} style={styles.listItem}>
                <Animated.View
                  style={[
                    styles.shape,
                    shimmerStyle,
                    baseStyle,
                    { width: 48, height: 48, borderRadius: 12 },
                  ]}
                />
                <View style={styles.listContent}>
                  <Animated.View
                    style={[
                      styles.line,
                      shimmerStyle,
                      {
                        width: '70%',
                        height: 16,
                        borderRadius: 4,
                        marginBottom: Spacing.xs,
                      },
                    ]}
                  />
                  <Animated.View
                    style={[
                      styles.line,
                      shimmerStyle,
                      { width: '50%', height: 12, borderRadius: 4 },
                    ]}
                  />
                </View>
                <Animated.View
                  style={[
                    styles.shape,
                    shimmerStyle,
                    baseStyle,
                    { width: 80, height: 32, borderRadius: 8 },
                  ]}
                />
              </View>
            ))}
          </View>
        )
      case 'button':
        return (
          <Animated.View
            style={[
              styles.shape,
              shimmerStyle,
              baseStyle,
              { width: w, height: h ?? 48, borderRadius: borderRadiusProp },
              style,
            ]}
            testID={testID}
          />
        )
      case 'stat':
        return (
          <View style={[styles.statSkeleton, containerStyle]}>
            <Animated.View
              style={[
                styles.shape,
                shimmerStyle,
                baseStyle,
                { width: SIZES.md.w, height: SIZES.md.h, borderRadius: 12 },
              ]}
            />
            <View style={styles.statContent}>
              <Animated.View
                style={[
                  styles.line,
                  shimmerStyle,
                  {
                    width: '60%',
                    height: 24,
                    borderRadius: 4,
                    marginBottom: Spacing.xs,
                  },
                ]}
              />
              <Animated.View
                style={[
                  styles.line,
                  shimmerStyle,
                  { width: '40%', height: 14, borderRadius: 4 },
                ]}
              />
            </View>
            <Animated.View
              style={[
                styles.shape,
                shimmerStyle,
                baseStyle,
                { width: 60, height: 24, borderRadius: 8 },
              ]}
            />
          </View>
        )
      default:
        return null
    }
  }

  const renderContent = () => {
    if (variant === 'text') {
      return Array.from({ length: lines }, (_, i) => renderLine(i, lines))
    }
    return renderShape()
  }

  return (
    <View style={[styles.container, containerStyle]} testID={testID}>
      {renderContent()}
    </View>
  )
}

Skeleton.displayName = 'Skeleton'

export const SkeletonScreen = ({
  layout = 'default',
}: {
  layout?: 'default' | 'profile' | 'feed' | 'dashboard' | 'settings'
}) => {
  return (
    <View style={styles.screenContainer}>
      {layout === 'profile' && (
        <>
          <Skeleton
            variant="rectangular"
            width="100%"
            height={200}
            borderRadius={0}
          />
          <View style={styles.screenContent}>
            <Skeleton variant="avatar" width={96} height={96} />
            <Skeleton variant="text" width="60%" lines={1} lineHeight={24} />
            <Skeleton variant="text" width="40%" lines={1} lineHeight={16} />
            <Skeleton variant="text" width="80%" lines={2} lineHeight={16} />
            <Skeleton variant="card" />
            <Skeleton variant="card" />
          </View>
        </>
      )}

      {layout === 'feed' &&
        Array.from({ length: 5 }, (_, i) => (
          <Skeleton key={i} variant="card" />
        ))}

      {layout === 'dashboard' && (
        <View>
          <Skeleton variant="text" width="50%" lines={1} lineHeight={24} />
          <View style={styles.dashboardGrid}>
            <Skeleton variant="stat" />
            <Skeleton variant="stat" />
            <Skeleton variant="stat" />
            <Skeleton variant="stat" />
          </View>
          <Skeleton variant="card" />
        </View>
      )}

      {layout === 'settings' &&
        Array.from({ length: 8 }, (_, i) => (
          <Skeleton key={i} variant="list" />
        ))}

      {layout === 'default' && (
        <>
          <Skeleton variant="text" width="40%" lines={1} lineHeight={28} />
          <Skeleton variant="text" width="70%" lines={2} lineHeight={16} />
          <Skeleton
            variant="rectangular"
            width="100%"
            height={200}
            borderRadius={12}
          />
          <Skeleton variant="button" width="100%" />
          <Skeleton variant="button" width="100%" />
        </>
      )}
    </View>
  )
}

SkeletonScreen.displayName = 'SkeletonScreen'

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    gap: Spacing.xs,
  },
  line: {
    overflow: 'hidden',
  },
  shape: {
    overflow: 'hidden',
  },
  cardSkeleton: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: Spacing.md,
    gap: Spacing.md,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: Colors.gray[200],
  },
  cardContent: {
    gap: Spacing.xs,
    paddingHorizontal: Spacing.xs,
  },
  listSkeleton: {
    gap: Spacing.md,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  listContent: {
    flex: 1,
    gap: Spacing.xs,
  },
  screenContainer: {
    flex: 1,
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  screenContent: {
    flex: 1,
    gap: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  dashboardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    justifyContent: 'space-between',
  },
  statSkeleton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.gray[200],
  },
  statContent: {
    flex: 1,
    gap: Spacing.xs,
  },
})
