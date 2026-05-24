import { useState, useCallback } from 'react'
import { Card } from '@/components/ui/card'
import { QRCodeGenerator } from './QRCodeGenerator'
import { AttendanceTable } from './AttendanceTable'
import { getMockStudents, MOCK_ATTENDANCE_LESSONS } from '@/hooks/useAttendance'
import type { AttendanceStatus, StudentAttendance } from '@/types'

export function AttendancePage() {
  const [selectedLessonId, setSelectedLessonId] = useState<number | null>(null)
  const [students, setStudents] = useState<StudentAttendance[]>(getMockStudents())
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const selectedLesson = MOCK_ATTENDANCE_LESSONS.find((l) => l.id === selectedLessonId)

  const handleLessonChange = useCallback((lessonId: string) => {
    const id = lessonId ? Number(lessonId) : null
    setSelectedLessonId(id)
    setStudents(getMockStudents())
    setSubmitSuccess(false)
  }, [])

  const handleStatusUpdate = useCallback((studentId: number, status: AttendanceStatus) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, status } : s))
    )
  }, [])

  const handleBulkSubmit = useCallback(async (_records: { student: number; status: AttendanceStatus }[]) => {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((r) => setTimeout(r, 800))
    setIsSubmitting(false)
    setSubmitSuccess(true)
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Attendance</h2>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-1 space-y-4">
          <Card className="p-4">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Select Lesson</label>
            <select
              value={selectedLessonId ?? ''}
              onChange={(e) => handleLessonChange(e.target.value)}
              className="w-full mt-1.5 border rounded-lg px-3 py-2 text-sm bg-white"
            >
              <option value="">Choose a lesson...</option>
              {MOCK_ATTENDANCE_LESSONS.map((lesson) => (
                <option key={lesson.id} value={lesson.id}>
                  {lesson.subject.name} — {lesson.group.name}
                </option>
              ))}
            </select>
            {selectedLesson && (
              <div className="mt-3 space-y-1.5 text-xs text-slate-500">
                <div className="flex justify-between">
                  <span>Group</span>
                  <span className="font-medium text-slate-700">{selectedLesson.group.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Classroom</span>
                  <span className="font-medium text-slate-700">{selectedLesson.classroom.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Time</span>
                  <span className="font-medium text-slate-700">
                    {selectedLesson.time_slot.start_time.slice(0, 5)} — {selectedLesson.time_slot.end_time.slice(0, 5)}
                  </span>
                </div>
              </div>
            )}
          </Card>

          <Card className="p-4">
            <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-3">QR Code Scanner</h3>
            <QRCodeGenerator lessonId={selectedLessonId} />
          </Card>
        </div>

        <div className="col-span-2">
          <Card className="p-4">
            {selectedLessonId ? (
              <>
                {submitSuccess && (
                  <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-sm text-green-700">
                    <span className="font-medium">✓</span> Attendance submitted successfully for {selectedLesson?.subject.name}
                  </div>
                )}
                <AttendanceTable
                  students={students}
                  onUpdate={handleStatusUpdate}
                  onBulkSubmit={handleBulkSubmit}
                  isSubmitting={isSubmitting}
                />
              </>
            ) : (
              <div className="flex items-center justify-center h-64 text-slate-400">
                <p className="text-sm">Select a lesson to manage attendance</p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
