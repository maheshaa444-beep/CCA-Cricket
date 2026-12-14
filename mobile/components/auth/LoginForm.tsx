import React, { useState, useCallback, useRef, useEffect } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
  Keyboard,
} from 'react-native'
import { Mail, Lock, Check } from 'lucide-react-native'
import { useReducedMotion } from 'react-native-reanimated'
import { Input } from './Input'
import { Toast } from './Toast'
import { Colors, Spacing } from '../../theme'

interface LoginFormProps {
  onLogin: (
    email: string,
    password: string,
  ) => Promise<{ success: boolean; error?: string }>
  onForgotPassword: () => void
  onBiometricLogin: () => Promise<void>
  biometricEnabled: boolean
  biometricType: string
  loading?: boolean
}

export const LoginForm = ({
  onLogin,
  onForgotPassword,
  onBiometricLogin,
  biometricEnabled,
  biometricType,
  loading = false,
}: LoginFormProps) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [toastType, setToastType] = useState<'error' | 'success'>('error')
  const [failedAttempts, setFailedAttempts] = useState(0)
  const [lockout, setLockout] = useState(false)
  const [lockoutTime, setLockoutTime] = useState(0)
  const [successAnimation, setSuccessAnimation] = useState(false)

  const shakeAnim = useRef(new Animated.Value(0)).current
  const checkAnim = useRef(new Animated.Value(0)).current
  const checkScale = useRef(new Animated.Value(0)).current

  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (lockout && lockoutTime > 0) {
      const timer = setInterval(() => {
        setLockoutTime((prev) => {
          if (prev <= 1) {
            clearInterval(timer)
            setLockout(false)
            setFailedAttempts(0)
            return 0
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [lockout, lockoutTime])

  const validateEmail = (value: string) => {
    if (!value) return 'Email or phone is required'
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phoneRegex = /^\+?[\d\s-]{10,}$/
    if (!emailRegex.test(value) && !phoneRegex.test(value)) {
      return 'Enter a valid email or phone number'
    }
    return ''
  }

  const validatePassword = (value: string) => {
    if (!value) return 'Password is required'
    if (value.length < 6) return 'Password must be at least 6 characters'
    return ''
  }

  const handleEmailChange = useCallback((text: string) => {
    setEmail(text)
    const error = validateEmail(text)
    setEmailError(error)
  }, [])

  const handlePasswordChange = useCallback((text: string) => {
    setPassword(text)
    const error = validatePassword(text)
    setPasswordError(error)
  }, [])

  const triggerShake = useCallback(() => {
    if (reducedMotion) return
    Animated.sequence([
      Animated.timing(shakeAnim, {
        toValue: -10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 0,
        duration: 50,
        useNativeDriver: true,
      }),
    ]).start()
  }, [shakeAnim, reducedMotion])

  const triggerSuccess = useCallback(() => {
    setSuccessAnimation(true)
    if (reducedMotion) {
      checkAnim.setValue(1)
      checkScale.setValue(1)
      return
    }
    Animated.parallel([
      Animated.timing(checkScale, {
        toValue: 1.2,
        duration: 200,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),
      Animated.timing(checkAnim, {
        toValue: 1,
        duration: 300,
        delay: 100,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start()
  }, [checkAnim, checkScale, reducedMotion])

  const handleSubmit = async () => {
    Keyboard.dismiss()

    const emailErr = validateEmail(email)
    const passwordErr = validatePassword(password)

    if (emailErr || passwordErr) {
      setEmailError(emailErr)
      setPasswordError(passwordErr)
      triggerShake()
      return
    }

    const result = await onLogin(email, password)

    if (!result.success) {
      const newAttempts = failedAttempts + 1
      setFailedAttempts(newAttempts)
      triggerShake()
      setToastMessage(result.error || 'Login failed')
      setToastType('error')
      setShowToast(true)

      if (newAttempts >= 3) {
        setLockout(true)
        setLockoutTime(30)
      }
    } else {
      setToastMessage('Login successful!')
      setToastType('success')
      setShowToast(true)
      triggerSuccess()
    }
  }

  const handleBiometricLogin = async () => {
    Keyboard.dismiss()
    await onBiometricLogin()
  }

  const shakeStyle = {
    transform: [{ translateX: shakeAnim }],
  }

  return (
    <View style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to your CCA Cricket account</Text>

        <View style={styles.inputs}>
          <Input
            label="Email or Phone"
            placeholder="Enter your email or phone"
            value={email}
            onChangeText={handleEmailChange}
            error={emailError}
            icon={<Mail size={20} color={Colors.gray[500]} />}
            autoCapitalize="none"
            autoCompleteType="email"
            editable={!lockout}
          />
          <Input
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChangeText={handlePasswordChange}
            error={passwordError}
            secureTextEntry
            showToggle
            icon={<Lock size={20} color={Colors.gray[500]} />}
            autoCompleteType="password"
            editable={!lockout}
          />
        </View>

        <TouchableOpacity
          style={styles.forgotPassword}
          onPress={onForgotPassword}
          disabled={lockout}
        >
          <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
        </TouchableOpacity>

        <Animated.View style={[styles.buttonWrapper, shakeStyle]}>
          <TouchableOpacity
            style={[
              styles.loginButton,
              lockout && styles.loginButtonDisabled,
              successAnimation && styles.loginButtonSuccess,
            ]}
            onPress={handleSubmit}
            disabled={lockout || loading || successAnimation}
            activeOpacity={0.9}
          >
            {successAnimation ? (
              <Animated.View
                style={[
                  styles.checkContainer,
                  {
                    transform: [{ scale: checkScale }],
                    opacity: checkAnim,
                  },
                ]}
              >
                <Check size={28} color={Colors.white} />
              </Animated.View>
            ) : (
              <Text
                style={[
                  styles.loginButtonText,
                  lockout && styles.loginButtonTextDisabled,
                ]}
              >
                {lockout
                  ? `Locked (${lockoutTime}s)`
                  : loading
                    ? 'Signing in...'
                    : 'Sign In'}
              </Text>
            )}
          </TouchableOpacity>
        </Animated.View>

        {biometricEnabled && (
          <TouchableOpacity
            style={styles.biometricButton}
            onPress={handleBiometricLogin}
            disabled={loading}
            activeOpacity={0.8}
          >
            <Text style={styles.biometricButtonText}>
              Sign in with {biometricType}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <Toast
        visible={showToast}
        message={toastMessage}
        type={toastType}
        onClose={() => setShowToast(false)}
        duration={4000}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xl,
    backgroundColor: Colors.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  form: {
    flex: 1,
    gap: Spacing.lg,
  },
  title: {
    fontSize: 28,
    fontFamily: 'BarlowCondensed_700Bold',
    color: Colors.gray[900],
    textAlign: 'center',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: Colors.gray[600],
    textAlign: 'center',
  },
  inputs: {
    gap: Spacing.md,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
  },
  forgotPasswordText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.red,
  },
  buttonWrapper: {
    marginTop: Spacing.sm,
  },
  loginButton: {
    backgroundColor: Colors.black,
    borderRadius: 14,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
  },
  loginButtonDisabled: {
    backgroundColor: Colors.gray[300],
  },
  loginButtonSuccess: {
    backgroundColor: Colors.green,
  },
  loginButtonText: {
    fontSize: 17,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.white,
    letterSpacing: 0.5,
  },
  loginButtonTextDisabled: {
    color: Colors.gray[500],
  },
  checkContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  biometricButton: {
    borderWidth: 1,
    borderColor: Colors.gray[300],
    borderRadius: 14,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  biometricButtonText: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.gray[700],
  },
})
