import {
  User,
  Student,
  Batch,
  Session,
  Attendance,
  Invoice,
  Announcement,
  Match,
  GalleryItem,
} from '../types'

export const mockUsers: User[] = [
  { id: 'p1', name: 'John Doe', role: 'parent', email: 'john@example.com' },
  { id: 'p2', name: 'Jane Smith', role: 'parent', email: 'jane@example.com' },
  { id: 'c1', name: 'Coach Rahul', role: 'coach', email: 'rahul@cca.com' },
]

export const mockBatches: Batch[] = [
  { id: 'b1', name: 'Under 11', schedule: 'Mon, Wed 4:00 PM' },
  { id: 'b2', name: 'Under 13', schedule: 'Tue, Thu 4:00 PM' },
  { id: 'b3', name: 'Under 15', schedule: 'Mon, Wed 5:30 PM' },
  { id: 'b4', name: 'Elite Senior', schedule: 'Fri, Sat 5:00 PM' },
]

export const mockStudents: Student[] = Array.from({ length: 30 }).map((_, i) => {
  const isChild = i < 3
  const parentId = i === 0 ? 'p1' : i < 3 ? 'p2' : undefined
  return {
    id: `s${i + 1}`,
    name: `Student ${i + 1}`,
    age: 8 + (i % 8),
    batchId: `b${(i % 4) + 1}`,
    parentId,
  }
})

export const mockSessions: Session[] = Array.from({ length: 14 }).map((_, i) => ({
  id: `sess_${i + 1}`,
  batchId: `b${(i % 4) + 1}`,
  date: new Date(Date.now() + i * 86400000).toISOString().split('T')[0],
  time: '16:00',
  topic: i % 2 === 0 ? 'Batting Drills' : 'Bowling Technique',
}))

export const mockAttendance: Attendance[] = mockSessions.flatMap((session) =>
  mockStudents.slice(0, 5).map((student) => ({
    id: `att_${session.id}_${student.id}`,
    sessionId: session.id,
    studentId: student.id,
    status: Math.random() > 0.2 ? 'present' : 'absent',
  }))
)

export const mockInvoices: Invoice[] = [
  { id: 'inv1', parentId: 'p1', amount: 2500, dueDate: '2026-12-15', status: 'paid' },
  { id: 'inv2', parentId: 'p1', amount: 2500, dueDate: '2027-01-15', status: 'unpaid' },
  { id: 'inv3', parentId: 'p1', amount: 2500, dueDate: '2026-11-15', status: 'overdue' },
  { id: 'inv4', parentId: 'p2', amount: 2500, dueDate: '2026-12-15', status: 'paid' },
  { id: 'inv5', parentId: 'p2', amount: 2500, dueDate: '2027-01-15', status: 'unpaid' },
  { id: 'inv6', parentId: 'p2', amount: 2500, dueDate: '2026-11-15', status: 'overdue' },
]

export const mockAnnouncements: Announcement[] = [
  { id: 'a1', title: 'Tournament Next Week', content: 'Get ready for the local championship.', date: '2026-12-10' },
  { id: 'a2', title: 'New Coach Joining', content: 'Welcoming Coach David to the academy.', date: '2026-12-08' },
  { id: 'a3', title: 'Holiday Schedule', content: 'Academy will be closed on Christmas.', date: '2026-12-05' },
  { id: 'a4', title: 'Uniform Distribution', content: 'Collect new jerseys this Friday.', date: '2026-12-01' },
  { id: 'a5', title: 'Parent-Coach Meetup', content: 'Discussion on player progress next Sunday.', date: '2026-11-28' },
]

export const mockMatches: Match[] = [
  { id: 'm1', opponent: 'City Cricket Club', date: '2026-12-20', venue: 'Main Field' },
  { id: 'm2', opponent: 'St. Xavier Academy', date: '2026-12-15', venue: 'Away Ground' },
  { id: 'm3', opponent: 'Youth XI', date: '2026-12-05', venue: 'Main Field', result: 'Lost by 12 runs' },
  { id: 'm4', opponent: 'Super Kings Academy', date: '2026-11-20', venue: 'Main Field', result: 'Won by 40 runs' },
]

export const mockGalleries: GalleryItem[] = [
  { id: 'g1', title: 'Summer Camp 2026', imageUrl: 'https://via.placeholder.com/150', date: '2026-06-15' },
  { id: 'g2', title: 'Annual Trophy Presentation', imageUrl: 'https://via.placeholder.com/150', date: '2026-11-30' },
]
