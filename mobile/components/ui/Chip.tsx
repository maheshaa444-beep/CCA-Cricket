import React from 'react'
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native'
import { X } from 'lucide-react-native'
import { Colors, Spacing } from '../../theme'

export type ChipVariant = 'filter' | 'action' | 'dismissible'
export type ChipSize = 'sm' | 'md' | 'lg'

export interface BaseChipProps {
  label: string
  variant?: ChipVariant
  size?: ChipSize
  disabled?: boolean
  testID?: string
  style?: object
}

export interface FilterChipProps extends BaseChipProps {
  variant: 'filter'
  selected?: boolean
  onPress?: (selected: boolean) => void
  onLongPress?: () => void
}

export interface ActionChipProps extends BaseChipProps {
  variant: 'action'
  onPress?: () => void
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
}

export interface DismissibleChipProps extends BaseChipProps {
  variant: 'dismissible'
  onDismiss: () => void
  onPress?: () => void
  leadingIcon?: React.ReactNode
}

export type ChipProps = FilterChipProps | ActionChipProps | DismissibleChipProps

const SIZES: ChipSize[] = ['sm', 'md', 'lg']
const PADDING: Record<
  ChipSize,
  { x: number; y: number; h: number; gap: number }
> = {
  sm: { x: Spacing.sm, y: 4, h: 28, gap: 4 },
  md: { x: Spacing.md, y: Spacing.xs, h: 36, gap: Spacing.xs },
  lg: { x: Spacing.lg, y: Spacing.sm, h: 44, gap: Spacing.sm },
}

const TEXT_SIZES: Record<ChipSize, number> = {
  sm: 12,
  md: 14,
  lg: 16,
}

export const Chip = (props: ChipProps) => {
  const {
    variant = 'filter',
    size = 'md',
    disabled = false,
    testID,
    style,
    label,
  } = props

  switch (variant) {
    case 'filter':
      return (
        <FilterChip
          {...(props as FilterChipProps)}
          label={label}
          size={size}
          disabled={disabled}
          testID={testID}
          style={style}
        />
      )
    case 'action':
      return (
        <ActionChip
          {...(props as ActionChipProps)}
          label={label}
          size={size}
          disabled={disabled}
          testID={testID}
          style={style}
        />
      )
    case 'dismissible':
      return (
        <DismissibleChip
          {...(props as DismissibleChipProps)}
          label={label}
          size={size}
          disabled={disabled}
          testID={testID}
          style={style}
        />
      )
    default:
      return (
        <FilterChip
          {...(props as FilterChipProps)}
          label={label}
          size={size}
          disabled={disabled}
          testID={testID}
          style={style}
        />
      )
  }
}

Chip.displayName = 'Chip'

const FilterChip = ({
  label,
  selected = false,
  onPress,
  onLongPress,
  size = 'md',
  disabled = false,
  testID,
  style,
}: FilterChipProps) => {
  const padding = PADDING[size]
  const isDisabled = disabled

  return (
    <TouchableOpacity
      style={[
        styles.chipContainer,
        {
          paddingHorizontal: padding.x,
          paddingVertical: padding.y,
          minHeight: padding.h,
          gap: padding.gap,
          backgroundColor: selected
            ? Colors.red
            : disabled
              ? 'rgba(0,0,0,0.05)'
              : Colors.white,
          borderWidth: selected || disabled ? 0 : 1.5,
          borderColor: selected || disabled ? 'transparent' : Colors.gray[300],
        },
        style,
      ]}
      onPress={() => !isDisabled && onPress?.(!selected)}
      onLongPress={onLongPress}
      activeOpacity={isDisabled ? 1 : 0.8}
      disabled={isDisabled}
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled: isDisabled }}
    >
      <Text
        style={{
          fontFamily: 'BarlowCondensed_600SemiBold',
          fontSize: TEXT_SIZES[size],
          letterSpacing: 0.3,
          color: selected
            ? Colors.white
            : disabled
              ? Colors.gray[500]
              : Colors.grey,
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  )
}

FilterChip.displayName = 'FilterChip'

const ActionChip = ({
  label,
  onPress,
  icon,
  iconPosition = 'left',
  size = 'md',
  disabled = false,
  testID,
  style,
}: ActionChipProps) => {
  const padding = PADDING[size]

  return (
    <TouchableOpacity
      style={[
        styles.chipContainer,
        {
          paddingHorizontal: padding.x,
          paddingVertical: padding.y,
          minHeight: padding.h,
          gap: padding.gap,
          backgroundColor: Colors.gray[100],
          borderWidth: 0,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
      onPress={onPress}
      activeOpacity={disabled ? 1 : 0.8}
      disabled={disabled}
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
    >
      <View style={styles.chipContent}>
        {icon && iconPosition === 'left' && (
          <View style={styles.icon}>{icon}</View>
        )}
        <Text
          style={{
            fontFamily: 'BarlowCondensed_600SemiBold',
            fontSize: TEXT_SIZES[size],
            letterSpacing: 0.3,
            color: disabled ? Colors.gray[500] : Colors.black,
          }}
        >
          {label}
        </Text>
        {icon && iconPosition === 'right' && (
          <View style={styles.icon}>{icon}</View>
        )}
      </View>
    </TouchableOpacity>
  )
}

ActionChip.displayName = 'ActionChip'

const DismissibleChip = ({
  label,
  onDismiss,
  onPress,
  leadingIcon,
  size = 'md',
  disabled = false,
  testID,
  style,
}: DismissibleChipProps) => {
  const padding = PADDING[size]

  return (
    <View
      style={[
        styles.chipContainer,
        {
          paddingHorizontal: padding.x,
          paddingVertical: padding.y,
          minHeight: padding.h,
          gap: padding.gap,
          backgroundColor: Colors.gray[100],
          borderWidth: 0,
          paddingRight: Spacing.xs,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
      testID={testID}
    >
      <TouchableOpacity
        style={styles.chipContent}
        onPress={onPress}
        activeOpacity={disabled ? 1 : 0.8}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityState={{ disabled }}
      >
        {leadingIcon && <View style={styles.leadingIcon}>{leadingIcon}</View>}
        <Text
          style={{
            fontFamily: 'BarlowCondensed_600SemiBold',
            fontSize: TEXT_SIZES[size],
            letterSpacing: 0.3,
            color: disabled ? Colors.gray[500] : Colors.black,
          }}
        >
          {label}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.dismissButton}
        onPress={onDismiss}
        activeOpacity={0.7}
        accessibilityLabel={`Remove ${label}`}
        hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
      >
        <X size={14} color={Colors.gray[500]} strokeWidth={2.5} />
      </TouchableOpacity>
    </View>
  )
}

DismissibleChip.displayName = 'DismissibleChip'

const styles = StyleSheet.create({
  chipContainer: {
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    flex: 1,
    justifyContent: 'center',
  },
  icon: {
    flexShrink: 0,
  },
  leadingIcon: {
    flexShrink: 0,
  },
  dismissButton: {
    padding: Spacing.xs,
    borderRadius: 8,
    backgroundColor: 'transparent',
  },
})

export { FilterChip, ActionChip, DismissibleChip }
