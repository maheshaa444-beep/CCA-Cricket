import { Role } from '../types'

export interface MockState {
  role: Role
  forceError: boolean
  forceEmpty: boolean
  isOffline: boolean
  delayMs: number
}

let currentState: MockState = {
  role: 'parent',
  forceError: false,
  forceEmpty: false,
  isOffline: false,
  delayMs: 800,
}

const listeners = new Set<() => void>()

export const getMockState = () => currentState

export const setMockState = (newState: Partial<MockState>) => {
  currentState = { ...currentState, ...newState }
  listeners.forEach((listener) => listener())
}

export const subscribeMockState = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
