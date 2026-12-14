import React, { useState, useCallback, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { LinearGradient } from 'expo-linear-gradient'
import { MotiView } from 'moti'
import { useRouter } from 'expo-router'
import { Image } from 'react-native'
import { PitchBackground } from '../../components/auth/PitchBackground'
import { Toast } from '../../components/auth/Toast'
import { useAuth } from '../../hooks/useAuth'
import {
  authenticateBiometric,
  hasBiometricHardware,
  isBiometricEnrolled,
  getSupportedAuthTypes,
  getBiometricTypeLabel,
} from '../../utils/biometric'
import { Colors, Spacing } from '../../theme'

export default function LoginScreen() {
  const router = useRouter()
  const { login, isLoading: authLoading, biometricEnabled } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [biometricType, setBiometricType] = useState('Face ID')
  const [biometricAvailable, setBiometricAvailable] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [toastType, setToastType] = useState<'success' | 'error' | 'info'>(
    'info',
  )

  useEffect(() => {
    let cancelled = false

    async function checkBiometricAvailability() {
      const hardware = await hasBiometricHardware()
      const enrolled = hardware && (await isBiometricEnrolled())
      if (cancelled) return
      if (enrolled) {
        const types = await getSupportedAuthTypes()
        if (cancelled) return
        setBiometricType(getBiometricTypeLabel(types))
      }
      if (!cancelled) {
        setBiometricAvailable(enrolled)
      }
    }

    checkBiometricAvailability()
    return () => {
      cancelled = true
    }
  }, [])

  const handleLogin = useCallback(async () => {
    const result = await login(email, password)
    if (!result.success) {
      setToastMessage(result.error || 'Login failed')
      setToastType('error')
      setShowToast(true)
      return
    }
    if (result.role === 'coach') {
      router.replace('/(tabs)/coach/dashboard')
    } else {
      router.replace('/(tabs)/parent/home')
    }
  }, [login, email, password, router])

  const handleBiometricLogin = useCallback(async () => {
    const { success, error } = await authenticateBiometric()
    if (!success && error && error !== 'user_cancel') {
      setToastMessage('Biometric authentication failed. Please try again.')
      setToastType('error')
      setShowToast(true)
    }
  }, [])

  if (authLoading) {
    return (
      <View style={styles.loadingContainer}>
        <LinearGradient
          colors={[Colors.black, Colors.red]}
          style={styles.loadingGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
      </View>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.kav}
        behavior="padding"
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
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
                <View style={styles.logoBox}>
                  <Image
                    source={require('../../assets/logo.png')}
                    resizeMode="contain"
                    style={{ width: 260, height: 133 }}
                  />
                </View>
              </View>
            </MotiView>
          </LinearGradient>

          <View style={styles.sheet}>
            <View style={styles.field}>
              <Text style={styles.label}>Email or phone</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                style={styles.input}
              />
            </View>
            <View style={styles.field}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                style={styles.input}
              />
            </View>
            <View style={styles.loginButton} onTouchEnd={handleLogin}>
              <Text style={styles.loginButtonText}>Login</Text>
            </View>
            {biometricEnabled && biometricAvailable && (
              <View style={styles.biometric} onTouchEnd={handleBiometricLogin}>
                <Text style={styles.biometricText}>{biometricType}</Text>
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Toast
        visible={showToast}
        message={toastMessage}
        type={toastType}
        onClose={() => setShowToast(false)}
        duration={4000}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  kav: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  loadingContainer: {
    flex: 1,
  },
  loadingGradient: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    minHeight: 320,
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
  logoBox: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheet: {
    backgroundColor: Colors.white,
    padding: Spacing.xl,
    gap: Spacing.md,
  },
  field: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    color: Colors.black,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  loginButton: {
    backgroundColor: Colors.red,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  loginButtonText: {
    color: Colors.white,
    fontWeight: '700',
  },
  biometric: {
    alignItems: 'center',
    padding: 12,
  },
  biometricText: {
    color: Colors.black,
  },
})
