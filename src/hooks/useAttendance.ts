import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@/lib/api-client'
import type { LessonDetail, StudentAttendance } from '@/types'

export const useLessons = () => {
  return useQuery<LessonDetail[]>({
    queryKey: ['lessons'],
    queryFn: async () => {
      const { data } = await apiClient.get('/timetable/lessons/')
      return data
    },
    staleTime: 1000 * 60 * 5,
  })
}

export const useAttendanceByLesson = (lessonId: number | null) => {
  return useQuery({
    queryKey: ['attendance', 'by-lesson', lessonId],
    queryFn: async () => {
      if (!lessonId) return []
      const { data } = await apiClient.get(`/timetable/attendances/by-lesson/${lessonId}/`)
      return data
    },
    enabled: !!lessonId,
  })
}

export const useBulkAttendance = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (payload: { lesson_id: number; records: { student: number; status: string }[] }) => {
      const { data } = await apiClient.post('/timetable/attendances/bulk/', payload)
      return data
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['attendance', 'by-lesson', variables.lesson_id] })
    },
  })
}

const MOCK_STUDENTS: StudentAttendance[] = [
  { id: 1, full_name: 'Ali Karimov', status: null },
  { id: 2, full_name: 'Zarina Akhmedova', status: null },
  { id: 3, full_name: 'Bekzod Tursunov', status: null },
  { id: 4, full_name: 'Dilnoza Rakhimova', status: null },
  { id: 5, full_name: 'Eldor Yusupov', status: null },
  { id: 6, full_name: 'Feruza Mamatkulova', status: null },
  { id: 7, full_name: 'Gulnara Sadykova', status: null },
  { id: 8, full_name: 'Jasur Nazarov', status: null },
]

export const MOCK_ATTENDANCE_LESSONS = [
  { id: 1, subject: { id: 1, name: 'Mathematics', code: 'MATH101', department: 1 }, group: { id: 1, name: 'SE-2024', department: 1 }, classroom: { id: 1, name: 'Room 101', capacity: 30 }, time_slot: { id: 1, day_of_week: 1, start_time: '09:00:00', end_time: '10:30:00' }, teacher: 3, semester: 1, date: '2026-05-25' },
  { id: 2, subject: { id: 2, name: 'Physics', code: 'PHY101', department: 1 }, group: { id: 1, name: 'SE-2024', department: 1 }, classroom: { id: 2, name: 'Room 102', capacity: 25 }, time_slot: { id: 2, day_of_week: 1, start_time: '10:30:00', end_time: '12:00:00' }, teacher: 4, semester: 1, date: '2026-05-25' },
  { id: 3, subject: { id: 3, name: 'English', code: 'ENG101', department: 2 }, group: { id: 1, name: 'SE-2024', department: 1 }, classroom: { id: 1, name: 'Room 101', capacity: 30 }, time_slot: { id: 3, day_of_week: 2, start_time: '09:00:00', end_time: '10:30:00' }, teacher: 5, semester: 1, date: '2026-05-26' },
  { id: 4, subject: { id: 4, name: 'Programming', code: 'CS101', department: 1 }, group: { id: 2, name: 'CS-2024', department: 1 }, classroom: { id: 1, name: 'Room 101', capacity: 30 }, time_slot: { id: 5, day_of_week: 3, start_time: '10:30:00', end_time: '12:00:00' }, teacher: 3, semester: 1, date: '2026-05-27' },
]

export function getMockStudents(): StudentAttendance[] {
  return MOCK_STUDENTS.map((s) => ({ ...s }))
}
