import { useSyncExternalStore } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

const FIRST_LAUNCH_KEY = 'cca_cricket_first_launch'

// Shared first-launch store so the root guards and the welcome screen
// observe the same value (each `useFirstLaunch()` call previously had its
// own useState, so marking launched in welcome never updated the guards).

let firstLaunchState = { isFirstLaunch: true, loading: true }
let firstLaunchLoadStarted = false

const firstLaunchListeners = new Set<() => void>()

function setFirstLaunchState(next: { isFirstLaunch: boolean; loading?: boolean }) {
  firstLaunchState = {
    isFirstLaunch: next.isFirstLaunch,
    loading: next.loading ?? firstLaunchState.loading,
  }
  firstLaunchListeners.forEach((listener) => listener())
}

function subscribeFirstLaunch(listener: () => void): () => void {
  firstLaunchListeners.add(listener)
  return () => {
    firstLaunchListeners.delete(listener)
  }
}

function getFirstLaunchSnapshot() {
  return firstLaunchState
}

async function loadFirstLaunch() {
  if (firstLaunchLoadStarted) return
  firstLaunchLoadStarted = true

  try {
    const value = await AsyncStorage.getItem(FIRST_LAUNCH_KEY)
    setFirstLaunchState({ isFirstLaunch: value === null, loading: false })
  } catch {
    setFirstLaunchState({ isFirstLaunch: true, loading: false })
  }
}

async function markFirstLaunchAsLaunched() {
  await AsyncStorage.setItem(FIRST_LAUNCH_KEY, 'true')
  setFirstLaunchState({ isFirstLaunch: false })
}

export function useFirstLaunch(): {
  isFirstLaunch: boolean
  isLoading: boolean
  markAsLaunched: () => Promise<void>
} {
  const state = useSyncExternalStore(
    subscribeFirstLaunch,
    getFirstLaunchSnapshot,
    getFirstLaunchSnapshot,
  )

  // Kick off the one-time AsyncStorage read. Safe to call on every render —
  // loadFirstLaunch guards with firstLaunchLoadStarted.
  if (!firstLaunchLoadStarted) {
    void loadFirstLaunch()
  }

  return {
    isFirstLaunch: state.loading ? true : state.isFirstLaunch,
    isLoading: state.loading,
    markAsLaunched: markFirstLaunchAsLaunched,
  }
}
