import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, BookOpen, GraduationCap, Building2 } from "lucide-react"
import { useDashboardStats, MOCK_DASHBOARD } from "@/hooks/useDashboardStats"
import { AttendanceChart } from "./AttendanceChart"

const statCards = [
  { key: 'total_students', title: 'Total Students', icon: Users, color: 'text-blue-600' },
  { key: 'total_teachers', title: 'Total Teachers', icon: GraduationCap, color: 'text-green-600' },
  { key: 'total_faculties', title: 'Faculties', icon: Building2, color: 'text-purple-600' },
  { key: 'total_groups', title: 'Groups', icon: BookOpen, color: 'text-emerald-600' },
] as const

export function DashboardPage() {
  const { data: apiData, isLoading } = useDashboardStats()
  const data = apiData ?? MOCK_DASHBOARD

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-slate-400">Loading dashboard...</div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold tracking-tight">Overview</h2>

      <div className="grid grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <Card key={stat.key}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon size={16} className={stat.color} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{(data as any)[stat.key]}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        <Card className="col-span-2 p-6">
          <h3 className="text-lg font-bold mb-4">Attendance Trend (7 days)</h3>
          <AttendanceChart data={data.trend_last_7_days} />
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4">System Health</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Database</span>
              <span className={`text-sm font-medium ${data.system_health.db_connected ? 'text-green-600' : 'text-red-600'}`}>
                {data.system_health.db_connected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Cache</span>
              <span className={`text-sm font-medium ${data.system_health.cache_available ? 'text-green-600' : 'text-red-600'}`}>
                {data.system_health.cache_available ? 'Available' : 'Unavailable'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Today's Attendance</span>
              <span className="text-sm font-medium text-blue-600">{data.today_attendance}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Total Attendance</span>
              <span className="text-sm font-medium text-slate-900">{data.total_attendance}</span>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-bold mb-4">Enrollments by Group</h3>
        <div className="space-y-3">
          {data.enrollments_by_group.map((item) => (
            <div key={item.group} className="flex items-center gap-4">
              <span className="text-sm text-slate-600 w-32">{item.group}</span>
              <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: `${Math.min((item.count / Math.max(...data.enrollments_by_group.map(e => e.count), 1)) * 100, 100)}%` }}
                />
              </div>
              <span className="text-sm font-medium text-slate-700">{item.count}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
