import { Redirect } from 'expo-router'
import { useAuth } from '../hooks/useAuth'
import { useFirstLaunch } from '../hooks/useFirstLaunch'

export default function Index() {
  const { isAuthenticated, isLoading, user } = useAuth()
  const { isFirstLaunch, isLoading: isFirstLaunchLoading } = useFirstLaunch()

  if (isLoading || isFirstLaunchLoading) {
    return <Redirect href="/splash" />
  }

  if (isAuthenticated) {
    return (
      <Redirect
        href={user?.role === 'coach' ? '/(tabs)/coach/dashboard' : '/(tabs)/parent/home'}
      />
    )
  }

  if (isFirstLaunch) {
    return <Redirect href="/(onboarding)/welcome" />
  }

  return <Redirect href="/(auth)/login" />
}
