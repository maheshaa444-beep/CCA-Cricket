import React, { useState, useCallback } from 'react'
import { View, Text, StyleSheet, Keyboard } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { LinearGradient } from 'expo-linear-gradient'
import { MotiView } from 'moti'
import { useRouter } from 'expo-router'
import { PitchBackground } from '../../components/auth/PitchBackground'
import { ForgotPasswordForm } from '../../components/auth/ForgotPasswordForm'
import { Toast } from '../../components/auth/Toast'
import { Colors, Spacing } from '../../theme'

export default function ForgotPasswordScreen() {
  const router = useRouter()
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [toastType, setToastType] = useState<'success' | 'error' | 'info'>(
    'info',
  )

  const handleBack = useCallback(() => {
    Keyboard.dismiss()
    router.back()
  }, [router])

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[Colors.black, Colors.red]}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <PitchBackground />

        <MotiView
          from={{ translateY: 100, opacity: 0 }}
          animate={{ translateY: 0, opacity: 1 }}
          transition={{ type: 'spring', damping: 20 } as any}
          style={styles.heroContent}
        >
          <View style={styles.logoContainer}>
            <View style={styles.logoBadge} />
            <Text style={styles.appName}>CCA CRICKET</Text>
            <Text style={styles.tagline}>Cricket Coaching Academy</Text>
          </View>
        </MotiView>
      </LinearGradient>

      <MotiView
        from={{ translateY: 50, opacity: 0 }}
        animate={{ translateY: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 20, delay: 200 } as any}
        style={styles.sheet}
      >
        <ForgotPasswordForm onBack={handleBack} />
      </MotiView>

      <Toast
        visible={showToast}
        message={toastMessage}
        type={toastType}
        onClose={() => setShowToast(false)}
        duration={3000}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  gradient: {
    flex: 1,
  },
  heroContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  logoContainer: {
    alignItems: 'center',
    gap: Spacing.md,
  },
  logoBadge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.white,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  appName: {
    fontSize: 42,
    fontFamily: 'BarlowCondensed_700Bold',
    color: Colors.white,
    letterSpacing: 3,
  },
  tagline: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: 'rgba(255,255,255,0.8)',
    letterSpacing: 1,
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: Colors.white,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
})
