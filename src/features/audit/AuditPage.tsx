import { useState, useMemo } from 'react'
import { Search, Filter } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MOCK_AUDIT_LOGS } from '@/hooks/useAudit'

const ACTION_CLASSES: Record<string, string> = {
  CREATE: 'bg-green-50 text-green-700 border-green-200',
  UPDATE: 'bg-amber-50 text-amber-700 border-amber-200',
  DELETE: 'bg-red-50 text-red-700 border-red-200',
}

function groupByDate(logs: typeof MOCK_AUDIT_LOGS) {
  const groups: Record<string, typeof MOCK_AUDIT_LOGS> = {}
  for (const log of logs) {
    const date = log.timestamp.split(' ')[0]
    if (!groups[date]) groups[date] = []
    groups[date].push(log)
  }
  return Object.entries(groups).sort(([a], [b]) => b.localeCompare(a))
}

function formatDateLabel(dateStr: string): string {
  const d = new Date(dateStr)
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  if (d.toDateString() === today.toDateString()) return 'Today'
  if (d.toDateString() === yesterday.toDateString()) return 'Yesterday'
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })
}

export function AuditPage() {
  const [search, setSearch] = useState('')
  const [actionFilter, setActionFilter] = useState<string>('all')

  const filtered = useMemo(() => {
    return MOCK_AUDIT_LOGS.filter((log) => {
      const matchesSearch =
        log.description.toLowerCase().includes(search.toLowerCase()) ||
        log.user.toLowerCase().includes(search.toLowerCase()) ||
        log.entity.toLowerCase().includes(search.toLowerCase())
      const matchesAction = actionFilter === 'all' || log.action === actionFilter
      return matchesSearch && matchesAction
    })
  }, [search, actionFilter])

  const grouped = groupByDate(filtered)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Audit Logs</h2>
        <span className="text-sm text-slate-400">{filtered.length} events</span>
      </div>

      <Card className="p-4">
        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by description, user, or entity..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border rounded-lg text-sm bg-white"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-slate-400" />
            {['all', 'CREATE', 'UPDATE', 'DELETE'].map((action) => (
              <Button
                key={action}
                variant={actionFilter === action ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActionFilter(action)}
                className="text-xs capitalize"
              >
                {action === 'all' ? 'All' : action.toLowerCase()}
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {grouped.length === 0 ? (
            <div className="text-center py-12 text-sm text-slate-400">
              No audit logs match your filters
            </div>
          ) : (
            grouped.map(([date, logs]) => (
              <div key={date}>
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">
                  {formatDateLabel(date)}
                </h3>
                <div className="space-y-1">
                  {logs.map((log) => (
                    <div key={log.id} className="flex items-start gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                      <div className="w-2 h-2 mt-1.5 rounded-full shrink-0 bg-slate-300 ring-2 ring-white" />

                      <div className={`px-2 py-0.5 rounded-md text-xs font-medium border ${ACTION_CLASSES[log.action]}`}>
                        {log.action}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-slate-700">{log.entity}</span>
                          <span className="text-xs text-slate-400">#{log.entity_id}</span>
                          <Badge variant="outline" className="text-[10px] px-1.5 py-0">{log.user_role}</Badge>
                        </div>
                        <p className="text-sm text-slate-500 truncate">{log.description}</p>
                      </div>

                      <div className="flex flex-col items-end gap-0.5 shrink-0">
                        <span className="text-xs text-slate-400">{log.timestamp.split(' ')[1]}</span>
                        <span className="text-xs text-slate-400">{log.user}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  )
}
