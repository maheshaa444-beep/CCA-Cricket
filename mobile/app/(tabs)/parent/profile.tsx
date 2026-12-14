import React from 'react'
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native'
import { HeroCard } from '../../../components/ui/Card'
import { ListCard } from '../../../components/ui'
import { Colors, Spacing, Typography } from '../../../theme'
import { useAuth } from '../../../hooks/useAuth'
import { router } from 'expo-router'

export default function ParentProfileScreen() {
  const { user, logout, biometricEnabled, toggleBiometric } = useAuth()
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true)

  const handleLogout = () => {
    Alert.alert('Log out?', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: logout },
    ])
  }

  const handleHelp = () => {
    Alert.alert('Help & FAQ', 'Help and FAQs are coming soon.')
  }

  const handleContact = () => {
    Alert.alert('Contact Support', 'Coming soon.')
  }

  const handleAbout = () => {
    Alert.alert(
      'About',
      'CCA Cricket Academy app for parents. Stay up to date with your child’s matches, schedules, and academy updates.'
    )
  }

  const handleBiometricToggle = async (enabled: boolean) => {
    try {
      await toggleBiometric(enabled)
    } catch (e) {
      Alert.alert('Error', 'Failed to update biometric setting')
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <HeroCard
        title={user?.name || 'John Doe'}
        subtitle={user?.email || 'john@example.com'}
        description="Parent - CCA Cricket Academy"
      />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={[Typography.body, { color: Colors.black }]}>
              Biometric Login
            </Text>
            <Text
              style={[Typography.body, { color: Colors.grey, fontSize: 13 }]}
            >
              Use fingerprint or face unlock
            </Text>
          </View>
          <Switch
            value={biometricEnabled}
            onValueChange={handleBiometricToggle}
            trackColor={{ false: Colors.gray[300], true: Colors.red }}
            thumbColor={biometricEnabled ? Colors.white : Colors.gray[400]}
          />
        </View>
        <View style={[styles.settingRow, { borderBottomWidth: 0 }]}>
          <View style={styles.settingInfo}>
            <Text style={[Typography.body, { color: Colors.black }]}>
              Push Notifications
            </Text>
            <Text
              style={[Typography.body, { color: Colors.grey, fontSize: 13 }]}
            >
              Receive match and schedule updates
            </Text>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: Colors.gray[300], true: Colors.red }}
            thumbColor={notificationsEnabled ? Colors.white : Colors.gray[400]}
          />
        </View>
      </View>

      <View style={styles.supportCard}>
        <TouchableOpacity style={styles.supportItem} activeOpacity={0.8} onPress={handleHelp}>
          <Text style={styles.supportItemTitle}>Help & FAQ</Text>
          <Text style={styles.supportItemRightText}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.supportItem} activeOpacity={0.8} onPress={handleContact}>
          <Text style={styles.supportItemTitle}>Contact Support</Text>
          <Text style={styles.supportItemRightText}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.supportItem, { borderBottomWidth: 0 }]} activeOpacity={0.8} onPress={handleAbout}>
          <Text style={styles.supportItemTitle}>About</Text>
          <Text style={styles.supportItemRightText}>›</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.offWhite,
  },
  content: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl + 84,
    gap: Spacing.md,
  },
  section: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: Spacing.md,
  },
  sectionTitle: {
    ...Typography.body,
    color: Colors.grey,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: Spacing.md,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[200],
  },
  settingInfo: {
    flex: 1,
  },
  logoutButton: {
    backgroundColor: Colors.red,
    borderRadius: 12,
    padding: Spacing.md,
    alignItems: 'center',
  },
  logoutText: {
    ...Typography.body,
    color: Colors.white,
    fontWeight: '600',
  },
  supportCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: Spacing.md,
  },
  supportItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[200],
  },
  supportItemTitle: {
    color: Colors.black,
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
  },
  supportItemRightText: {
    ...Typography.body,
    color: Colors.grey,
  },
})
