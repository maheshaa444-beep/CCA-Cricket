import { View, Text, StyleSheet } from 'react-native'

export default function CheckinScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Check-in coming soon</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 16 },
})
