import { Outlet, useLocation, Link } from 'react-router-dom'
import { LayoutDashboard, BookOpen, Clock, QrCode, ClipboardList, LogOut, User } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { hasPermission } from '@/lib/auth'

const ALL_MENU_ITEMS = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', page: 'dashboard' },
  { name: 'Academic', icon: BookOpen, path: '/academic', page: 'academic' },
  { name: 'Timetable', icon: Clock, path: '/timetable', page: 'timetable' },
  { name: 'Attendance', icon: QrCode, path: '/attendance', page: 'attendance' },
  { name: 'Audit', icon: ClipboardList, path: '/audit', page: 'audit' },
]

export function AppLayout() {
  const location = useLocation()
  const { user, logout } = useAuth()

  const menuItems = ALL_MENU_ITEMS.filter((item) => hasPermission(user, item.page))

  return (
    <div className="flex h-screen bg-slate-50">
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6">
          <h1 className="text-xl font-bold text-blue-400">UniManager v2</h1>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <item.icon size={18} />
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
              <User size={14} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">
                {user?.first_name} {user?.last_name}
              </p>
              <p className="text-xs text-slate-400 capitalize">{user?.role}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-red-400 hover:bg-slate-800 transition"
          >
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  )
}
