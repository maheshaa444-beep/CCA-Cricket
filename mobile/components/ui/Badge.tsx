import React from 'react'
import { StyleSheet, View, Text } from 'react-native'
import {
  CheckCircle,
  AlertTriangle,
  Info,
  XCircle,
  AlertCircle,
  TrendingUp,
  Circle,
} from 'lucide-react-native'
import { Colors, Spacing } from '../../theme'

export type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'neutral'
export type BadgeSize = 'sm' | 'md' | 'lg'
export type BadgeShape = 'rounded' | 'pill'

export interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  size?: BadgeSize
  shape?: BadgeShape
  dot?: boolean
  icon?: React.ReactNode
  testID?: string
  style?: object
  containerStyle?: object
}

const PADDING: Record<BadgeSize, { x: number; y: number; h: number }> = {
  sm: { x: Spacing.sm, y: 2, h: 20 },
  md: { x: Spacing.md, y: Spacing.xs, h: 24 },
  lg: { x: Spacing.lg, y: Spacing.sm, h: 32 },
}

const FONT_SIZES: Record<BadgeSize, number> = {
  sm: 11,
  md: 13,
  lg: 15,
}

const ICON_SIZES: Record<BadgeSize, number> = {
  sm: 10,
  md: 12,
  lg: 14,
}

const VARIANT_COLORS: Record<
  BadgeVariant,
  { bg: string; text: string; dot: string; icon: string }
> = {
  success: {
    bg: 'rgba(11, 122, 62, 0.12)',
    text: Colors.green,
    dot: Colors.green,
    icon: Colors.green,
  },
  warning: {
    bg: 'rgba(242, 169, 0, 0.15)',
    text: Colors.amber,
    dot: Colors.amber,
    icon: Colors.amber,
  },
  error: {
    bg: 'rgba(200, 16, 46, 0.12)',
    text: Colors.red,
    dot: Colors.red,
    icon: Colors.red,
  },
  info: {
    bg: 'rgba(59, 130, 246, 0.12)',
    text: '#3B82F6',
    dot: '#3B82F6',
    icon: '#3B82F6',
  },
  neutral: {
    bg: Colors.gray[100],
    text: Colors.grey,
    dot: Colors.gray[500],
    icon: Colors.gray[500],
  },
}

export const Badge = ({
  children,
  variant = 'neutral',
  size = 'md',
  shape = 'pill',
  dot = false,
  icon,
  testID,
  style,
  containerStyle,
}: BadgeProps) => {
  const colors = VARIANT_COLORS[variant]
  const padding = PADDING[size]
  const fontSize = FONT_SIZES[size]
  const iconSize = ICON_SIZES[size]
  const borderRadius = shape === 'pill' ? 999 : 8
  const showIcon = icon !== undefined

  const iconElement = icon || null
  const iconColor = colors.icon

  return (
    <View
      style={[
        styles.badgeContainer,
        {
          paddingHorizontal: padding.x,
          paddingVertical: padding.y,
          borderRadius,
          backgroundColor: colors.bg,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: Spacing.xs,
        },
        containerStyle,
      ]}
      testID={testID}
    >
      {(dot || showIcon) && (
        <View style={styles.iconWrapper}>
          {dot && (
            <View style={[styles.dot, { backgroundColor: colors.dot }]} />
          )}
          {showIcon && iconElement && (
            <View
              style={[
                styles.iconContainer,
                { width: iconSize, height: iconSize },
              ]}
            >
              {React.isValidElement(icon)
                ? React.cloneElement(icon as React.ReactElement<{ color?: string }>, {
                    color: iconColor,
                  })
                : iconElement}
            </View>
          )}
        </View>
      )}
      <Text
        style={[
          styles.text,
          {
            fontSize,
            color: colors.text,
            fontFamily: 'BarlowCondensed_600SemiBold',
            letterSpacing: 0.2,
          },
          style,
        ]}
      >
        {children}
      </Text>
    </View>
  )
}

Badge.displayName = 'Badge'

export const StatusBadge = ({
  status,
  size = 'md',
  testID,
}: {
  status: 'active' | 'pending' | 'completed' | 'failed' | 'cancelled' | 'draft'
  size?: BadgeSize
  testID?: string
}) => {
  const variantMap: Record<string, BadgeVariant> = {
    active: 'success',
    completed: 'success',
    pending: 'warning',
    failed: 'error',
    cancelled: 'error',
    draft: 'neutral',
  }

  const labelMap: Record<string, string> = {
    active: 'Active',
    completed: 'Completed',
    pending: 'Pending',
    failed: 'Failed',
    cancelled: 'Cancelled',
    draft: 'Draft',
  }

  const iconMap: Record<string, React.ReactNode> = {
    active: <CheckCircle />,
    completed: <CheckCircle />,
    pending: <TrendingUp />,
    failed: <XCircle />,
    cancelled: <AlertCircle />,
    draft: <Info />,
  }

  return (
    <Badge
      variant={variantMap[status] || 'neutral'}
      size={size}
      icon={iconMap[status]}
      testID={testID}
    >
      {labelMap[status] || status}
    </Badge>
  )
}

StatusBadge.displayName = 'StatusBadge'

const styles = StyleSheet.create({
  badgeContainer: {},
  iconWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  iconContainer: {
    flexShrink: 0,
  },
  text: {
    fontFamily: 'BarlowCondensed_600SemiBold',
  },
})
