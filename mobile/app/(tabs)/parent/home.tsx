import React from 'react'
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native'
import { useRouter } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useAuth } from '../../../hooks/useAuth'
import {
  mockStudents,
  mockBatches,
  mockSessions,
  mockAttendance,
  mockInvoices,
} from '../../../mocks/data'
import { Colors, Spacing } from '../../../theme'

export default function HomeScreen() {
  const insets = useSafeAreaInsets()
  const router = useRouter()
  const { user } = useAuth()
  const parentId = user?.id ?? 'p1'

  const parentName = user?.name ?? 'Parent'
  const firstName = parentName.split(' ')[0] ?? parentName

  const child = mockStudents.find((s) => s.parentId === parentId)
  const batch = child
    ? mockBatches.find((b) => b.id === child.batchId)
    : undefined

  const nextSession = mockSessions
    .filter((s) => (child ? s.batchId === child.batchId : true))
    .sort((a, b) => a.date.localeCompare(b.date))[0]

  const nextSessionDay = nextSession
    ? new Date(nextSession.date + 'T00:00:00').toLocaleDateString(undefined, {
        weekday: 'long',
      })
    : '—'

  const now = new Date()
  const currentMonthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`

  const monthSessionIds = new Set(
    mockSessions
      .filter((s) => s.date.startsWith(currentMonthPrefix))
      .map((s) => s.id),
  )

  let presentCount = 0
  let totalCount = 0
  if (child) {
    mockAttendance
      .filter(
        (a) => a.studentId === child.id && monthSessionIds.has(a.sessionId),
      )
      .forEach((a) => {
        totalCount += 1
        if (a.status === 'present') presentCount += 1
      })
  }

  const attendancePercent =
    totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 0

  const feeDue = mockInvoices
    .filter((i) => i.parentId === parentId && i.status !== 'paid')
    .reduce((sum, i) => sum + i.amount, 0)

  const ground = 'Main Ground'

  function formatDate(dateStr: string): string {
    const d = new Date(`${dateStr}T00:00:00`)
    return d.toLocaleDateString(undefined, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    })
  }

  function formatTime(timeStr: string): string {
    const [hour, minute] = timeStr.split(':').map(Number)
    const period = hour >= 12 ? 'PM' : 'AM'
    const h12 = hour % 12 || 12
    return `${h12}:${String(minute).padStart(2, '0')} ${period}`
  }

  const todayLabel = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + (Platform.OS === 'ios' ? Spacing.md : Spacing.lg) },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.headerGreeting}>Hello, {firstName}</Text>
          <Text style={styles.headerDate}>{todayLabel}</Text>
        </View>
        <View style={styles.logoBox}>
          <Image
            source={require('../../../assets/logo.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Child</Text>
        {child ? (
          <>
            <Text style={styles.cardTitle}>{child.name}</Text>
            <Text style={styles.cardValue}>
              {batch ? batch.name : 'No batch assigned'}
            </Text>
          </>
        ) : (
          <Text style={styles.cardValue}>No child linked</Text>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Next Session</Text>
        {nextSession ? (
          <>
            <Text style={styles.cardTitle}>
              {formatDate(nextSession.date)} · {formatTime(nextSession.time)}
            </Text>
            <Text style={styles.cardValue}>{ground}</Text>
          </>
        ) : (
          <Text style={styles.cardValue}>No upcoming session</Text>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Attendance This Month</Text>
        <Text style={[styles.percent, { color: Colors.green }]}>
          {attendancePercent}%
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Fee Due</Text>
        <View style={styles.feeRow}>
          <Text style={[styles.feeAmount, { color: Colors.red }]}>
            ₹{feeDue}
          </Text>
          <TouchableOpacity
            style={styles.viewButton}
            onPress={() => router.push('/(tabs)/parent/fees')}
          >
            <Text style={styles.viewButtonText}>View</Text>
          </TouchableOpacity>
        </View>
      </View>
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
    paddingBottom: Spacing.xl,
    gap: Spacing.md,
  },
  greeting: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 32,
    color: Colors.black,
  },
  greetingSub: {
    fontSize: 16,
    color: Colors.grey,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: Spacing.lg,
    gap: Spacing.xs,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardLabel: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.grey,
    letterSpacing: 0.5,
  },
  cardTitle: {
    fontSize: 22,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.black,
  },
  cardValue: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: Colors.black,
  },
  percent: {
    fontSize: 40,
    fontFamily: 'BarlowCondensed_700Bold',
  },
  feeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  feeAmount: {
    fontSize: 32,
    fontFamily: 'BarlowCondensed_700Bold',
  },
  viewButton: {
    backgroundColor: Colors.red,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: 10,
  },
  viewButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  headerText: {
    flex: 1,
  },
  headerGreeting: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 28,
    color: Colors.black,
  },
  headerDate: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: Colors.grey,
    marginTop: 2,
  },
  logoBox: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: Spacing.sm,
    width: 92,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  logoImage: {
    width: 76,
    height: 38,
  },
})
