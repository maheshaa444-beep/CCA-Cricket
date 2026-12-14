import React from 'react'
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  RefreshControl,
  Image,
} from 'react-native'
import { useQuery } from '@tanstack/react-query'
import { api } from '../../../api/client'
import { Session, Batch } from '../../../types'
import { HeroCard, StatCard, ListCard } from '../../../components/ui/Card'
import { Colors, Spacing, Typography } from '../../../theme'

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

function batchNameById(batches: Batch[] | undefined, id: string): string {
  return batches?.find((b) => b.id === id)?.name ?? id
}

export default function CoachDashboardScreen() {
  const { data: sessions } = useQuery({
    queryKey: ['sessions'],
    queryFn: api.getSessions,
  })
  const { data: students } = useQuery({
    queryKey: ['students'],
    queryFn: api.getStudents,
  })
  const { data: batches } = useQuery({
    queryKey: ['batches'],
    queryFn: api.getBatches,
  })

  const today = new Date().toISOString().split('T')[0]
  const todaysSessions = sessions?.filter((s) => s.date === today) || []
  const totalStudents = students?.length || 0
  const totalBatches = batches?.length || 0
  const attendanceRate = 87

  const firstSession = todaysSessions[0]

  const todayLabel = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={false}
          onRefresh={() => {}}
          colors={[Colors.red]}
        />
      }
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.headerGreeting}>Hello, Coach Rahul</Text>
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
      <HeroCard
        title={firstSession?.topic || 'No Sessions Today'}
        subtitle={
          firstSession
            ? `${formatDate(firstSession.date)} • ${formatTime(firstSession.time)}`
            : ''
        }
        description={
          firstSession
            ? `${batchNameById(batches, firstSession.batchId)} • ${todaysSessions.length} session(s) today`
            : 'No training sessions scheduled for today'
        }
      />

      <View style={styles.statsRow}>
        <StatCard label="Total Students" value={totalStudents} trend="up" />
        <StatCard label="Active Batches" value={totalBatches} trend="neutral" />
        <StatCard label="Attendance" value={`${attendanceRate}%`} trend="up" />
      </View>

      {todaysSessions.length > 0 && (
        <View>
          <Text
            style={[
              Typography.h2,
              { marginTop: Spacing.lg, marginBottom: Spacing.md },
            ]}
          >
            Today's Sessions
          </Text>
          <ListCard
            title=""
            items={
              todaysSessions.map((session) => ({
                id: session.id,
                title: session.topic,
                description: `${formatTime(session.time)} • Batch: ${batchNameById(
                  batches,
                  session.batchId,
                )}`,
                subtitle: formatDate(session.date),
              }))
            }
          />
        </View>
      )}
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
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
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
