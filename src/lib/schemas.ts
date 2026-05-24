import { z } from 'zod'

export const UserSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  first_name: z.string(),
  last_name: z.string(),
  role: z.enum(['student', 'teacher', 'admin', 'superadmin']),
})
export type User = z.infer<typeof UserSchema>

export const FacultySchema = z.object({
  id: z.number(),
  name: z.string(),
  code: z.string(),
  departments: z.array(z.lazy(() => DepartmentSchema)).optional(),
})
export type Faculty = z.infer<typeof FacultySchema>

export const DepartmentSchema = z.object({
  id: z.number(),
  name: z.string(),
  code: z.string(),
  faculty: z.number(),
})
export type Department = z.infer<typeof DepartmentSchema>

export const SubjectSchema = z.object({
  id: z.number(),
  name: z.string(),
  code: z.string(),
  department: z.number(),
})
export type Subject = z.infer<typeof SubjectSchema>

export const GroupSchema = z.object({
  id: z.number(),
  name: z.string(),
  department: z.number(),
  semester: z.number().optional(),
  year_of_study: z.number().optional(),
})
export type Group = z.infer<typeof GroupSchema>

export const LessonSchema = z.object({
  id: z.number(),
  subject: z.number(),
  subject_name: z.string().optional(),
  teacher: z.number(),
  teacher_name: z.string().optional(),
  group: z.number(),
  group_name: z.string().optional(),
  classroom: z.number(),
  classroom_name: z.string().optional(),
  timeslot: z.number(),
  timeslot_display: z.string().optional(),
  date: z.string(),
})
export type Lesson = z.infer<typeof LessonSchema>

export const AttendanceStatusSchema = z.enum(['present', 'absent', 'late'])
export type AttendanceStatus = z.infer<typeof AttendanceStatusSchema>

export const AttendanceSchema = z.object({
  id: z.number(),
  lesson: z.number(),
  student: z.number(),
  student_name: z.string().optional(),
  status: AttendanceStatusSchema,
  verified_by_face: z.boolean(),
  attempt_time: z.string().nullable(),
})
export type Attendance = z.infer<typeof AttendanceSchema>

export const TimeSlotSchema = z.object({
  id: z.number(),
  day_of_week: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5), z.literal(6)]),
  start_time: z.string(),
  end_time: z.string(),
})
export type TimeSlot = z.infer<typeof TimeSlotSchema>

export const ClassroomSchema = z.object({
  id: z.number(),
  name: z.string(),
  capacity: z.number(),
})
export type Classroom = z.infer<typeof ClassroomSchema>

export const LessonDetailSchema = z.object({
  id: z.number(),
  subject: SubjectSchema,
  group: GroupSchema,
  classroom: ClassroomSchema,
  time_slot: TimeSlotSchema,
  teacher: z.number(),
  semester: z.number(),
})
export type LessonDetail = z.infer<typeof LessonDetailSchema>

export const AttendanceRecordSchema = z.object({
  lesson: z.number(),
  student: z.number(),
  status: AttendanceStatusSchema,
  date: z.string().optional(),
})
export type AttendanceRecord = z.infer<typeof AttendanceRecordSchema>

export const StudentAttendanceSchema = z.object({
  id: z.number(),
  full_name: z.string(),
  status: AttendanceStatusSchema.nullable(),
})
export type StudentAttendance = z.infer<typeof StudentAttendanceSchema>

export const QRVerifyPayloadSchema = z.object({
  lesson_id: z.number(),
  student_id: z.number(),
  token: z.string(),
  secret: z.string(),
})
export type QRVerifyPayload = z.infer<typeof QRVerifyPayloadSchema>

export const DashboardStatsSchema = z.object({
  total_users: z.number(),
  total_students: z.number(),
  total_teachers: z.number(),
  total_admins: z.number(),
  total_faculties: z.number(),
  total_departments: z.number(),
  total_subjects: z.number(),
  total_groups: z.number(),
  total_lessons: z.number(),
  total_attendance: z.number(),
  today_attendance: z.number(),
  trend_last_7_days: z.array(z.object({ date: z.string(), count: z.number() })),
  enrollments_by_group: z.array(z.object({ group: z.string(), count: z.number() })),
  system_health: z.object({
    db_connected: z.boolean(),
    cache_available: z.boolean(),
  }),
})
export type DashboardStats = z.infer<typeof DashboardStatsSchema>

export const AuthTokensSchema = z.object({
  access: z.string(),
  refresh: z.string(),
})
export type AuthTokens = z.infer<typeof AuthTokensSchema>

export const LoginCredentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})
export type LoginCredentials = z.infer<typeof LoginCredentialsSchema>

export function validateOrFallback<T>(schema: z.ZodSchema<T>, data: unknown, fallback: T): T {
  const result = schema.safeParse(data)
  if (!result.success) {
    console.error('[Zod Validation Error]', result.error.issues, 'data:', data)
    return fallback
  }
  return result.data
}

export function validateOrThrow<T>(schema: z.ZodSchema<T>, data: unknown): T {
  return schema.parse(data)
}
