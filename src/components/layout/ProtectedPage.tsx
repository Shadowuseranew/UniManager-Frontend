import { lazy, Suspense } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { hasPermission } from '@/lib/auth'
import { Lock } from 'lucide-react'

interface ProtectedPageProps {
  page: string
}

const PAGE_COMPONENTS: Record<string, React.LazyExoticComponent<React.ComponentType<any>>> = {
  dashboard: lazy(() => import('@/features/dashboard/DashboardPage').then(m => ({ default: m.DashboardPage }))),
  academic: lazy(() => import('@/features/academic/AcademicPage').then(m => ({ default: m.AcademicPage }))),
  timetable: lazy(() => import('@/features/timetable/TimetablePage').then(m => ({ default: m.TimetablePage }))),
  attendance: lazy(() => import('@/features/attendance/AttendancePage').then(m => ({ default: m.AttendancePage }))),
  audit: lazy(() => import('@/features/audit/AuditPage').then(m => ({ default: m.AuditPage }))),
}

export function ProtectedPage({ page }: ProtectedPageProps) {
  const { user } = useAuth()

  if (!hasPermission(user, page)) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center mb-4">
          <Lock size={28} className="text-amber-600" />
        </div>
        <h3 className="text-lg font-semibold text-slate-800 mb-1">
          Ruxsat yo'q
        </h3>
        <p className="text-sm text-slate-500 text-center max-w-sm">
          Sizning rolingiz ({user?.role}) ushbu sahifaga kirish huquqiga ega emas.
        </p>
      </div>
    )
  }

  const Component = PAGE_COMPONENTS[page]
  if (!Component) return null

  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[300px]">
        <div className="animate-spin w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full" />
      </div>
    }>
      <Component />
    </Suspense>
  )
}
