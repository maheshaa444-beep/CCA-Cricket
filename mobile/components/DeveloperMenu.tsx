import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Switch,
  StyleSheet,
  ScrollView,
} from 'react-native'
import {
  getMockState,
  setMockState,
  subscribeMockState,
} from '../api/mockState'
import { Role } from '../types'
import { Colors } from '../theme'

export const DeveloperMenu = ({
  visible,
  onClose,
}: {
  visible: boolean
  onClose: () => void
}) => {
  const [state, setState] = useState(getMockState())

  useEffect(() => {
    return subscribeMockState(() => {
      setState(getMockState())
    })
  }, [])

  const handleRoleChange = (role: Role) => {
    setMockState({ role })
  }

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Developer Menu</Text>

          <ScrollView>
            <Text style={styles.sectionTitle}>User Role</Text>
            <View style={styles.row}>
              {(['parent', 'coach', 'admin'] as Role[]).map((r) => (
                <TouchableOpacity
                  key={r}
                  style={[
                    styles.roleButton,
                    state.role === r && styles.roleButtonActive,
                  ]}
                  onPress={() => handleRoleChange(r)}
                >
                  <Text
                    style={[
                      styles.roleText,
                      state.role === r && styles.roleTextActive,
                    ]}
                  >
                    {r.toUpperCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.sectionTitle}>API States</Text>

            <View style={styles.switchRow}>
              <Text style={styles.label}>Force Error State</Text>
              <Switch
                value={state.forceError}
                onValueChange={(val) => setMockState({ forceError: val })}
              />
            </View>

            <View style={styles.switchRow}>
              <Text style={styles.label}>Force Empty State</Text>
              <Switch
                value={state.forceEmpty}
                onValueChange={(val) => setMockState({ forceEmpty: val })}
              />
            </View>

            <View style={styles.switchRow}>
              <Text style={styles.label}>Force Offline</Text>
              <Switch
                value={state.isOffline}
                onValueChange={(val) => setMockState({ isOffline: val })}
              />
            </View>
          </ScrollView>

          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  container: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 20,
    maxHeight: '80%',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 15,
    marginBottom: 10,
    color: Colors.gray[800],
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  roleButton: {
    flex: 1,
    padding: 10,
    borderWidth: 1,
    borderColor: Colors.gray[300],
    borderRadius: 6,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  roleButtonActive: {
    backgroundColor: Colors.red,
    borderColor: Colors.red,
  },
  roleText: {
    color: Colors.gray[800],
    fontWeight: '500',
  },
  roleTextActive: {
    color: Colors.white,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[200],
  },
  label: {
    fontSize: 14,
    color: Colors.gray[700],
  },
  closeButton: {
    marginTop: 20,
    backgroundColor: Colors.black,
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  closeText: {
    color: Colors.white,
    fontWeight: 'bold',
  },
})
