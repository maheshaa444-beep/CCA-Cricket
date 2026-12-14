import React from 'react'
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native'
import type { ViewStyle } from 'react-native'
import { Colors, Spacing } from '../../theme'

interface ChipProps {
  label: string
  selected: boolean
  onPress: () => void
  icon?: React.ReactNode
  style?: ViewStyle
}

export const Chip = ({ label, selected, onPress, icon, style }: ChipProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.container, selected && styles.selected, style]}
      activeOpacity={0.8}
    >
      <View style={styles.content}>
        {icon && <View style={styles.icon}>{icon}</View>}
        <Text style={[styles.text, selected && styles.textSelected]}>
          {label}
        </Text>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderWidth: 2,
    borderColor: Colors.gray[300],
    borderRadius: 12,
    backgroundColor: Colors.white,
  },
  selected: {
    borderColor: Colors.red,
    backgroundColor: Colors.red + '15',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  icon: {
    justifyContent: 'center',
  },
  text: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.gray[700],
  },
  textSelected: {
    color: Colors.red,
  },
})
