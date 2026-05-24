import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/api-client'
import type { TimeSlot, LessonDetail } from '@/types'

export const useTimeSlots = () => {
  return useQuery<TimeSlot[]>({
    queryKey: ['time-slots'],
    queryFn: async () => {
      const { data } = await apiClient.get('/timetable/time-slots/')
      return data
    },
    staleTime: 1000 * 60 * 10,
  })
}

export const useLessonsByGroup = (groupId: number | null) => {
  return useQuery<LessonDetail[]>({
    queryKey: ['lessons', 'by-group', groupId],
    queryFn: async () => {
      if (!groupId) return []
      const { data } = await apiClient.get(`/timetable/lessons/by-group/${groupId}/`)
      return data
    },
    enabled: !!groupId,
  })
}

export const useLessonsByTeacher = (teacherId: number | null) => {
  return useQuery<LessonDetail[]>({
    queryKey: ['lessons', 'by-teacher', teacherId],
    queryFn: async () => {
      if (!teacherId) return []
      const { data } = await apiClient.get(`/timetable/lessons/by-teacher/${teacherId}/`)
      return data
    },
    enabled: !!teacherId,
  })
}
