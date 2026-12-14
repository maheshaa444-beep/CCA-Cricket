import React from 'react'
import {
  StyleSheet,
  View,
  Text,
  Image,
  Platform,
  TouchableOpacity,
} from 'react-native'
import { Camera, User } from 'lucide-react-native'
import { Colors, Spacing, Typography } from '../../theme'

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'
export type AvatarShape = 'circle' | 'square'

export interface AvatarProps {
  source?: { uri: string } | any
  name?: string
  size?: AvatarSize
  shape?: AvatarShape
  status?: 'online' | 'offline' | 'busy' | 'away'
  statusPosition?: 'bottom-right' | 'top-right' | 'bottom-left' | 'top-left'
  bordered?: boolean
  borderColor?: string
  borderWidth?: number
  onPress?: () => void
  onLongPress?: () => void
  testID?: string
  style?: object
  containerStyle?: object
}

const sizeMap: Record<AvatarSize, number> = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 56,
  xl: 72,
  xxl: 96,
}

const fontSizeMap: Record<AvatarSize, number> = {
  xs: 10,
  sm: 12,
  md: 16,
  lg: 22,
  xl: 28,
  xxl: 36,
}

const statusSizeMap: Record<AvatarSize, number> = {
  xs: 8,
  sm: 10,
  md: 12,
  lg: 14,
  xl: 16,
  xxl: 20,
}

const statusColorMap: Record<string, string> = {
  online: Colors.green,
  offline: Colors.gray[400],
  busy: Colors.red,
  away: Colors.amber,
}

export const Avatar = ({
  source,
  name,
  size = 'md',
  shape = 'circle',
  status,
  statusPosition = 'bottom-right',
  bordered = false,
  borderColor = Colors.white,
  borderWidth = 2,
  onPress,
  onLongPress,
  testID,
  style,
  containerStyle,
}: AvatarProps) => {
  const dimension = sizeMap[size]
  const fontSize = fontSizeMap[size]
  const statusSize = statusSizeMap[size]
  const borderRadius = shape === 'circle' ? dimension / 2 : 8

  const getInitials = (fullName: string): string => {
    const parts = fullName.trim().split(/\s+/)
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  }

  const getColorFromName = (fullName: string): string => {
    const colors = [
      Colors.red,
      Colors.green,
      Colors.amber,
      '#3B82F6',
      '#8B5CF6',
      '#EC4899',
      '#06B6D4',
      '#84CC16',
    ]
    let hash = 0
    for (let i = 0; i < fullName.length; i++) {
      hash = fullName.charCodeAt(i) + ((hash << 5) - hash)
    }
    return colors[Math.abs(hash) % colors.length]
  }

  const backgroundColor = name ? getColorFromName(name) : Colors.gray[300]
  const initials = name ? getInitials(name) : '?'

  const statusPositions: Record<string, object> = {
    'bottom-right': { bottom: -2, right: -2 },
    'top-right': { top: -2, right: -2 },
    'bottom-left': { bottom: -2, left: -2 },
    'top-left': { top: -2, left: -2 },
  }

  const renderContent = () => {
    if (source) {
      return (
        <Image
          source={source}
          style={[
            styles.image,
            { width: dimension, height: dimension, borderRadius },
          ]}
          resizeMode="cover"
        />
      )
    }

    return (
      <View
        style={[
          styles.fallback,
          {
            width: dimension,
            height: dimension,
            borderRadius,
            backgroundColor,
          },
        ]}
      >
        <Text style={[styles.initials, { fontSize }]}>{initials}</Text>
      </View>
    )
  }

  return (
    <View
      style={[
        styles.container,
        { width: dimension, height: dimension },
        containerStyle,
      ]}
      onTouchStart={onPress ? undefined : undefined}
    >
      <TouchableOpacity
        style={[
          styles.avatarWrapper,
          { width: dimension, height: dimension, borderRadius },
          bordered && { borderWidth, borderColor },
          style,
        ]}
        onPress={onPress}
        onLongPress={onLongPress}
        activeOpacity={0.85}
        testID={testID}
        accessibilityRole={onPress ? 'button' : 'image'}
        accessibilityLabel={name || 'Avatar'}
      >
        {renderContent()}
      </TouchableOpacity>

      {status && (
        <View
          style={[
            styles.statusDot,
            {
              width: statusSize,
              height: statusSize,
              borderRadius: statusSize / 2,
              backgroundColor: statusColorMap[status],
              borderWidth: 2,
              borderColor: Colors.white,
              ...statusPositions[statusPosition],
            },
          ]}
        />
      )}
    </View>
  )
}

Avatar.displayName = 'Avatar'

export const AvatarGroup = ({
  avatars,
  max = 5,
  size = 'md',
  spacing = -8,
  onPress,
  testID,
}: {
  avatars: { source?: any; name?: string; id: string }[]
  max?: number
  size?: AvatarSize
  spacing?: number
  onPress?: (id: string) => void
  testID?: string
}) => {
  const dimension = sizeMap[size]
  const visibleAvatars = avatars.slice(0, max)
  const remaining = avatars.length - max

  return (
    <View style={[styles.group, { gap: spacing }]} testID={testID}>
      {visibleAvatars.map((avatar, index) => (
        <Avatar
          key={avatar.id}
          source={avatar.source}
          name={avatar.name}
          size={size}
          bordered={true}
          borderColor={Colors.white}
          onPress={() => onPress?.(avatar.id)}
          style={{ zIndex: max - index }}
        />
      ))}
      {remaining > 0 && (
        <View
          style={[
            styles.groupMore,
            {
              width: dimension,
              height: dimension,
              borderRadius: shape === 'circle' ? dimension / 2 : 8,
            },
          ]}
        >
          <Text style={[styles.groupMoreText, { fontSize: fontSizeMap[size] }]}>
            +{remaining}
          </Text>
        </View>
      )}
    </View>
  )
}

AvatarGroup.displayName = 'AvatarGroup'

const shape = 'circle'

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarWrapper: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {},
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontFamily: 'BarlowCondensed_700Bold',
    color: Colors.white,
    letterSpacing: 0.5,
    includeFontPadding: false,
  },
  statusDot: {
    position: 'absolute',
  },
  group: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  groupMore: {
    backgroundColor: Colors.gray[200],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.white,
  },
  groupMoreText: {
    fontFamily: 'BarlowCondensed_600SemiBold',
    color: Colors.grey,
  },
})
