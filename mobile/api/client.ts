import { getMockState } from './mockState'
import {
  mockAnnouncements,
  mockAttendance,
  mockBatches,
  mockGalleries,
  mockInvoices,
  mockMatches,
  mockSessions,
  mockStudents,
  mockUsers,
} from '../mocks/data'

export async function fetchMockData<T>(data: T[]): Promise<T[]> {
  const { forceError, forceEmpty, isOffline, delayMs } = getMockState()

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isOffline) {
        return reject(new Error('Network error: You are offline'))
      }
      if (forceError) {
        return reject(new Error('Server error: Failed to fetch data'))
      }
      if (forceEmpty) {
        return resolve([])
      }
      resolve(data)
    }, delayMs)
  })
}

export const api = {
  getAnnouncements: () => fetchMockData(mockAnnouncements),
  getAttendance: () => fetchMockData(mockAttendance),
  getBatches: () => fetchMockData(mockBatches),
  getGalleries: () => fetchMockData(mockGalleries),
  getInvoices: () => fetchMockData(mockInvoices),
  getMatches: () => fetchMockData(mockMatches),
  getSessions: () => fetchMockData(mockSessions),
  getStudents: () => fetchMockData(mockStudents),
  getUsers: () => fetchMockData(mockUsers),
}
