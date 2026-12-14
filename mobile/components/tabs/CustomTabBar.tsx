import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import type { BottomTabBarProps } from 'expo-router/js-tabs'
import { House, CalendarDays, Trophy, User, Users, MapPin, IndianRupee } from 'lucide-react-native'
import { Colors, Spacing } from '../../theme'

const TAB_ICONS: Record<string, React.ComponentType<any>> = {
  'parent/home': House,
  'parent/schedule': CalendarDays,
  'parent/matches': Trophy,
  'parent/fees': IndianRupee,
  'parent/profile': User,
  'coach/dashboard': House,
  'coach/batches': Users,
  'coach/checkin': MapPin,
  'coach/events': CalendarDays,
  'coach/profile': User,
}

const TAB_LABELS: Record<string, string> = {
  'parent/home': 'Home',
  'parent/schedule': 'Schedule',
  'parent/matches': 'Matches',
  'parent/fees': 'Fees',
  'parent/profile': 'Profile',
  'coach/dashboard': 'Home',
  'coach/batches': 'Roster',
  'coach/checkin': 'Check in',
  'coach/events': 'Events',
  'coach/profile': 'Profile',
}

export const CustomTabBar = ({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: BottomTabBarProps) => {
  return (
    <View style={styles.container} testID="custom-tab-bar">
      <View style={styles.tabBarBackground} />
      <View style={[styles.tabBar, { paddingBottom: Spacing.md + 12 + insets.bottom }]}>
        {state.routes.map((route, index) => {
          const descriptor = descriptors[route.key]
          if (!descriptor) {
            return null
          }

          const focused = index === state.index
          const { options } = descriptor
          const color = focused ? Colors.red : Colors.grey

          const label =
            TAB_LABELS[route.name] ??
            (typeof options.tabBarLabel === 'function'
              ? options.tabBarLabel({
                  focused,
                  color,
                  position: 'below-icon',
                  children: route.name,
                })
              : (options.tabBarLabel ?? options.title ?? route.name))

          const badge = options.tabBarBadge

          const Icon = TAB_ICONS[route.name]

          const onPress = () => {
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            })
            if (!focused && !event.defaultPrevented) {
              navigateToTab(route.key)
            }
          }

          return (
            <TouchableOpacity
              key={route.key}
              style={[styles.tabButton, focused && styles.tabButtonActive]}
              onPress={onPress}
              activeOpacity={0.8}
              accessibilityRole="tab"
              aria-selected={focused}
            >
              <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                {Icon ? (
                  <Icon
                    size={22}
                    color={color}
                    style={{ marginBottom: Spacing.xs }}
                  />
                ) : (
                  <Text style={[styles.tabIcon, { color }]}>•</Text>
                )}
                <Text
                  style={[styles.tabLabel, { color }]}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {label}
                </Text>
                {badge ? (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{badge}</Text>
                  </View>
                ) : null}
              </View>
            </TouchableOpacity>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.gray[200],
    overflow: 'hidden',
  },
  tabBarBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 8,
  },
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.md + 12,
    gap: Spacing.sm,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    fontSize: 22,
    marginBottom: 2,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600' as const,
    fontFamily: 'Inter_600SemiBold',
  },
  badge: {
    position: 'absolute',
    top: -8,
    backgroundColor: Colors.red,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: 'bold' as const,
    fontFamily: 'Inter_600SemiBold',
  },
  tabButtonActive: {
    backgroundColor: Colors.red + '10',
    borderRadius: 12,
    padding: 4,
    overflow: 'hidden',
  },
})
