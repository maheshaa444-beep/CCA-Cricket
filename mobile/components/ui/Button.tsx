import React from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  View,
} from 'react-native'
import { Colors, Spacing } from '../../theme'

export type ButtonVariant = 'primary' | 'secondary' | 'text'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps {
  title: string
  onPress?: () => void
  variant?: ButtonVariant
  size?: ButtonSize
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  testID?: string
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  primary: {
    backgroundColor: Colors.red,
    borderWidth: 0,
  },
  secondary: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.red,
  },
  text: {
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  sizeSm: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    minHeight: 36,
  },
  sizeMd: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    minHeight: 48,
  },
  sizeLg: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    minHeight: 56,
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.5,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconLeft: {
    marginRight: Spacing.xs,
  },
  iconRight: {
    marginLeft: Spacing.xs,
  },
  textLabel: {
    fontFamily: 'BarlowCondensed_600SemiBold',
    letterSpacing: 0.5,
  },
  textSizeSm: { fontSize: 14 },
  textSizeMd: { fontSize: 16 },
  textSizeLg: { fontSize: 18 },
  textPrimary: { color: Colors.white },
  textSecondary: { color: Colors.red },
  textText: { color: Colors.red },
  spinner: {
    marginHorizontal: Spacing.xs,
  },
})

const variantStyles: Record<ButtonVariant, object> = {
  primary: styles.primary,
  secondary: styles.secondary,
  text: styles.text,
}

const sizeStyles: Record<ButtonSize, object> = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
}

const textSizeStyles: Record<ButtonSize, object> = {
  sm: styles.textSizeSm,
  md: styles.textSizeMd,
  lg: styles.textSizeLg,
}

export const Button = React.forwardRef<
  React.ElementRef<typeof TouchableOpacity>,
  ButtonProps
>(
  (
    {
      title,
      onPress,
      variant = 'primary',
      size = 'md',
      disabled = false,
      loading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      testID,
    },
    ref,
  ) => {
    const isDisabled = disabled || loading

    return (
      <TouchableOpacity
        ref={ref}
        style={[
          styles.container,
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && styles.fullWidth,
          isDisabled && styles.disabled,
        ]}
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={isDisabled ? 1 : 0.8}
        testID={testID}
        accessibilityRole="button"
        accessibilityState={{ disabled: isDisabled, busy: loading }}
      >
        {loading ? (
          <ActivityIndicator
            size="small"
            color={variant === 'primary' ? Colors.white : Colors.red}
            style={styles.spinner}
          />
        ) : (
          <View style={styles.content}>
            {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
            <Text
              style={[
                styles.textLabel,
                textSizeStyles[size],
                variant === 'primary' && styles.textPrimary,
                variant === 'secondary' && styles.textSecondary,
                variant === 'text' && styles.textText,
              ]}
            >
              {title}
            </Text>
            {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
          </View>
        )}
      </TouchableOpacity>
    )
  },
)

Button.displayName = 'Button'
