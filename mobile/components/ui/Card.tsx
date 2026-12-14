import React from 'react'
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Colors, Spacing, Typography } from '../../theme'

export type CardVariant = 'default' | 'hero' | 'stat' | 'list'

// Base card wrapper
export interface CardProps {
  style?: any
  children?: React.ReactNode
  onPress?: () => void
  variant?: CardVariant
}

export const Card = React.forwardRef<
  React.ElementRef<typeof TouchableOpacity>,
  CardProps
>(({ style, children, onPress }, ref) => (
  <TouchableOpacity
    ref={ref}
    style={[styles.card, style]}
    onPress={onPress}
    activeOpacity={onPress ? 0.8 : 1}
  >
    {children}
  </TouchableOpacity>
))

Card.displayName = 'Card'

export interface DefaultCardProps extends CardProps {
  variant?: 'default'
}

// Hero Card with gradient background
export interface HeroCardProps {
  title: string
  subtitle?: string
  description?: string
  actionLabel?: string
  onActionPress?: () => void
  onPress?: () => void
  style?: any
}

export const HeroCard: React.FC<HeroCardProps> = ({
  title,
  subtitle,
  description,
  actionLabel,
  onActionPress,
  onPress,
  style,
}) => (
  <TouchableOpacity
    style={[styles.heroCard, style]}
    onPress={onPress}
    activeOpacity={0.95}
  >
    <LinearGradient
      colors={[Colors.black, Colors.red]}
      style={styles.heroGradient}
    >
      <View style={styles.heroContent}>
        {subtitle && <Text style={styles.heroSubtitle}>{subtitle}</Text>}
        <Text style={styles.heroTitle}>{title}</Text>
        {description && (
          <Text style={styles.heroDescription}>{description}</Text>
        )}
        {actionLabel && onActionPress && (
          <TouchableOpacity
            style={styles.heroAction}
            onPress={onActionPress}
            activeOpacity={0.8}
          >
            <Text style={styles.heroActionText}>{actionLabel}</Text>
          </TouchableOpacity>
        )}
      </View>
    </LinearGradient>
  </TouchableOpacity>
)

HeroCard.displayName = 'HeroCard'

// Stat Card
export interface StatCardProps {
  label: string
  value: string | number
  icon?: React.ReactNode
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  iconBgColor?: string
  style?: any
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon,
  trend = 'neutral',
  trendValue,
  iconBgColor = Colors.red,
  style,
}) => (
  <View style={[styles.statCard, style]}>
    {icon && (
      <View style={[styles.statIcon, { backgroundColor: iconBgColor }]}>
        {icon}
      </View>
    )}
    <View style={styles.statContent}>
      <Text style={[Typography.h2, styles.statValue]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
    {trendValue && (
      <View
        style={[
          styles.trend,
          trend === 'up' && styles.trendUp,
          trend === 'down' && styles.trendDown,
        ]}
      >
        {trend === 'up' && <Text style={styles.trendText}>▲ {trendValue}</Text>}
        {trend === 'down' && <Text style={styles.trendText}>▼ {trendValue}</Text>}
        {trend === 'neutral' && <Text style={styles.trendText}>{trendValue}</Text>}
      </View>
    )}
  </View>
)

StatCard.displayName = 'StatCard'

// List Card Item - for building lists
export interface ListCardItemProps {
  id: string
  title: string
  subtitle?: string
  description?: string
  rightText?: string
  rightIcon?: React.ReactNode
  onPress?: () => void
}

export interface ListCardProps {
  title: string
  items: ListCardItemProps[]
  emptyMessage?: string
  style?: any
}

export const ListCard: React.FC<ListCardProps> = ({
  title,
  items,
  emptyMessage = 'No items',
  style,
}) => {
  if (items.length === 0) {
    return (
      <View style={[styles.listCard, style]}>
        <Text style={[Typography.h2, { marginBottom: Spacing.md }]}>
          {title}
        </Text>
        <Text
          style={[
            Typography.body,
            {
              color: Colors.grey,
              textAlign: 'center',
              paddingVertical: Spacing.lg,
            },
          ]}
        >
          {emptyMessage}
        </Text>
      </View>
    )
  }

  return (
    <View style={[styles.listCard, style]}>
      {title && (
        <Text style={[Typography.h2, { marginBottom: Spacing.md }]}>{title}</Text>
      )}
      {items.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.listItem}
          onPress={item.onPress}
          activeOpacity={0.8}
        >
          <View style={styles.listItemContent}>
            <View style={styles.listItemMiddle}>
              <Text style={styles.listItemTitle}>{item.title}</Text>
              {item.subtitle && (
                <Text style={styles.listItemSubtitle}>{item.subtitle}</Text>
              )}
              {item.description && (
                <Text style={styles.listItemDescription}>
                  {item.description}
                </Text>
              )}
            </View>
            <View style={styles.listItemRight}>
              {item.rightText && (
                <Text style={styles.listItemRightText}>{item.rightText}</Text>
              )}
              {item.rightIcon}
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  )
}

ListCard.displayName = 'ListCard'

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: Spacing.md,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: Colors.gray[200],
  },
  heroCard: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  heroGradient: {
    padding: Spacing.lg,
  },
  heroContent: {
    gap: Spacing.sm,
  },
  heroSubtitle: {
    fontFamily: 'BarlowCondensed_600SemiBold',
    fontSize: 12,
    color: Colors.white,
    letterSpacing: 1,
    opacity: 0.8,
  },
  heroTitle: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 28,
    color: Colors.white,
    lineHeight: 34,
  },
  heroDescription: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: Colors.white,
    opacity: 0.9,
  },
  heroAction: {
    marginTop: Spacing.sm,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 8,
  },
  heroActionText: {
    fontFamily: 'BarlowCondensed_600SemiBold',
    fontSize: 14,
    color: Colors.white,
  },
  statCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.gray[200],
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
    flex: 1,
    height: 110,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
    backgroundColor: Colors.red + '15',
  },
  statContent: {
    flex: 1,
  },
  statValue: {
    color: Colors.black,
    lineHeight: 32,
  },
  statLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.grey,
    marginTop: 2,
  },
  trend: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 8,
    marginLeft: Spacing.xs,
  },
  trendUp: {
    backgroundColor: 'rgba(11, 122, 62, 0.1)',
  },
  trendDown: {
    backgroundColor: 'rgba(200, 16, 46, 0.1)',
  },
  trendText: {
    fontFamily: 'BarlowCondensed_600SemiBold',
    fontSize: 13,
  },
  listCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: Spacing.md,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: Colors.gray[200],
  },
  listItem: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[200],
    paddingVertical: Spacing.md,
  },
  listItemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  listItemMiddle: {
    flex: 1,
  },
  listItemTitle: {
    color: Colors.black,
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
  },
  listItemSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.grey,
    marginTop: 2,
  },
  listItemDescription: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.gray[500],
    marginTop: 2,
  },
  listItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  listItemRightText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.grey,
  },
})
