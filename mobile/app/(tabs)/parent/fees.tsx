import React from 'react'
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native'
import { useAuth } from '../../../hooks/useAuth'
import { mockInvoices, mockStudents } from '../../../mocks/data'
import { Colors, Spacing } from '../../../theme'

export default function FeesScreen() {
  const { user } = useAuth()
  const parentId = user?.id ?? 'p1'

  const invoices = mockInvoices.filter((i) => i.parentId === parentId)

  const totalDue = invoices
    .filter((i) => i.status !== 'paid')
    .reduce((sum, i) => sum + i.amount, 0)

  const childNameFor = (invoiceId: string): string => {
    const children = mockStudents.filter((s) => s.parentId === parentId)
    // Use first child name for simplicity (single-child households common)
    return children.length > 0 ? children[0].name : 'Child'
  }

  const formatDueDate = (iso: string): string => {
    const d = new Date(`${iso}T00:00:00`)
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  const statusLabel = (status: string): string => {
    if (status === 'paid') return 'Paid'
    if (status === 'unpaid') return 'Due'
    if (status === 'overdue') return 'Overdue'
    return status
  }

  const statusColor = (status: string): string => {
    if (status === 'paid') return Colors.green
    if (status === 'unpaid') return Colors.amber
    if (status === 'overdue') return Colors.red
    return Colors.grey
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={[styles.title]}>Fees</Text>

      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>Total Due</Text>
        <Text style={styles.totalAmount}>₹{totalDue.toLocaleString()}</Text>
      </View>

      <View style={styles.list}>
        {invoices.map((invoice) => (
          <View key={invoice.id} style={styles.invoiceCard}>
            <View style={styles.invoiceRow}>
              <Text style={styles.childName}>{childNameFor(invoice.id)}</Text>
              <Text style={styles.month}>
                {new Date(`${invoice.dueDate}T00:00:00`).toLocaleDateString(
                  'en-IN',
                  { month: 'long', year: 'numeric' },
                )}
              </Text>
            </View>
            <View style={styles.invoiceRow}>
              <Text style={styles.amount}>₹{invoice.amount.toLocaleString()}</Text>
              <Text style={styles.dueDate}>
                Due: {formatDueDate(invoice.dueDate)}
              </Text>
            </View>
            <View style={styles.statusRow}>
              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: statusColor(invoice.status) },
                ]}
              >
                <Text style={styles.statusText}>
                  {statusLabel(invoice.status)}
                </Text>
              </View>
            </View>
          </View>
        ))}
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
  title: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 28,
    color: Colors.black,
    marginBottom: Spacing.sm,
  },
  totalCard: {
    backgroundColor: Colors.red,
    borderRadius: 16,
    padding: Spacing.lg,
    gap: Spacing.xs,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  totalLabel: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.white,
    opacity: 0.9,
    letterSpacing: 0.5,
  },
  totalAmount: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 40,
    color: Colors.white,
  },
  list: {
    gap: Spacing.md,
  },
  invoiceCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: Spacing.md,
    gap: Spacing.sm,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: Colors.gray[200],
  },
  invoiceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  childName: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.black,
  },
  month: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: Colors.grey,
  },
  amount: {
    fontSize: 20,
    fontFamily: 'BarlowCondensed_700Bold',
    color: Colors.black,
  },
  dueDate: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    color: Colors.grey,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  statusBadge: {
    borderRadius: 20,
    paddingHorizontal: Spacing.md,
    paddingVertical: 2,
  },
  statusText: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.white,
  },
})
