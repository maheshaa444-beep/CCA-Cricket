import React from 'react'
import { View, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native'
import { useQuery } from '@tanstack/react-query'
import { api } from '../../../api/client'
import { Card, ListCard } from '../../../components/ui/Card'
import { Colors, Spacing, Typography } from '../../../theme'

function formatMatchDate(dateStr: string): string {
  const date = new Date(dateStr)
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`
}

function getResultChip(result: string): React.ReactNode {
  const isWon = result.toLowerCase().includes('won')
  const isLost = result.toLowerCase().includes('lost')
  const isDraw = result.toLowerCase().includes('draw')

  if (isWon) {
    return (
      <View style={[styles.resultChip, styles.wonChip]}>
        <Text style={styles.resultChipText}>Won</Text>
      </View>
    )
  }
  if (isLost) {
    return (
      <View style={[styles.resultChip, styles.lostChip]}>
        <Text style={styles.resultChipText}>Lost</Text>
      </View>
    )
  }
  if (isDraw) {
    return (
      <View style={[styles.resultChip, styles.drawChip]}>
        <Text style={styles.resultChipText}>Draw</Text>
      </View>
    )
  }
  return null
}

export default function ParentMatchesScreen() {
  const { data: matches } = useQuery({
    queryKey: ['matches'],
    queryFn: api.getMatches,
  })

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const upcomingMatches = (matches || [])
    .filter((m) => !m.result)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  const pastMatches = (matches || [])
    .filter((m) => m.result)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={[Typography.h2, { marginBottom: Spacing.md }]}>Matches</Text>

      {upcomingMatches.length > 0 ? (
        <View>
          <Text style={[Typography.h2, { marginBottom: Spacing.md }]}>
            Upcoming Matches
          </Text>
          <ListCard
            title=""
            items={upcomingMatches.map((m) => ({
              id: m.id,
              title: `vs ${m.opponent}`,
              description: m.venue,
              subtitle: formatMatchDate(m.date),
              rightText: 'Pending',
            }))}
          />
        </View>
      ) : null}

      {pastMatches.length > 0 ? (
        <View style={styles.section}>
          <Text style={[Typography.h2, { marginBottom: Spacing.md }]}>
            Past Matches
          </Text>
          <ListCard
            title=""
            items={pastMatches.map((m) => ({
              id: m.id,
              title: `vs ${m.opponent}`,
              description: m.venue,
              subtitle: formatMatchDate(m.date),
              rightIcon: getResultChip(m.result || ''),
            }))}
          />
        </View>
      ) : null}

      {upcomingMatches.length === 0 && pastMatches.length === 0 && (
        <Card style={styles.emptyCard}>
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🏆</Text>
            <Text
              style={[
                Typography.h2,
                {
                  textAlign: 'center',
                  marginTop: Spacing.md,
                  marginBottom: Spacing.xs,
                },
              ]}
            >
              No Matches
            </Text>
            <Text
              style={[
                Typography.body,
                { color: Colors.grey, textAlign: 'center' },
              ]}
            >
              Upcoming matches will appear here
            </Text>
          </View>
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
  section: {
    gap: Spacing.md,
  },
  emptyCard: {
    padding: Spacing.xl,
    alignItems: 'center',
  },
  emptyState: {
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 36,
  },
  resultChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 8,
    marginLeft: Spacing.xs,
  },
  wonChip: {
    backgroundColor: Colors.green + '15',
    borderColor: Colors.green,
    borderWidth: 1,
  },
  lostChip: {
    backgroundColor: Colors.red + '15',
    borderColor: Colors.red,
    borderWidth: 1,
  },
  drawChip: {
    backgroundColor: Colors.amber + '15',
    borderColor: Colors.amber,
    borderWidth: 1,
  },
  resultChipText: {
    color: Colors.black,
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
  },
})
