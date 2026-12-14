import React, { useState } from 'react'
import { View, StyleSheet, Text, TouchableOpacity, FlatList } from 'react-native'
import { useLocalSearchParams, router } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useAuth } from '../../hooks/useAuth'
import { useRole } from '../../hooks/useRole'
import { mockBatches, mockStudents } from '../../mocks/data'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Colors, Spacing, Typography } from '../../theme'

type AttendanceStatus = 'present' | 'absent' | 'late'

const STATUS_COLORS = {
  present: Colors.green,
  absent: Colors.red,
  late: Colors.amber,
}

export default function AttendanceScreen() {
  const { batchId, date } = useLocalSearchParams<{ batchId?: string; date?: string }>()
  const insets = useSafeAreaInsets()
  const { isAuthenticated, isLoading } = useAuth()
  const role = useRole()

  if (isLoading) return null
  if (!isAuthenticated || role !== 'coach') {
    router.replace('/login')
    return null
  }

  const batch = mockBatches.find((b) => b.id === batchId)
  const sessionDate = date || new Date().toISOString().split('T')[0]
  const sessionStudents = mockStudents.filter((s) => s.batchId === batchId)

  const [attendanceStates, setAttendanceStates] = useState<Record<string, AttendanceStatus>>({})
  const [savedMessage, setSavedMessage] = useState<string | null>(null)

  const handleAttendanceChange = (studentId: string, status: AttendanceStatus) => {
    setAttendanceStates((prev) => ({ ...prev, [studentId]: status }))
    setSavedMessage(null)
  }

  const handleMarkAllPresent = () => {
    const nextStates: Record<string, AttendanceStatus> = {}
    sessionStudents.forEach((student) => { nextStates[student.id] = 'present' })
    setAttendanceStates(nextStates)
    setSavedMessage(null)
  }

  const handleSave = () => { setSavedMessage('Attendance saved') }

  const counts = sessionStudents.reduce(
    (acc, student) => {
      const status = attendanceStates[student.id]
      if (status === 'present') acc.present += 1
      else if (status === 'absent') acc.absent += 1
      else if (status === 'late') acc.late += 1
      return acc
    },
    { present: 0, absent: 0, late: 0 },
  )

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>
      <Card style={styles.headerCard}>
        <Text style={[Typography.h1, { color: Colors.black }]}>{batch?.name || 'Batch'}</Text>
        <Text style={[Typography.body, { color: Colors.grey, marginTop: Spacing.xs }]}>Session Date: {sessionDate}</Text>
      </Card>

      <TouchableOpacity
        style={[styles.markAllButton, sessionStudents.length === 0 && styles.markAllButtonDisabled]}
        onPress={handleMarkAllPresent}
        disabled={sessionStudents.length === 0}
        activeOpacity={0.8}
      >
        <Text style={styles.markAllButtonText}>Mark all present</Text>
      </TouchableOpacity>

      <FlatList
        data={sessionStudents}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item: student }) => (
          <View style={styles.studentCard}>
            <View style={styles.studentInfo}>
              <View style={styles.avatar}><Text style={styles.avatarText}>{student.name.charAt(0)}</Text></View>
              <View>
                <Text style={styles.studentName}>{student.name}</Text>
                <Text style={styles.studentAge}>Age: {student.age}</Text>
              </View>
            </View>
            <View style={styles.statusButtons}>
              {(['present', 'absent', 'late'] as const).map((status) => {
                const isSelected = attendanceStates[student.id] === status
                return (
                  <TouchableOpacity
                    key={status}
                    style={[styles.statusButton, { backgroundColor: STATUS_COLORS[status] }, isSelected && styles.statusButtonSelected]}
                    onPress={() => handleAttendanceChange(student.id, status)}
                  >
                    <Text style={[styles.statusButtonText, { color: status === 'absent' ? Colors.white : Colors.black }]}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </Text>
                  </TouchableOpacity>
                )
              })}
            </View>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.countsRow}>
          <Text style={styles.countText}>Present: {counts.present}</Text>
          <Text style={styles.countText}>Absent: {counts.absent}</Text>
          <Text style={styles.countText}>Late: {counts.late}</Text>
        </View>
        <Button title="Save Attendance" onPress={handleSave} fullWidth size="lg" />
        {savedMessage ? <Text style={styles.savedText}>{savedMessage}</Text> : null}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.offWhite, padding: Spacing.md },
  backButton: { marginBottom: Spacing.md },
  backText: { ...Typography.body, color: Colors.red, fontWeight: '600' },
  headerCard: { padding: Spacing.lg, marginBottom: Spacing.md, borderLeftWidth: 4, borderLeftColor: Colors.red },
  markAllButton: { backgroundColor: Colors.red, borderRadius: 12, paddingVertical: Spacing.md, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.md },
  markAllButtonDisabled: { opacity: 0.5 },
  markAllButtonText: { color: Colors.green, fontFamily: 'BarlowCondensed_600SemiBold', fontSize: 16, fontWeight: '600', letterSpacing: 0.5 },
  listContent: { paddingBottom: 120 },
  studentCard: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: Colors.white, padding: Spacing.md, borderRadius: 8,
    marginBottom: Spacing.sm, borderWidth: 1, borderColor: Colors.gray[200],
  },
  studentInfo: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, flex: 1 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.black, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: Colors.white, fontWeight: 'bold', fontSize: 18 },
  studentName: { ...Typography.body, fontWeight: '600', color: Colors.black },
  studentAge: { ...Typography.body, fontSize: 12, color: Colors.grey },
  statusButtons: { flexDirection: 'row', gap: Spacing.xs },
  statusButton: { minWidth: 72, paddingVertical: Spacing.sm, paddingHorizontal: Spacing.sm, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  statusButtonSelected: { borderWidth: 3, borderColor: Colors.black },
  statusButtonText: { fontSize: 13, fontWeight: 'bold', fontFamily: 'Inter_600SemiBold' },
  footer: { marginTop: Spacing.md, paddingVertical: Spacing.md, gap: Spacing.sm },
  countsRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: Spacing.md },
  countText: { ...Typography.body, fontWeight: '600', color: Colors.black },
  savedText: { textAlign: 'center', color: Colors.green, fontWeight: '600', fontSize: 14, marginTop: Spacing.sm },
})
