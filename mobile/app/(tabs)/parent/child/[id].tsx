import React from 'react'
import { View, ScrollView, StyleSheet, Text } from 'react-native'
import { useLocalSearchParams } from 'expo-router'
import { useQuery } from '@tanstack/react-query'
import { api } from '../../../../api/client'
import { Card, StatCard, ListCard } from '../../../../components/ui/Card'
import { Colors, Spacing, Typography } from '../../../../theme'

export default function ChildDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const { data: students } = useQuery({
    queryKey: ['students'],
    queryFn: api.getStudents,
  })
  const { data: sessions } = useQuery({
    queryKey: ['sessions'],
    queryFn: api.getSessions,
  })
  const { data: attendance } = useQuery({
    queryKey: ['attendance'],
    queryFn: api.getAttendance,
  })
  const { data: invoices } = useQuery({
    queryKey: ['invoices'],
    queryFn: api.getInvoices,
  })
  const { data: batches } = useQuery({
    queryKey: ['batches'],
    queryFn: api.getBatches,
  })

  const child = students?.find((s) => s.id === id)
  const batch = batches?.find((b) => b.id === child?.batchId)
  const childSessions =
    sessions?.filter((s) => s.batchId === child?.batchId) || []
  const childAttendance = attendance?.filter((a) => a.studentId === id) || []
  const childInvoices =
    invoices?.filter((i) => i.parentId === child?.parentId) || []

  const presentCount = childAttendance.filter(
    (a) => a.status === 'present',
  ).length
  const attendanceRate =
    childAttendance.length > 0
      ? Math.round((presentCount / childAttendance.length) * 100)
      : 0
  const unpaidAmount = childInvoices
    .filter((i) => i.status === 'unpaid')
    .reduce((sum, i) => sum + i.amount, 0)

  if (!child) {
    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <Card style={styles.emptyCard}>
          <Text style={[Typography.h2, { textAlign: 'center' }]}>
            Child not found
          </Text>
        </Card>
      </ScrollView>
    )
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{child.name.charAt(0)}</Text>
        </View>
        <Text
          style={[
            Typography.h1,
            { color: Colors.black, marginTop: Spacing.md },
          ]}
        >
          {child.name}
        </Text>
        <Text
          style={[
            Typography.body,
            { color: Colors.grey, marginTop: Spacing.xs },
          ]}
        >
          Age: {child.age} • {batch?.name || child.batchId}
        </Text>
      </View>

      <View style={styles.statsRow}>
        <StatCard
          label="Attendance"
          value={`${attendanceRate}%`}
          trend={attendanceRate >= 80 ? 'up' : 'down'}
        />
        <StatCard
          label="Sessions"
          value={childSessions.length}
          trend="neutral"
        />
        <StatCard
          label="Fees Due"
          value={`₹${unpaidAmount}`}
          trend={unpaidAmount > 0 ? 'down' : 'neutral'}
        />
      </View>

      <Text
        style={[
          Typography.h2,
          { marginTop: Spacing.lg, marginBottom: Spacing.md },
        ]}
      >
        Upcoming Sessions
      </Text>
      <ListCard
        title=""
        items={childSessions.slice(0, 5).map((session) => ({
          id: session.id,
          title: session.topic,
          subtitle: `${session.time} • Batch: ${session.batchId}`,
        }))}
      />
      {childSessions.length === 0 && (
        <Card style={styles.emptyCard}>
          <Text style={[Typography.h2, { textAlign: 'center' }]}>
            No Sessions
          </Text>
          <Text
            style={[
              Typography.body,
              {
                color: Colors.grey,
                textAlign: 'center',
                marginTop: Spacing.xs,
              },
            ]}
          >
            No upcoming sessions for this child
          </Text>
        </Card>
      )}

      <Text
        style={[
          Typography.h2,
          { marginTop: Spacing.lg, marginBottom: Spacing.md },
        ]}
      >
        Recent Attendance
      </Text>
      <ListCard
        title=""
        items={childAttendance
          .slice(-5)
          .reverse()
          .map((att) => {
            const session = sessions?.find((s) => s.id === att.sessionId)
            return {
              id: att.id,
              title: session?.topic || 'Session',
              subtitle:
                att.status.charAt(0).toUpperCase() + att.status.slice(1),
              description: session ? `${session.date}` : '',
            }
          })}
      />
      {childAttendance.length === 0 && (
        <Card style={styles.emptyCard}>
          <Text style={[Typography.h2, { textAlign: 'center' }]}>
            No Records
          </Text>
          <Text
            style={[
              Typography.body,
              {
                color: Colors.grey,
                textAlign: 'center',
                marginTop: Spacing.xs,
              },
            ]}
          >
            No attendance records yet
          </Text>
        </Card>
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
  emptyCard: {
    padding: Spacing.xl,
    alignItems: 'center',
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: Colors.red,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: Colors.white,
    fontFamily: 'BarlowCondensed_700Bold',
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
})
