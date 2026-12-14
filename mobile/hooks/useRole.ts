import { useEffect, useState } from 'react'
import { getMockState, subscribeMockState } from '../api/mockState'
import { Role } from '../types'

export function useRole(): Role {
  const [role, setRole] = useState<Role>(() => getMockState().role)

  useEffect(() => {
    return subscribeMockState(() => {
      setRole(getMockState().role)
    })
  }, [])

  return role
}