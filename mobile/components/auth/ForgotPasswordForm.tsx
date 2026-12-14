import React, { useState, useCallback, useEffect } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
} from 'react-native'
import { ArrowLeft, Mail, Smartphone, CheckCircle } from 'lucide-react-native'
import { Input } from './Input'
import { OTPInput } from './OTPInput'
import { Chip } from './Chip'
import { Toast } from './Toast'
import { Colors, Spacing } from '../../theme'

interface ForgotPasswordFormProps {
  onBack: () => void
  loading?: boolean
}

type ContactMethod = 'email' | 'phone'

const MOCK_OTP = '123456'

export const ForgotPasswordForm = ({
  onBack,
  loading = false,
}: ForgotPasswordFormProps) => {
  const [step, setStep] = useState<'contact' | 'otp' | 'password'>('contact')
  const [contactMethod, setContactMethod] = useState<ContactMethod>('email')
  const [contactValue, setContactValue] = useState('')
  const [contactError, setContactError] = useState('')
  const [otp, setOtp] = useState('')
  const [otpError, setOtpError] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [confirmError, setConfirmError] = useState('')
  const [resendTime, setResendTime] = useState(0)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [toastType, setToastType] = useState<'success' | 'error' | 'info'>(
    'info',
  )
  const [passwordStrength, setPasswordStrength] = useState<
    'weak' | 'medium' | 'strong'
  >('weak')

  const validateContact = (value: string) => {
    if (!value)
      return `${contactMethod === 'email' ? 'Email' : 'Phone'} is required`
    if (contactMethod === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(value)) return 'Enter a valid email address'
    } else {
      const phoneRegex = /^\+?[\d\s-]{10,}$/
      if (!phoneRegex.test(value)) return 'Enter a valid phone number'
    }
    return ''
  }

  const calculatePasswordStrength = (
    password: string,
  ): 'weak' | 'medium' | 'strong' => {
    let score = 0
    if (password.length >= 8) score++
    if (password.length >= 12) score++
    if (/[A-Z]/.test(password)) score++
    if (/[a-z]/.test(password)) score++
    if (/[0-9]/.test(password)) score++
    if (/[^A-Za-z0-9]/.test(password)) score++
    if (score <= 2) return 'weak'
    if (score <= 4) return 'medium'
    return 'strong'
  }

  const validatePassword = (value: string) => {
    if (!value) return 'Password is required'
    if (value.length < 8) return 'Password must be at least 8 characters'
    if (!/[A-Z]/.test(value))
      return 'Must contain at least one uppercase letter'
    if (!/[a-z]/.test(value))
      return 'Must contain at least one lowercase letter'
    if (!/[0-9]/.test(value)) return 'Must contain at least one number'
    return ''
  }

  const validateConfirmPassword = (value: string) => {
    if (!value) return 'Please confirm your password'
    if (value !== newPassword) return 'Passwords do not match'
    return ''
  }

  useEffect(() => {
    const strength = calculatePasswordStrength(newPassword)
    setPasswordStrength(strength)
  }, [newPassword])

  useEffect(() => {
    if (resendTime > 0) {
      const timer = setInterval(() => {
        setResendTime((prev) => {
          if (prev <= 1) return 0
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [resendTime])

  const handleContactSubmit = async () => {
    Keyboard.dismiss()
    const error = validateContact(contactValue)
    if (error) {
      setContactError(error)
      return
    }

    setStep('otp')
    setResendTime(60)
    setToastMessage(
      `${contactMethod === 'email' ? 'Email' : 'SMS'} sent with 6-digit code`,
    )
    setToastType('info')
    setShowToast(true)
  }

  const handleOtpComplete = (value: string) => {
    if (value === MOCK_OTP) {
      setOtpError('')
      setStep('password')
      setToastMessage('Code verified successfully')
      setToastType('success')
      setShowToast(true)
    } else {
      setOtpError('Invalid code. Please try again.')
    }
  }

  const handleOtpChange = (value: string) => {
    setOtp(value)
    if (value.length === 6 && value !== MOCK_OTP) {
      setOtpError('Invalid code. Please try again.')
    } else if (value.length < 6) {
      setOtpError('')
    }
  }

  const handleResend = () => {
    if (resendTime > 0) return
    setResendTime(60)
    setToastMessage('New code sent')
    setToastType('info')
    setShowToast(true)
  }

  const handlePasswordSubmit = async () => {
    Keyboard.dismiss()
    const pwdError = validatePassword(newPassword)
    const confirmErr = validateConfirmPassword(confirmPassword)

    if (pwdError || confirmErr) {
      setPasswordError(pwdError)
      setConfirmError(confirmErr)
      return
    }

    setToastMessage('Password reset successful! Redirecting to login...')
    setToastType('success')
    setShowToast(true)

    setTimeout(() => {
      onBack()
    }, 2000)
  }

  const handleContactChange = (text: string) => {
    setContactValue(text)
    const error = validateContact(text)
    setContactError(error)
  }

  const handlePasswordChange = (text: string) => {
    setNewPassword(text)
    const error = validatePassword(text)
    setPasswordError(error)
  }

  const handleConfirmChange = (text: string) => {
    setConfirmPassword(text)
    const error = validateConfirmPassword(text)
    setConfirmError(error)
  }

  const strengthColors = {
    weak: Colors.red,
    medium: Colors.amber,
    strong: Colors.green,
  }

  const strengthLabels = {
    weak: 'Weak',
    medium: 'Medium',
    strong: 'Strong',
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={onBack}
        activeOpacity={0.7}
      >
        <ArrowLeft size={24} color={Colors.gray[700]} />
      </TouchableOpacity>

      <View style={styles.form}>
        <Text style={styles.title}>Reset Password</Text>
        <Text style={styles.subtitle}>
          {step === 'contact'
            ? 'Enter your email or phone to receive a reset code'
            : step === 'otp'
              ? 'Enter the 6-digit code sent to your contact method'
              : 'Create a new password for your account'}
        </Text>

        {step === 'contact' && (
          <View style={styles.stepContent}>
            <View style={styles.chipGroup}>
              <Chip
                label="Email"
                selected={contactMethod === 'email'}
                onPress={() => {
                  setContactMethod('email')
                  setContactValue('')
                  setContactError('')
                }}
                icon={
                  <Mail
                    size={18}
                    color={
                      contactMethod === 'email' ? Colors.red : Colors.gray[500]
                    }
                  />
                }
              />
              <Chip
                label="Phone"
                selected={contactMethod === 'phone'}
                onPress={() => {
                  setContactMethod('phone')
                  setContactValue('')
                  setContactError('')
                }}
                icon={
                  <Smartphone
                    size={18}
                    color={
                      contactMethod === 'phone' ? Colors.red : Colors.gray[500]
                    }
                  />
                }
              />
            </View>

            <Input
              label={
                contactMethod === 'email' ? 'Email Address' : 'Phone Number'
              }
              placeholder={
                contactMethod === 'email'
                  ? 'you@example.com'
                  : '+1 (555) 000-0000'
              }
              value={contactValue}
              onChangeText={handleContactChange}
              error={contactError}
              icon={
                contactMethod === 'email' ? (
                  <Mail size={20} color={Colors.gray[500]} />
                ) : (
                  <Smartphone size={20} color={Colors.gray[500]} />
                )
              }
              autoCapitalize="none"
              keyboardType={
                contactMethod === 'email' ? 'email-address' : 'phone-pad'
              }
              autoCompleteType={contactMethod === 'email' ? 'email' : 'tel'}
              editable={!loading}
            />

            <TouchableOpacity
              style={styles.nextButton}
              onPress={handleContactSubmit}
              disabled={loading || !!contactError || !contactValue}
              activeOpacity={0.9}
            >
              <Text
                style={[
                  styles.nextButtonText,
                  (loading || !!contactError || !contactValue) &&
                    styles.nextButtonTextDisabled,
                ]}
              >
                {loading ? 'Sending...' : 'Send Code'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 'otp' && (
          <View style={styles.stepContent}>
            <OTPInput
              length={6}
              value={otp}
              onChange={handleOtpChange}
              error={otpError}
              autoFocus
              disabled={loading}
            />

            <TouchableOpacity
              style={styles.resendButton}
              onPress={handleResend}
              disabled={resendTime > 0 || loading}
            >
              <Text
                style={[
                  styles.resendText,
                  resendTime > 0 && styles.resendTextDisabled,
                ]}
              >
                {resendTime > 0 ? `Resend in ${resendTime}s` : 'Resend Code'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.nextButton}
              onPress={() => handleOtpComplete(otp)}
              disabled={loading || otp.length !== 6 || !!otpError}
              activeOpacity={0.9}
            >
              <Text
                style={[
                  styles.nextButtonText,
                  (loading || otp.length !== 6 || !!otpError) &&
                    styles.nextButtonTextDisabled,
                ]}
              >
                {loading ? 'Verifying...' : 'Verify Code'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 'password' && (
          <View style={styles.stepContent}>
            <Input
              label="New Password"
              placeholder="Enter new password"
              value={newPassword}
              onChangeText={handlePasswordChange}
              error={passwordError}
              secureTextEntry
              showToggle
              icon={<CheckCircle size={20} color={Colors.gray[500]} />}
              autoCompleteType="new-password"
              editable={!loading}
            />

            {newPassword && (
              <View style={styles.strengthContainer}>
                <View style={styles.strengthBars}>
                  {(['weak', 'medium', 'strong'] as const).map((level) => (
                    <View
                      key={level}
                      style={[
                        styles.strengthBar,
                        passwordStrength === level ||
                        (passwordStrength === 'medium' && level === 'weak') ||
                        (passwordStrength === 'strong' && level !== 'strong')
                          ? styles.strengthBarFilled
                          : {},
                        { backgroundColor: strengthColors[level] },
                      ]}
                    />
                  ))}
                </View>
                <Text
                  style={[
                    styles.strengthLabel,
                    { color: strengthColors[passwordStrength] },
                  ]}
                >
                  Password strength: {strengthLabels[passwordStrength]}
                </Text>
              </View>
            )}

            <Input
              label="Confirm Password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChangeText={handleConfirmChange}
              error={confirmError}
              secureTextEntry
              showToggle
              icon={<CheckCircle size={20} color={Colors.gray[500]} />}
              autoCompleteType="new-password"
              editable={!loading}
            />

            <TouchableOpacity
              style={styles.nextButton}
              onPress={handlePasswordSubmit}
              disabled={
                loading ||
                !!passwordError ||
                !!confirmError ||
                !newPassword ||
                !confirmPassword
              }
              activeOpacity={0.9}
            >
              <Text
                style={[
                  styles.nextButtonText,
                  (loading ||
                    !!passwordError ||
                    !!confirmError ||
                    !newPassword ||
                    !confirmPassword) &&
                    styles.nextButtonTextDisabled,
                ]}
              >
                {loading ? 'Resetting...' : 'Reset Password'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <Toast
        visible={showToast}
        message={toastMessage}
        type={toastType}
        onClose={() => setShowToast(false)}
        duration={3000}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xl,
    backgroundColor: Colors.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  backButton: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    padding: Spacing.xs,
    zIndex: 10,
  },
  form: {
    flex: 1,
    gap: Spacing.lg,
    paddingTop: Spacing.lg,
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
  stepContent: {
    gap: Spacing.md,
  },
  chipGroup: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.md,
  },
  nextButton: {
    backgroundColor: Colors.black,
    borderRadius: 14,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  nextButtonText: {
    fontSize: 17,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.white,
    letterSpacing: 0.5,
  },
  nextButtonTextDisabled: {
    color: Colors.gray[500],
  },
  resendButton: {
    alignSelf: 'center',
    marginTop: Spacing.sm,
  },
  resendText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.red,
  },
  resendTextDisabled: {
    color: Colors.gray[400],
  },
  strengthContainer: {
    gap: Spacing.xs,
  },
  strengthBars: {
    flexDirection: 'row',
    gap: 4,
    height: 6,
  },
  strengthBar: {
    flex: 1,
    borderRadius: 3,
    backgroundColor: Colors.gray[200],
  },
  strengthBarFilled: {
    backgroundColor: Colors.red,
  },
  strengthLabel: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    textAlign: 'right',
  },
})
