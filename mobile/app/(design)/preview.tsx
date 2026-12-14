import React, { useState } from 'react'
import {
  StyleSheet,
  ScrollView,
  View,
  Text,
  Switch,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
  useFonts,
  BarlowCondensed_700Bold,
} from '@expo-google-fonts/barlow-condensed'
import {
  Chip,
  Button,
  Input,
  Avatar,
  Badge,
  Card,
  Skeleton,
  BottomSheet,
} from '../../components/ui'
import { Colors, Spacing } from '../../theme'

export default function DesignPreviewScreen() {
  const [darkMode, setDarkMode] = useState(false)
  const [sheetVisible, setSheetVisible] = useState(false)

  const [fontsLoaded] = useFonts({
    BarlowCondensed_700Bold,
  })

  if (!fontsLoaded) {
    return null
  }

  return (
    <SafeAreaView style={[styles.container, darkMode && styles.darkContainer]}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Theme Toggle */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Theme</Text>
          <View style={styles.row}>
            <Text>Light</Text>
            <Switch value={darkMode} onValueChange={setDarkMode} />
            <Text>Dark</Text>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Buttons</Text>
          <View style={styles.grid}>
            <Button title="Primary" variant="primary" onPress={() => {}} />
            <Button title="Secondary" variant="secondary" onPress={() => {}} />
            <Button title="Text" variant="text" onPress={() => {}} />
          </View>
        </View>

        {/* Inputs */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Inputs</Text>
          <Input placeholder="Standard input" label="Label" />
          <Input
            placeholder="Password input"
            label="Password"
            secureTextEntry
            toggleSecureTextEntry
            error="Error message"
          />
          <Input placeholder="Disabled input" disabled />
        </View>

        {/* Cards */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cards</Text>
          <Card style={styles.card}>
            <Text>Base Card</Text>
          </Card>
        </View>

        {/* Chips & Badges */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Chips & Badges</Text>
          <View style={styles.row}>
            <Chip variant="filter" label="Filter" selected onPress={() => {}} />
            <Chip variant="filter" label="All" onPress={() => {}} />
          </View>
          <View style={styles.row}>
            <Badge>Paid</Badge>
            <Badge variant="warning">Overdue</Badge>
            <Badge variant="error">Cancelled</Badge>
            <Badge variant="info">Pending</Badge>
          </View>
        </View>

        {/* Avatar */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Avatar</Text>
          <View style={styles.row}>
            <Avatar name="John Doe" size="lg" />
            <Avatar
              size="md"
              source={{ uri: 'https://via.placeholder.com/150' }}
            />
            <Avatar size="sm" name="Jane" />
          </View>
        </View>

        {/* Skeleton */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skeleton</Text>
          <Skeleton variant="text" width={200} />
          <Skeleton variant="card" />
        </View>

        {/* BottomSheet */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Bottom Sheet</Text>
          <Button title="Open Sheet" onPress={() => setSheetVisible(true)} />
          <BottomSheet
            onClose={() => setSheetVisible(false)}
          >
            <Text>Content from sheet</Text>
          </BottomSheet>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.offWhite,
  },
  darkContainer: {
    backgroundColor: Colors.black,
  },
  content: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  section: {
    gap: Spacing.md,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'BarlowCondensed_700Bold',
    color: Colors.black,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    alignItems: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  card: {
    padding: Spacing.lg,
  },
})
