import { useState } from 'react'
import { Check, X, Clock, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { AttendanceStatus, StudentAttendance } from '@/types'

interface AttendanceTableProps {
  students: StudentAttendance[]
  onUpdate: (studentId: number, status: AttendanceStatus) => void
  onBulkSubmit: (records: { student: number; status: AttendanceStatus }[]) => void
  isSubmitting: boolean
}

const STATUS_OPTIONS: { value: AttendanceStatus; label: string; icon: typeof Check; className: string }[] = [
  { value: 'present', label: 'Present', icon: Check, className: 'text-green-600 bg-green-50 hover:bg-green-100 border-green-200' },
  { value: 'late', label: 'Late', icon: Clock, className: 'text-amber-600 bg-amber-50 hover:bg-amber-100 border-amber-200' },
  { value: 'absent', label: 'Absent', icon: X, className: 'text-red-600 bg-red-50 hover:bg-red-100 border-red-200' },
]

export function AttendanceTable({ students, onUpdate, onBulkSubmit, isSubmitting }: AttendanceTableProps) {
  const [markAllStatus, setMarkAllStatus] = useState<AttendanceStatus | ''>('')
  const markedCount = students.filter((s) => s.status !== null).length
  const presentCount = students.filter((s) => s.status === 'present').length
  const allMarked = students.length > 0 && markedCount === students.length

  function handleMarkAll() {
    if (!markAllStatus) return
    students.forEach((s) => onUpdate(s.id, markAllStatus as AttendanceStatus))
  }

  function handleSubmit() {
    const records = students
      .filter((s) => s.status !== null)
      .map((s) => ({ student: s.id, status: s.status! }))
    onBulkSubmit(records)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h3 className="text-sm font-semibold text-slate-700">
            Students ({students.length})
          </h3>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className="text-green-600 font-medium">{presentCount}</span> present
            <span className="text-slate-300">·</span>
            <span className="font-medium">{markedCount}/{students.length}</span> marked
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={markAllStatus}
            onChange={(e) => setMarkAllStatus(e.target.value as AttendanceStatus)}
            className="border rounded-lg px-2 py-1 text-xs bg-white"
          >
            <option value="">Mark all as...</option>
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <Button
            variant="outline"
            size="xs"
            onClick={handleMarkAll}
            disabled={!markAllStatus}
            className="text-xs"
          >
            Apply
          </Button>
        </div>
      </div>

      <div className="border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b">
              <th className="text-left px-4 py-2.5 text-xs font-medium text-slate-500 uppercase">#</th>
              <th className="text-left px-4 py-2.5 text-xs font-medium text-slate-500 uppercase">Student</th>
              <th className="text-right px-4 py-2.5 text-xs font-medium text-slate-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, idx) => (
              <tr key={student.id} className="border-b last:border-0 hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 text-xs text-slate-400">{idx + 1}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-medium">
                      {student.full_name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                    </div>
                    <span className="text-sm font-medium text-slate-700">{student.full_name}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    {STATUS_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => onUpdate(student.id, opt.value)}
                        className={`
                          flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border transition-all
                          ${student.status === opt.value
                            ? opt.className + ' ring-1 ring-offset-1'
                            : 'text-slate-400 border-slate-200 hover:border-slate-300 hover:text-slate-600'
                          }
                        `}
                      >
                        <opt.icon size={12} />
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between">
        {!allMarked && students.length > 0 && (
          <div className="flex items-center gap-1.5 text-xs text-amber-600">
            <AlertTriangle size={12} />
            {students.length - markedCount} student(s) not yet marked
          </div>
        )}
        {allMarked && (
          <div className="flex items-center gap-1.5 text-xs text-green-600">
            <Check size={12} />
            All students marked
          </div>
        )}
        <div className="flex-1" />
        <Button onClick={handleSubmit} disabled={markedCount === 0 || isSubmitting} className="text-sm">
          {isSubmitting ? 'Saving...' : `Submit Attendance (${markedCount})`}
        </Button>
      </div>
    </div>
  )
}
