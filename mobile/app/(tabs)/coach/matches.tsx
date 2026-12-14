import React, { useState } from 'react'
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '../../../api/client'
import { Match } from '../../../types'
import { Card, ListCard } from '../../../components/ui/Card'
import { Colors, Spacing, Typography } from '../../../theme'

export default function CoachMatchesScreen() {
  const queryClient = useQueryClient()
  const { data: matches } = useQuery({
    queryKey: ['matches'],
    queryFn: api.getMatches,
  })
  const [showCreate, setShowCreate] = useState(false)
  const [editingMatch, setEditingMatch] = useState<Match | null>(null)
  const [opponent, setOpponent] = useState('')
  const [date, setDate] = useState('')
  const [venue, setVenue] = useState('')
  const [result, setResult] = useState('')

  const createMutation = useMutation({
    mutationFn: async (newMatch: Omit<Match, 'id'>) => {
      const id = 'm' + Date.now()
      return { ...newMatch, id } as Match
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['matches'] })
      setShowCreate(false)
      resetForm()
      Alert.alert('Success', 'Match created successfully')
    },
    onError: () => Alert.alert('Error', 'Failed to create match'),
  })

  const updateMutation = useMutation({
    mutationFn: async (updatedMatch: Match) => updatedMatch,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['matches'] })
      setEditingMatch(null)
      resetForm()
      Alert.alert('Success', 'Match updated successfully')
    },
    onError: () => Alert.alert('Error', 'Failed to update match'),
  })

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => id,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['matches'] })
    },
    onError: () => Alert.alert('Error', 'Failed to delete match'),
  })

  const resetForm = () => {
    setOpponent('')
    setDate('')
    setVenue('')
    setResult('')
  }

  const handleSubmit = () => {
    if (!opponent.trim() || !date.trim() || !venue.trim()) {
      Alert.alert('Error', 'Please fill in all required fields')
      return
    }
    const matchData = { opponent, date, venue, result: result || undefined }
    if (editingMatch) {
      updateMutation.mutate({ ...matchData, id: editingMatch.id })
    } else {
      createMutation.mutate(matchData)
    }
  }

  const handleEdit = (match: Match) => {
    setEditingMatch(match)
    setOpponent(match.opponent)
    setDate(match.date)
    setVenue(match.venue)
    setResult(match.result || '')
    setShowCreate(true)
  }

  const handleDelete = (id: string) => {
    Alert.alert('Delete Match', 'Are you sure you delete this match?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteMutation.mutate(id),
      },
    ])
  }

  const upcomingMatches = matches?.filter((m) => !m.result) || []
  const pastMatches = matches?.filter((m) => m.result) || []

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      <ScrollView contentContainerStyle={styles.content}>
        {showCreate || editingMatch ? (
          <Card style={styles.createCard}>
            <Text style={[Typography.h2, { marginBottom: Spacing.md }]}>
              {editingMatch ? 'Edit Match' : 'Create Match'}
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Opponent *"
              value={opponent}
              onChangeText={setOpponent}
            />
            <TextInput
              style={styles.input}
              placeholder="Date (YYYY-MM-DD) *"
              value={date}
              onChangeText={setDate}
            />
            <TextInput
              style={styles.input}
              placeholder="Venue *"
              value={venue}
              onChangeText={setVenue}
            />
            <TextInput
              style={styles.input}
              placeholder="Result (optional)"
              value={result}
              onChangeText={setResult}
            />
            <View style={styles.createActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => {
                  setShowCreate(false)
                  setEditingMatch(null)
                  resetForm()
                }}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.submitButton}
                onPress={handleSubmit}
                disabled={createMutation.isPending || updateMutation.isPending}
              >
                <Text style={styles.submitText}>
                  {createMutation.isPending || updateMutation.isPending
                    ? 'Saving...'
                    : editingMatch
                      ? 'Update'
                      : 'Create'}
                </Text>
              </TouchableOpacity>
            </View>
          </Card>
        ) : (
          <TouchableOpacity
            style={styles.createTrigger}
            onPress={() => setShowCreate(true)}
          >
            <Text style={styles.createTriggerText}>+ Add Match</Text>
          </TouchableOpacity>
        )}

        {upcomingMatches.length > 0 ? (
          <View style={styles.section}>
            <Text style={[Typography.h2, { marginBottom: Spacing.md }]}>
              Upcoming Matches
            </Text>
            <ListCard
              title=""
              items={upcomingMatches.map((match) => ({
                id: match.id,
                title: `vs ${match.opponent}`,
                description: `${match.venue} • ${match.date}`,
                subtitle: '',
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
              items={pastMatches.map((match) => ({
                id: match.id,
                title: `vs ${match.opponent}`,
                description: `${match.venue} • ${match.date}`,
                subtitle: match.result || '',
              }))}
            />
          </View>
        ) : null}

        {upcomingMatches.length === 0 &&
          pastMatches.length === 0 &&
          !showCreate && (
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
                  Add your first match
                </Text>
              </View>
            </Card>
          )}
      </ScrollView>
    </KeyboardAvoidingView>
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
  createCard: {
    padding: Spacing.md,
    gap: Spacing.md,
  },
  input: {
    backgroundColor: Colors.gray[100],
    borderRadius: 8,
    padding: Spacing.md,
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: Colors.black,
    borderWidth: 1,
    borderColor: Colors.gray[300],
  },
  createActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  cancelButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.gray[300],
  },
  cancelText: {
    ...Typography.body,
    color: Colors.black,
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: Colors.red,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 8,
  },
  submitText: {
    ...Typography.body,
    color: Colors.white,
    fontWeight: '600',
  },
  createTrigger: {
    backgroundColor: Colors.red + '15',
    borderRadius: 12,
    padding: Spacing.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.red,
    borderStyle: 'dashed',
  },
  createTriggerText: {
    ...Typography.body,
    color: Colors.red,
    fontWeight: '600',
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
  section: {
    gap: Spacing.md,
  },
})
