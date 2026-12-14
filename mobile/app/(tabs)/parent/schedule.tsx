import React, { useState } from 'react'
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native'
import { useQuery } from '@tanstack/react-query'
import { api } from '../../../api/client'
import { Session, Student, Batch } from '../../../types'
import {
  mockStudents,
  mockBatches,
} from '../../../mocks/data'
import { Colors, Spacing, Typography } from '../../../theme'

export default function ScheduleScreen() {
  const { data: sessions } = useQuery({
    queryKey: ['sessions'],
    queryFn: api.getSessions,
  })
  const { data: students } = useQuery({
    queryKey: ['students'],
    queryFn: api.getStudents,
  })
  const [selectedChildId, setSelectedChildId] = useState<string | 'all'>('all')

  const myChildren: Student[] = students?.filter((s) => s.parentId) || []
  const myBatchIds = Array.from(
    new Set(myChildren.map((c) => c.batchId).filter(Boolean)),
  )

  const batchById = (id: string): Batch | undefined =>
    mockBatches.find((b) => b.id === id)

  const childrenInBatch = (batchId: string): Student[] =>
    myChildren.filter((c) => c.batchId === batchId)

  const filteredSessions =
    sessions
      ?.filter((s) => myBatchIds.includes(s.batchId))
      .filter((s) => {
        if (selectedChildId === 'all') return true
        const child = myChildren.find((c) => c.id === selectedChildId)
        return child ? s.batchId === child.batchId : false
      }) || []

  const groupedSessions = filteredSessions.reduce(
    (acc, session) => {
      const date = session.date
      if (!acc[date]) acc[date] = []
      acc[date].push(session)
      return acc
    },
    {} as Record<string, Session[]>,
  )

  const sortedDates = Object.keys(groupedSessions).sort()

  if (filteredSessions.length === 0) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text style={[Typography.h2, { marginBottom: Spacing.md }]}>
          Schedule
        </Text>
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>No upcoming sessions</Text>
        </View>
      </ScrollView>
    )
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={[Typography.h2, { marginBottom: Spacing.md }]}>
        Schedule
      </Text>

      {myChildren.length > 1 && (
        <View style={styles.filterRow}>
          <Text
            style={[Typography.body, { color: Colors.grey, fontWeight: '600' }]}
          >
            Filter by child:
          </Text>
          <View style={styles.filterChips}>
            <TouchableOpacity
              style={[
                styles.filterChip,
                selectedChildId === 'all' && styles.filterChipActive,
              ]}
              onPress={() => setSelectedChildId('all')}
            >
              <Text
                style={[
                  Typography.body,
                  {
                    fontSize: 12,
                    color:
                      selectedChildId === 'all' ? Colors.white : Colors.black,
                  },
                ]}
              >
                All
              </Text>
            </TouchableOpacity>
            {myChildren.map((child) => (
              <TouchableOpacity
                key={child.id}
                style={[
                  styles.filterChip,
                  selectedChildId === child.id && styles.filterChipActive,
                ]}
                onPress={() => setSelectedChildId(child.id)}
              >
                <Text
                  style={[
                    Typography.body,
                    {
                      fontSize: 12,
                      color:
                        selectedChildId === child.id
                          ? Colors.white
                          : Colors.black,
                    },
                  ]}
                >
                  {child.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      <View style={styles.scheduleList}>
        {sortedDates.map((date) => (
          <View key={date} style={styles.dateGroup}>
            <Text style={styles.dateHeader}>{formatDateHeader(date)}</Text>
            {groupedSessions[date].map((s) => {
              const batch = batchById(s.batchId)
              const children = childrenInBatch(s.batchId)
              const childName = children.length > 0 ? children[0].name : ''
              return (
                <TouchableOpacity
                  key={s.id}
                  style={styles.sessionCard}
                  activeOpacity={0.8}
                >
                  <View style={styles.redBar} />
                  <View style={styles.sessionBody}>
                    <Text style={styles.sessionTitle}>{s.topic}</Text>
                    <Text style={styles.sessionMeta}>
                      {formatTime(s.time)} · Main Ground
                    </Text>
                    {batch && (
                      <Text style={styles.sessionBatch}>
                        {batch.name}
                      </Text>
                    )}
                  </View>
                  {childName && (
                    <View style={styles.chip}>
                      <Text style={styles.chipText}>{childName}</Text>
                    </View>
                  )}
                </TouchableOpacity>
              )
            })}
          </View>
        ))}
      </View>
    </ScrollView>
  )
}

function formatTime(timeStr: string): string {
  const [hour, minute] = timeStr.split(':').map(Number)
  const period = hour >= 12 ? 'PM' : 'AM'
  const h12 = hour % 12 || 12
  return `${h12}:${String(minute).padStart(2, '0')} ${period}`
}

function formatDateHeader(dateStr: string): string {
  const date = new Date(dateStr)
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  if (date.toDateString() === today.toDateString()) return 'Today'
  if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow'

  return date.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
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
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  filterChips: {
    flexDirection: 'row',
    gap: Spacing.xs,
    flexWrap: 'wrap',
  },
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 20,
    backgroundColor: Colors.gray[200],
    borderWidth: 1,
    borderColor: Colors.gray[300],
  },
  filterChipActive: {
    backgroundColor: Colors.red,
    borderColor: Colors.red,
  },
  emptyCard: {
    padding: Spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: Colors.grey,
    textAlign: 'center',
  },
  scheduleList: {
    gap: Spacing.lg,
  },
  dateGroup: {
    gap: Spacing.sm,
  },
  dateHeader: {
    ...Typography.h2,
    color: Colors.black,
  },
  sessionCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: Spacing.md,
    gap: Spacing.md,
    alignItems: 'center',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: Colors.gray[200],
  },
  redBar: {
    width: 4,
    backgroundColor: Colors.red,
    borderRadius: 2,
  },
  sessionBody: {
    flex: 1,
    gap: Spacing.xs,
  },
  sessionTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.black,
  },
  sessionMeta: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: Colors.grey,
  },
  sessionBatch: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.black,
  },
  chip: {
    backgroundColor: 'rgba(11, 122, 62, 0.1)',
    borderRadius: 20,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
  },
  chipText: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.green,
  },
})
