import React from 'react'
import { View, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native'
import { useLocalSearchParams, router } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useAuth } from '../../../hooks/useAuth'
import { useRole } from '../../../hooks/useRole'
import { mockBatches, mockStudents, mockSessions, mockAttendance } from '../../../mocks/data'
import { Card } from '../../../components/ui/Card'
import { Colors, Spacing, Typography } from '../../../theme'
import { Button } from '../../../components/ui/Button'

export default function BatchDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const insets = useSafeAreaInsets()
  const { isAuthenticated, isLoading } = useAuth()
  const role = useRole()

  if (isLoading) return null
  if (!isAuthenticated || role !== 'coach') {
    router.replace('/login')
    return null
  }

  const batch = mockBatches.find((b) => b.id === id)
  const batchStudents = mockStudents.filter((s) => s.batchId === id)
  const batchSessions = mockSessions.filter((s) => s.batchId === id)
  const totalSessions = batchSessions.length

  if (!batch) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <ScrollView contentContainerStyle={styles.content}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Card style={styles.emptyCard}>
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>🏏</Text>
              <Text style={[Typography.h2, { textAlign: 'center', marginTop: Spacing.md }]}>Batch not found</Text>
            </View>
          </Card>
        </ScrollView>
      </View>
    )
  }

  const studentsWithAttendance = batchStudents.map(student => {
    const studentAttendance = mockAttendance.filter(
      a => a.studentId === student.id && batchSessions.some(s => s.id === a.sessionId)
    )
    const presentCount = studentAttendance.filter(a => a.status === 'present').length
    const attendancePercent = totalSessions > 0 ? Math.round((presentCount / totalSessions) * 100) : 0
    return { ...student, attendancePercent }
  })

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <View style={styles.batchHeader}>
          <View>
            <Text style={[Typography.h1, { color: Colors.black }]}>{batch.name}</Text>
            <Text style={[Typography.body, { color: Colors.grey, marginTop: Spacing.xs }]}>{batch.schedule}</Text>
          </View>
          <View style={styles.statsBadge}>
            <Text style={styles.statsLabel}>Total Students</Text>
            <Text style={styles.statsValue}>{batchStudents.length}</Text>
          </View>
        </View>
        <View style={styles.sectionHeader}>
          <Text style={Typography.h2}>Student List</Text>
          <Text style={styles.sessionCount}>{totalSessions} Sessions tracked</Text>
        </View>
        <View style={styles.studentList}>
          {studentsWithAttendance.map((student) => (
            <View key={student.id} style={styles.studentCard}>
              <View style={styles.studentMainInfo}>
                <View style={styles.avatar}><Text style={styles.avatarText}>{student.name.charAt(0)}</Text></View>
                <View>
                  <Text style={styles.studentName}>{student.name}</Text>
                  <Text style={styles.studentAge}>Age: {student.age}</Text>
                </View>
              </View>
              <View style={styles.attendanceInfo}>
                <Text style={styles.attendanceLabel}>Attendance</Text>
                <Text style={[styles.attendanceValue, { color: student.attendancePercent >= 75 ? Colors.green : Colors.red }]}>
                  {student.attendancePercent}%
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <Button title="Mark Attendance" onPress={() => router.push({ pathname: '/coach/attendance', params: { batchId: id } })} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.offWhite },
  content: { padding: Spacing.md, paddingBottom: 100 },
  backButton: { marginBottom: Spacing.md },
  backText: { ...Typography.body, color: Colors.red, fontWeight: '600' },
  batchHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
    backgroundColor: Colors.white, padding: Spacing.md, borderRadius: 12,
    marginBottom: Spacing.lg, borderBottomWidth: 3, borderBottomColor: Colors.red,
  },
  statsBadge: { alignItems: 'flex-end' },
  statsLabel: { ...Typography.body, fontSize: 10, color: Colors.grey, textTransform: 'uppercase' },
  statsValue: { ...Typography.h2, color: Colors.red },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
  sessionCount: { ...Typography.body, fontSize: 12, color: Colors.grey },
  studentList: { gap: Spacing.sm },
  studentCard: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: Colors.white, padding: Spacing.md, borderRadius: 8,
    borderWidth: 1, borderColor: Colors.gray[200],
  },
  studentMainInfo: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.black, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: Colors.white, fontWeight: 'bold', fontSize: 18 },
  studentName: { ...Typography.body, fontWeight: '600', color: Colors.black },
  studentAge: { ...Typography.body, fontSize: 12, color: Colors.grey },
  attendanceInfo: { alignItems: 'flex-end' },
  attendanceLabel: { ...Typography.body, fontSize: 10, color: Colors.grey, textTransform: 'uppercase' },
  attendanceValue: { ...Typography.body, fontWeight: '700', fontSize: 16 },
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0, padding: Spacing.md,
    backgroundColor: Colors.white, borderTopWidth: 1, borderTopColor: Colors.gray[200],
  },
  emptyCard: { padding: Spacing.xl, alignItems: 'center' },
  emptyState: { alignItems: 'center' },
  emptyIcon: { fontSize: 36 },
})
