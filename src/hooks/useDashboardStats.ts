import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/api-client'
import type { DashboardStats } from '@/types'

const MOCK_DASHBOARD: DashboardStats = {
  total_users: 20,
  total_students: 15,
  total_teachers: 3,
  total_admins: 2,
  total_faculties: 2,
  total_departments: 3,
  total_subjects: 5,
  total_groups: 3,
  total_lessons: 10,
  total_attendance: 150,
  today_attendance: 45,
  trend_last_7_days: [
    { date: '2026-05-18', count: 62 },
    { date: '2026-05-19', count: 55 },
    { date: '2026-05-20', count: 70 },
    { date: '2026-05-21', count: 48 },
    { date: '2026-05-22', count: 65 },
    { date: '2026-05-23', count: 72 },
    { date: '2026-05-24', count: 45 },
  ],
  enrollments_by_group: [
    { group: 'SE-2024', count: 8 },
    { group: 'CS-2024', count: 6 },
    { group: 'AI-2024', count: 5 },
  ],
  system_health: {
    db_connected: true,
    cache_available: false,
  },
}

export const useDashboardStats = () => {
  return useQuery<DashboardStats>({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const { data } = await apiClient.get('/dashboard/stats/')
      return data
    },
    retry: 1,
    staleTime: 1000 * 60 * 2,
  })
}

export { MOCK_DASHBOARD }
