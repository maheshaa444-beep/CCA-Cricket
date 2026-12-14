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
import { Announcement } from '../../../types'
import { Card, ListCard } from '../../../components/ui/Card'
import { Colors, Spacing, Typography } from '../../../theme'

export default function AnnouncementsScreen() {
  const queryClient = useQueryClient()
  const { data: announcements } = useQuery({
    queryKey: ['announcements'],
    queryFn: api.getAnnouncements,
  })
  const [showCreate, setShowCreate] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const createMutation = useMutation({
    mutationFn: async (newAnnouncement: Omit<Announcement, 'id'>) => {
      const id = 'a' + Date.now()
      return { ...newAnnouncement, id } as Announcement
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['announcements'] })
      setShowCreate(false)
      setTitle('')
      setContent('')
      Alert.alert('Success', 'Announcement created successfully')
    },
    onError: () => Alert.alert('Error', 'Failed to create announcement'),
  })

  const handleCreate = () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Error', 'Please fill in all fields')
      return
    }
    createMutation.mutate({
      title,
      content,
      date: new Date().toISOString().split('T')[0],
    })
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      <ScrollView contentContainerStyle={styles.content}>
        {showCreate ? (
          <Card style={styles.createCard}>
            <Text style={[Typography.h2, { marginBottom: Spacing.md }]}>
              Create Announcement
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Title"
              value={title}
              onChangeText={setTitle}
              maxLength={50}
            />
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Content"
              value={content}
              onChangeText={setContent}
              multiline
              maxLength={500}
            />
            <View style={styles.createActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowCreate(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.submitButton}
                onPress={handleCreate}
                disabled={createMutation.isPending}
              >
                <Text style={styles.submitText}>
                  {createMutation.isPending ? 'Creating...' : 'Post'}
                </Text>
              </TouchableOpacity>
            </View>
          </Card>
        ) : (
          <TouchableOpacity
            style={styles.createTrigger}
            onPress={() => setShowCreate(true)}
          >
            <Text style={styles.createTriggerText}>+ Create Announcement</Text>
          </TouchableOpacity>
        )}

        {announcements && announcements.length > 0 ? (
          <View>
            <Text
              style={[
                Typography.h2,
                { marginTop: Spacing.lg, marginBottom: Spacing.md },
              ]}
            >
              All Announcements
            </Text>
            <ListCard
              title=""
              items={announcements.map((a) => ({
                id: a.id,
                title: a.title,
                description: a.content,
                subtitle: a.date,
              }))}
            />
          </View>
        ) : (
          <Card style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>📢</Text>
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
              No Announcements
            </Text>
            <Text
              style={[
                Typography.body,
                { color: Colors.grey, textAlign: 'center' },
              ]}
            >
              Create your first announcement
            </Text>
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
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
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
  emptyIcon: {
    fontSize: 36,
  },
})
