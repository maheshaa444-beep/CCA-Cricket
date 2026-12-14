import { useEffect, useState } from 'react'
import { View, Image, StyleSheet } from 'react-native'
import { useRouter } from 'expo-router'
import { CricketBall } from '../components/splash/CricketBall'
import { useAuth } from '../hooks/useAuth'
import { useFirstLaunch } from '../hooks/useFirstLaunch'
import { Colors } from '../theme'

export default function Splash() {
  const router = useRouter()
  const { isAuthenticated, isLoading } = useAuth()
  const { isFirstLaunch, isLoading: isFirstLaunchLoading } = useFirstLaunch()
  const [timeUp, setTimeUp] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setTimeUp(true), 1800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!timeUp || isLoading || isFirstLaunchLoading) return
    if (isAuthenticated) router.replace('/(tabs)/parent/home')
    else if (isFirstLaunch) router.replace('/(onboarding)/welcome')
    else router.replace('/(auth)/login')
  }, [
    timeUp,
    isLoading,
    isFirstLaunchLoading,
    isAuthenticated,
    isFirstLaunch,
    router,
  ])

  return (
    <View style={styles.container}>
      <View style={styles.logoBox}>
        <Image
          source={require('../assets/logo.png')}
          resizeMode="contain"
          style={{ width: 260, height: 133 }}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoBox: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleContainer: { marginTop: 24, alignItems: 'center' },
  titleText: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 42,
    color: Colors.white,
    letterSpacing: 3,
  },
  subtitleText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    letterSpacing: 1,
    marginTop: 4,
  },
})