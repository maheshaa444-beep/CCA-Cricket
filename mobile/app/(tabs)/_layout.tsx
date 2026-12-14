import { Tabs, Redirect } from 'expo-router'
import { CustomTabBar } from '../../components/tabs/CustomTabBar'
import { useAuth } from '../../hooks/useAuth'
import { useRole } from '../../hooks/useRole'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export default function TabsLayout() {
  const insets = useSafeAreaInsets()
  const role = useRole()
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return null
  }

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />
  }

  if (role === 'coach') {
    return (
      <Tabs
        tabBar={(props) => <CustomTabBar {...props} />}
        screenOptions={{ headerShown: false, sceneStyle: { paddingTop: insets.top } }}
      >
        <Tabs.Screen name="coach/dashboard" options={{ title: 'Home' }} />
        <Tabs.Screen name="coach/batches" options={{ title: 'Roster' }} />
        <Tabs.Screen name="coach/checkin" options={{ title: 'Check-in' }} />
        <Tabs.Screen name="coach/events" options={{ title: 'Events' }} />
        <Tabs.Screen name="coach/profile" options={{ title: 'Profile' }} />
      </Tabs>
    )
  }

  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { paddingTop: insets.top } }}
    >
      <Tabs.Screen name="parent/home" options={{ title: 'Home' }} />
      <Tabs.Screen name="parent/schedule" options={{ title: 'Schedule' }} />
      <Tabs.Screen name="parent/matches" options={{ title: 'Matches' }} />
      <Tabs.Screen name="parent/fees" options={{ title: 'Fees' }} />
      <Tabs.Screen name="parent/profile" options={{ title: 'Profile' }} />
    </Tabs>
  )
}
