export interface User {
  id: number
  email: string
  first_name: string
  last_name: string
  role: 'student' | 'teacher' | 'admin' | 'superadmin'
}

export interface Faculty {
  id: number
  name: string
  code: string
  departments?: Department[]
}

export interface Department {
  id: number
  name: string
  code: string
  faculty: number
}

export interface Subject {
  id: number
  name: string
  code: string
  department: number
}

export interface Group {
  id: number
  name: string
  department: number
  semester?: number
  year_of_study?: number
}

export interface Lesson {
  id: number
  subject: number
  subject_name?: string
  teacher: number
  teacher_name?: string
  group: number
  group_name?: string
  classroom: number
  classroom_name?: string
  timeslot: number
  timeslot_display?: string
  date: string
}

export interface Attendance {
  id: number
  lesson: number
  student: number
  student_name?: string
  status: 'present' | 'absent' | 'late'
  verified_by_face: boolean
  attempt_time: string | null
}

export interface DashboardStats {
  total_users: number
  total_students: number
  total_teachers: number
  total_admins: number
  total_faculties: number
  total_departments: number
  total_subjects: number
  total_groups: number
  total_lessons: number
  total_attendance: number
  today_attendance: number
  trend_last_7_days: { date: string; count: number }[]
  enrollments_by_group: { group: string; count: number }[]
  system_health: {
    db_connected: boolean
    cache_available: boolean
  }
}

export interface AuthTokens {
  access: string
  refresh: string
}

export interface LoginCredentials {
  email: string
  password: string
}

// --- Timetable types ---

export interface TimeSlot {
  id: number
  day_of_week: 1 | 2 | 3 | 4 | 5 | 6
  start_time: string
  end_time: string
}

export interface Classroom {
  id: number
  name: string
  capacity: number
}

export interface LessonDetail {
  id: number
  subject: Subject
  group: Group
  classroom: Classroom
  time_slot: TimeSlot
  teacher: number
  semester: number
}

// --- Attendance types ---

export type AttendanceStatus = 'present' | 'absent' | 'late'

export interface AttendanceRecord {
  lesson: number
  student: number
  status: AttendanceStatus
  date?: string
}

export interface StudentAttendance {
  id: number
  full_name: string
  status: AttendanceStatus | null
}

export interface QRVerifyPayload {
  lesson_id: number
  student_id: number
  token: string
  secret: string
}
