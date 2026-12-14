import { useCallback, useState } from 'react'
import * as SecureStore from 'expo-secure-store'

export interface AuthTokenData {
  id: string
  token: string
  role: 'parent' | 'coach' | 'admin'
  email: string
  name: string
  biometricEnabled: boolean
  expiresAt: number
}

const AUTH_KEY = 'cca_cricket_auth_token'
const BIOMETRIC_ENABLED_KEY = 'cca_cricket_biometric_enabled'
const SERVICE = 'cca-cricket-auth'

export function useSecureStore() {
  const [isLoading, setIsLoading] = useState(false)

  const saveAuthToken = useCallback(
    async (data: AuthTokenData): Promise<boolean> => {
      setIsLoading(true)
      try {
        await SecureStore.setItemAsync(
          AUTH_KEY,
          JSON.stringify(data),
          {
            keychainService: SERVICE,
            requireAuthentication: false,
          }
        )
        return true
      } catch (error) {
        console.error('Failed to save auth token:', error)
        return false
      } finally {
        setIsLoading(false)
      }
    },
    []
  )

  const getAuthToken = useCallback(async (): Promise<AuthTokenData | null> => {
    setIsLoading(true)
    try {
      const stored = await SecureStore.getItemAsync(AUTH_KEY, { keychainService: SERVICE })
      if (!stored) return null
      const data: AuthTokenData = JSON.parse(stored)
      if (data.expiresAt < Date.now()) {
        await deleteAuthToken()
        return null
      }
      return data
    } catch (error) {
      console.error('Failed to get auth token:', error)
      return null
    } finally {
      setIsLoading(false)
    }
  }, [])

  const deleteAuthToken = useCallback(async (): Promise<boolean> => {
    setIsLoading(true)
    try {
      await SecureStore.deleteItemAsync(AUTH_KEY, { keychainService: SERVICE })
      return true
    } catch (error) {
      console.error('Failed to delete auth token:', error)
      return false
    } finally {
      setIsLoading(false)
    }
  }, [])

  const setBiometricEnabled = useCallback(
    async (enabled: boolean): Promise<boolean> => {
      setIsLoading(true)
      try {
        await SecureStore.setItemAsync(BIOMETRIC_ENABLED_KEY, String(enabled), {
          keychainService: SERVICE,
        })
        return true
      } catch (error) {
        console.error('Failed to set biometric enabled:', error)
        return false
      } finally {
        setIsLoading(false)
      }
    },
    []
  )

  const getBiometricEnabled = useCallback(async (): Promise<boolean> => {
    setIsLoading(true)
    try {
      const stored = await SecureStore.getItemAsync(BIOMETRIC_ENABLED_KEY, { keychainService: SERVICE })
      return stored === 'true'
    } catch (error) {
      console.error('Failed to get biometric enabled:', error)
      return false
    } finally {
      setIsLoading(false)
    }
  }, [])

  return {
    isLoading,
    saveAuthToken,
    getAuthToken,
    deleteAuthToken,
    setBiometricEnabled,
    getBiometricEnabled,
  }
}