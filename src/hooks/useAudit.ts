export interface AuditLog {
  id: number
  action: 'CREATE' | 'UPDATE' | 'DELETE'
  entity: string
  entity_id: number
  description: string
  user: string
  user_role: string
  timestamp: string
}

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  { id: 1, action: 'CREATE', entity: 'Lesson', entity_id: 5, description: 'Created Programming lesson for SE-2024', user: 'Admin User', user_role: 'admin', timestamp: '2026-05-24 09:15:00' },
  { id: 2, action: 'UPDATE', entity: 'Group', entity_id: 2, description: 'Updated CS-2024 group semester to 2', user: 'Admin User', user_role: 'admin', timestamp: '2026-05-24 08:45:00' },
  { id: 3, action: 'DELETE', entity: 'Student', entity_id: 12, description: 'Removed student Rustam Akramov from SE-2024', user: 'Admin User', user_role: 'admin', timestamp: '2026-05-23 17:30:00' },
  { id: 4, action: 'CREATE', entity: 'Faculty', entity_id: 2, description: 'Created Humanities faculty', user: 'Admin User', user_role: 'admin', timestamp: '2026-05-23 16:00:00' },
  { id: 5, action: 'UPDATE', entity: 'Attendance', entity_id: 45, description: 'Changed Zarina Akhmedova status: absent → late', user: 'Ali Karimov', user_role: 'teacher', timestamp: '2026-05-23 14:20:00' },
  { id: 6, action: 'CREATE', entity: 'Subject', entity_id: 5, description: 'Created Database Systems subject (DB101)', user: 'Admin User', user_role: 'admin', timestamp: '2026-05-23 11:10:00' },
  { id: 7, action: 'DELETE', entity: 'TimeSlot', entity_id: 8, description: 'Removed time slot 15:00-16:30 (Saturday)', user: 'Admin User', user_role: 'admin', timestamp: '2026-05-22 19:00:00' },
  { id: 8, action: 'CREATE', entity: 'Group', entity_id: 3, description: 'Created AI-2024 group under Engineering', user: 'Admin User', user_role: 'admin', timestamp: '2026-05-22 15:45:00' },
  { id: 9, action: 'UPDATE', entity: 'Classroom', entity_id: 1, description: 'Updated Room 101 capacity: 25 → 30', user: 'Admin User', user_role: 'admin', timestamp: '2026-05-22 14:00:00' },
  { id: 10, action: 'CREATE', entity: 'Attendance', entity_id: 102, description: 'Bulk marked 8 students for Mathematics lesson', user: 'Bekzod Tursunov', user_role: 'teacher', timestamp: '2026-05-22 10:30:00' },
  { id: 11, action: 'UPDATE', entity: 'Lesson', entity_id: 3, description: 'Changed English lesson classroom: Room 102 → Room 201', user: 'Admin User', user_role: 'admin', timestamp: '2026-05-21 16:15:00' },
  { id: 12, action: 'DELETE', entity: 'Enrollment', entity_id: 28, description: 'Removed student Dilnoza Rakhimova from CS-2024', user: 'Admin User', user_role: 'admin', timestamp: '2026-05-21 13:00:00' },
  { id: 13, action: 'CREATE', entity: 'User', entity_id: 16, description: 'Registered teacher: Sarvar Abdullaev', user: 'Superadmin', user_role: 'superadmin', timestamp: '2026-05-21 09:30:00' },
  { id: 14, action: 'UPDATE', entity: 'User', entity_id: 5, description: 'Updated Eldor Yusupov role: student → teacher', user: 'Superadmin', user_role: 'superadmin', timestamp: '2026-05-20 11:45:00' },
  { id: 15, action: 'DELETE', entity: 'Subject', entity_id: 6, description: 'Removed obsolete subject: Chemistry', user: 'Admin User', user_role: 'admin', timestamp: '2026-05-20 10:00:00' },
  { id: 16, action: 'CREATE', entity: 'Department', entity_id: 3, description: 'Created Applied Mathematics department', user: 'Admin User', user_role: 'admin', timestamp: '2026-05-19 15:20:00' },
  { id: 17, action: 'UPDATE', entity: 'Faculty', entity_id: 1, description: 'Renamed Engineering → Engineering & Technology', user: 'Superadmin', user_role: 'superadmin', timestamp: '2026-05-19 14:00:00' },
  { id: 18, action: 'CREATE', entity: 'Enrollment', entity_id: 35, description: 'Enrolled 5 students to AI-2024 group', user: 'Admin User', user_role: 'admin', timestamp: '2026-05-18 11:30:00' },
  { id: 19, action: 'DELETE', entity: 'Lesson', entity_id: 9, description: 'Cancelled Friday English lesson (teacher sick)', user: 'Admin User', user_role: 'admin', timestamp: '2026-05-18 09:00:00' },
  { id: 20, action: 'CREATE', entity: 'Lesson', entity_id: 10, description: 'Created replacement lesson for Physics (Wed 12:00)', user: 'Admin User', user_role: 'admin', timestamp: '2026-05-18 08:30:00' },
]
