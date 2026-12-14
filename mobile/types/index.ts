export type Role = 'parent' | 'coach' | 'admin'

export interface User {
  id: string
  name: string
  role: Role
  email: string
}

export interface Student {
  id: string
  name: string
  age: number
  batchId: string
  parentId?: string
}

export interface Batch {
  id: string
  name: string
  schedule: string
}

export interface Session {
  id: string
  batchId: string
  date: string
  time: string
  topic: string
}

export interface Attendance {
  id: string
  sessionId: string
  studentId: string
  status: 'present' | 'absent' | 'late'
}

export interface Invoice {
  id: string
  parentId: string
  amount: number
  dueDate: string
  status: 'paid' | 'unpaid' | 'overdue'
}

export interface Announcement {
  id: string
  title: string
  content: string
  date: string
}

export interface Match {
  id: string
  opponent: string
  date: string
  venue: string
  result?: string
}

export interface GalleryItem {
  id: string
  title: string
  imageUrl: string
  date: string
}
