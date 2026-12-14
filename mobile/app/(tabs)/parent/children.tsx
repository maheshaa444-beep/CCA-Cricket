import React from 'react'
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native'
import { useQuery } from '@tanstack/react-query'
import { api } from '../../../api/client'
import { Card, ListCard } from '../../../components/ui/Card'
import { Colors, Spacing, Typography } from '../../../theme'
import { router } from 'expo-router'

export default function ChildrenScreen() {
  const { data: students } = useQuery({
    queryKey: ['students'],
    queryFn: api.getStudents,
  })
  const myChildren = students?.filter((s) => s.parentId) || []

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={[Typography.h2, { marginBottom: Spacing.md }]}>
        My Children
      </Text>

      {myChildren.length === 0 ? (
        <Card style={styles.emptyCard}>
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>👶</Text>
            <Text
              style={[
                Typography.h2,
                { marginTop: Spacing.md, marginBottom: Spacing.xs },
              ]}
            >
              No Children Linked
            </Text>
            <Text
              style={[
                Typography.body,
                { color: Colors.grey, textAlign: 'center' },
              ]}
            >
              Link your children to view their profiles and progress
            </Text>
          </View>
        </Card>
      ) : (
        <View style={styles.childrenList}>
          {myChildren.map((child) => (
            <TouchableOpacity
              key={child.id}
              style={styles.childCard}
              onPress={() => router.push(`/parent/child/${child.id}`)}
              activeOpacity={0.8}
            >
              <View style={styles.childAvatar}>
                <Text style={styles.avatarText}>{child.name.charAt(0)}</Text>
              </View>
              <View style={styles.childInfo}>
                <Text style={[Typography.h2, { color: Colors.black }]}>
                  {child.name}
                </Text>
                <Text
                  style={[
                    Typography.body,
                    { color: Colors.grey, fontSize: 13 },
                  ]}
                >
                  Age: {child.age} • Batch: {child.batchId}
                </Text>
              </View>
              <Text
                style={{
                  ...Typography.body,
                  color: Colors.red,
                  fontWeight: '600',
                }}
              >
                View Profile
              </Text>
            </TouchableOpacity>
          ))}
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
  emptyCard: {
    padding: Spacing.xl,
  },
  emptyState: {
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 48,
  },
  childrenList: {
    gap: Spacing.md,
  },
  childCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: Spacing.md,
    gap: Spacing.md,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  childAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.red + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.red,
    fontFamily: 'BarlowCondensed_700Bold',
  },
  childInfo: {
    flex: 1,
  },
})
