import type { User } from './schemas'

export const ROLE_HIERARCHY: Record<string, number> = {
  student: 0,
  teacher: 1,
  admin: 2,
  superadmin: 3,
}

export const PAGE_PERMISSIONS: Record<string, string[]> = {
  dashboard: ['student', 'teacher', 'admin', 'superadmin'],
  academic: ['admin', 'superadmin'],
  timetable: ['student', 'teacher', 'admin', 'superadmin'],
  attendance: ['student', 'teacher', 'admin', 'superadmin'],
  audit: ['admin', 'superadmin'],
}

export function hasPermission(user: User | null, page: string): boolean {
  if (!user) return false
  const allowed = PAGE_PERMISSIONS[page]
  if (!allowed) return false
  return allowed.includes(user.role)
}

export function getVisiblePages(user: User | null): string[] {
  if (!user) return []
  return Object.entries(PAGE_PERMISSIONS)
    .filter(([, roles]) => roles.includes(user.role))
    .map(([page]) => page)
}
