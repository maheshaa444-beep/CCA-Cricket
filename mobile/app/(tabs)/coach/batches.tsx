import React from 'react'
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native'
import { mockBatches, mockStudents } from '../../../mocks/data'
import { Colors, Spacing, Typography } from '../../../theme'
import { router } from 'expo-router'

export default function BatchesScreen() {
  const batches = mockBatches
  const students = mockStudents

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={[Typography.h2, { marginBottom: Spacing.md }]}>Roster</Text>

      <View style={styles.batchesList}>
        {batches.map((batch) => {
          const batchStudents = students.filter((s) => s.batchId === batch.id)
          // Extract days and time from schedule "Mon, Wed 4:00 PM"
          const scheduleParts = batch.schedule.split(' ')
          const time = scheduleParts.slice(-2).join(' ')
          const days = scheduleParts.slice(0, -2).join(' ').replace(/,$/, '')

          return (
            <TouchableOpacity
              key={batch.id}
              style={styles.batchCard}
              onPress={() => router.push({ pathname: '/coach/batch/[id]', params: { id: batch.id } })}
              activeOpacity={0.8}
            >
              <View style={styles.batchInfo}>
                <View style={styles.headerRow}>
                  <Text style={[Typography.h2, { color: Colors.black }]}>
                    {batch.name}
                  </Text>
                  <View style={styles.countBadge}>
                    <Text style={styles.countText}>
                      {batchStudents.length} Students
                    </Text>
                  </View>
                </View>

                <View style={styles.scheduleRow}>
                  <View style={styles.scheduleItem}>
                    <Text style={styles.label}>Days</Text>
                    <Text style={styles.value}>{days}</Text>
                  </View>
                  <View style={styles.scheduleItem}>
                    <Text style={styles.label}>Time</Text>
                    <Text style={styles.value}>{time}</Text>
                  </View>
                </View>
              </View>
              <Text style={styles.viewLink}>View Details</Text>
            </TouchableOpacity>
          )
        })}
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
    paddingBottom: Spacing.xl + 84,
    gap: Spacing.md,
  },
  batchesList: {
    gap: Spacing.md,
  },
  batchCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: Spacing.md,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: Colors.red,
  },
  batchInfo: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  countBadge: {
    backgroundColor: Colors.red + '10',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: 4,
  },
  countText: {
    ...Typography.body,
    fontSize: 12,
    color: Colors.red,
    fontWeight: 'bold',
  },
  scheduleRow: {
    flexDirection: 'row',
    gap: Spacing.xl,
  },
  scheduleItem: {
    flex: 1,
  },
  label: {
    ...Typography.body,
    fontSize: 12,
    color: Colors.grey,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  value: {
    ...Typography.body,
    fontSize: 15,
    color: Colors.black,
    fontWeight: '600',
  },
  viewLink: {
    ...Typography.body,
    color: Colors.red,
    fontWeight: '700',
    fontSize: 14,
    marginTop: Spacing.md,
    textAlign: 'right',
    textTransform: 'uppercase',
  },
})
