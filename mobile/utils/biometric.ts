import * as LocalAuthentication from 'expo-local-authentication'

export interface BiometricConfig {
  promptMessage: string
  promptSubtitle?: string
  promptDescription?: string
  cancelLabel?: string
  disableDeviceFallback?: boolean
  fallbackLabel?: string
  biometricsSecurityLevel?: 'weak' | 'strong'
}

const defaultConfig: BiometricConfig = {
  promptMessage: 'Authenticate to access CCA Cricket',
  promptSubtitle: 'Use your biometric credentials',
  promptDescription: 'Required for secure login',
  cancelLabel: 'Cancel',
  disableDeviceFallback: false,
  fallbackLabel: 'Use Passcode',
  biometricsSecurityLevel: 'strong',
}

export async function hasBiometricHardware(): Promise<boolean> {
  try {
    return await LocalAuthentication.hasHardwareAsync()
  } catch {
    return false
  }
}

export async function isBiometricEnrolled(): Promise<boolean> {
  try {
    return await LocalAuthentication.isEnrolledAsync()
  } catch {
    return false
  }
}

export async function getSupportedAuthTypes(): Promise<LocalAuthentication.AuthenticationType[]> {
  try {
    return await LocalAuthentication.supportedAuthenticationTypesAsync()
  } catch {
    return []
  }
}

export async function authenticateBiometric(
  config: Partial<BiometricConfig> = {}
): Promise<{ success: boolean; error?: LocalAuthentication.LocalAuthenticationError }> {
  const mergedConfig = { ...defaultConfig, ...config }
  try {
    const result = await LocalAuthentication.authenticateAsync(mergedConfig)
    if (result.success) {
      return { success: true }
    }
    return { success: false, error: result.error }
  } catch (error) {
    return { success: false, error: 'unknown' }
  }
}

export function getBiometricTypeLabel(types: LocalAuthentication.AuthenticationType[]): string {
  if (types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
    return 'Face ID'
  }
  if (types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
    return 'Touch ID'
  }
  return 'Biometric'
}

export function getBiometricTypeIcon(types: LocalAuthentication.AuthenticationType[]): string {
  if (types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
    return 'face-id'
  }
  if (types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
    return 'fingerprint'
  }
  return 'shield'
}