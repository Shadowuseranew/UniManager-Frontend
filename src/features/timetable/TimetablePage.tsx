import { useState, Fragment } from 'react'
import { AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { useTimeSlots, useLessonsByGroup } from '@/hooks/useTimetable'
import { LessonCard } from './LessonCard'
import type { LessonDetail, TimeSlot } from '@/types'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const

function getWeekDates(base: Date) {
  const day = base.getDay()
  const diff = base.getDate() - day + (day === 0 ? -6 : 1)
  const monday = new Date(base)
  monday.setDate(diff)
  return DAYS.map((_, i) => {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    return {
      label: d.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
      date: d,
    }
  })
}

function detectCollisions(lessons: LessonDetail[]): Set<number> {
  const collisions = new Set<number>()
  const seen = new Map<string, number[]>()

  for (const lesson of lessons) {
    const key = `${lesson.time_slot.day_of_week}-${lesson.time_slot.id}`
    if (!seen.has(key)) seen.set(key, [])
    seen.get(key)!.push(lesson.id)
  }

  for (const [, ids] of seen) {
    if (ids.length > 1) ids.forEach((id) => collisions.add(id))
  }

  return collisions
}

function groupTimeSlots(slots: TimeSlot[]) {
  const starts = [...new Set(slots.map((s) => s.start_time))].sort()
  return starts.map((start) => ({
    start,
    slots: slots.filter((s) => s.start_time === start),
  }))
}

const MOCK_LESSONS: LessonDetail[] = [
  { id: 1, subject: { id: 1, name: 'Mathematics', code: 'MATH101', department: 1 }, group: { id: 1, name: 'SE-2024', department: 1 }, classroom: { id: 1, name: 'Room 101', capacity: 30 }, time_slot: { id: 1, day_of_week: 1, start_time: '09:00:00', end_time: '10:30:00' }, teacher: 3, semester: 1 },
  { id: 2, subject: { id: 2, name: 'Physics', code: 'PHY101', department: 1 }, group: { id: 1, name: 'SE-2024', department: 1 }, classroom: { id: 2, name: 'Room 102', capacity: 25 }, time_slot: { id: 2, day_of_week: 1, start_time: '10:30:00', end_time: '12:00:00' }, teacher: 4, semester: 1 },
  { id: 3, subject: { id: 3, name: 'English', code: 'ENG101', department: 2 }, group: { id: 1, name: 'SE-2024', department: 1 }, classroom: { id: 1, name: 'Room 101', capacity: 30 }, time_slot: { id: 3, day_of_week: 2, start_time: '09:00:00', end_time: '10:30:00' }, teacher: 5, semester: 1 },
  { id: 4, subject: { id: 1, name: 'Mathematics', code: 'MATH101', department: 1 }, group: { id: 1, name: 'SE-2024', department: 1 }, classroom: { id: 2, name: 'Room 102', capacity: 25 }, time_slot: { id: 4, day_of_week: 3, start_time: '09:00:00', end_time: '10:30:00' }, teacher: 3, semester: 1 },
  { id: 5, subject: { id: 4, name: 'Programming', code: 'CS101', department: 1 }, group: { id: 1, name: 'SE-2024', department: 1 }, classroom: { id: 1, name: 'Room 101', capacity: 30 }, time_slot: { id: 5, day_of_week: 3, start_time: '10:30:00', end_time: '12:00:00' }, teacher: 3, semester: 1 },
  { id: 6, subject: { id: 2, name: 'Physics', code: 'PHY101', department: 1 }, group: { id: 1, name: 'SE-2024', department: 1 }, classroom: { id: 1, name: 'Room 101', capacity: 30 }, time_slot: { id: 6, day_of_week: 4, start_time: '12:00:00', end_time: '13:30:00' }, teacher: 4, semester: 1 },
  { id: 7, subject: { id: 3, name: 'English', code: 'ENG101', department: 2 }, group: { id: 1, name: 'SE-2024', department: 1 }, classroom: { id: 2, name: 'Room 102', capacity: 25 }, time_slot: { id: 7, day_of_week: 5, start_time: '09:00:00', end_time: '10:30:00' }, teacher: 5, semester: 1 },
  { id: 8, subject: { id: 4, name: 'Programming', code: 'CS101', department: 1 }, group: { id: 2, name: 'CS-2024', department: 1 }, classroom: { id: 1, name: 'Room 101', capacity: 30 }, time_slot: { id: 1, day_of_week: 1, start_time: '09:00:00', end_time: '10:30:00' }, teacher: 3, semester: 1 },
]

const FALLBACK_SLOTS: TimeSlot[] = [
  { id: 1, day_of_week: 1, start_time: '09:00:00', end_time: '10:30:00' },
  { id: 2, day_of_week: 1, start_time: '10:30:00', end_time: '12:00:00' },
  { id: 3, day_of_week: 2, start_time: '09:00:00', end_time: '10:30:00' },
  { id: 4, day_of_week: 2, start_time: '10:30:00', end_time: '12:00:00' },
  { id: 5, day_of_week: 3, start_time: '09:00:00', end_time: '10:30:00' },
  { id: 6, day_of_week: 3, start_time: '10:30:00', end_time: '12:00:00' },
  { id: 7, day_of_week: 4, start_time: '09:00:00', end_time: '10:30:00' },
  { id: 8, day_of_week: 4, start_time: '10:30:00', end_time: '12:00:00' },
  { id: 9, day_of_week: 5, start_time: '09:00:00', end_time: '10:30:00' },
]

export function TimetablePage() {
  const today = new Date()
  const [weekStart, setWeekStart] = useState(today)
  const [selectedGroup, setSelectedGroup] = useState('1')

  const weekDates = getWeekDates(weekStart)
  const { data: timeSlots } = useTimeSlots()
  const { data: apiLessons, isLoading } = useLessonsByGroup(Number(selectedGroup))

  const lessons = (apiLessons && apiLessons.length > 0)
    ? apiLessons
    : MOCK_LESSONS.filter((l) => l.group.id === Number(selectedGroup))
  const collisionIds = detectCollisions(lessons)
  const rows = groupTimeSlots(timeSlots ?? FALLBACK_SLOTS)

  function getLessonsForCell(dayOfWeek: number, startTime: string) {
    return lessons.filter(
      (l) => l.time_slot.day_of_week === dayOfWeek && l.time_slot.start_time === startTime
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Timetable</h2>
        <div className="flex items-center gap-4">
          <select
            value={selectedGroup}
            onChange={(e) => setSelectedGroup(e.target.value)}
            className="border rounded-lg px-3 py-1.5 text-sm bg-white"
          >
            <option value="1">SE-2024</option>
            <option value="2">CS-2024</option>
            <option value="3">AI-2024</option>
          </select>
          {collisionIds.size > 0 && (
            <div className="flex items-center gap-1.5 text-xs text-red-600 bg-red-50 px-3 py-1.5 rounded-full">
              <AlertTriangle size={14} />
              Collision detected
            </div>
          )}
        </div>
      </div>

      <Card className="p-4 overflow-x-auto">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => { const d = new Date(weekStart); d.setDate(d.getDate() - 7); setWeekStart(d) }} className="p-1.5 hover:bg-slate-100 rounded-lg transition">
            <ChevronLeft size={18} />
          </button>
          <span className="text-sm font-medium text-slate-600">
            {weekDates[0].label} — {weekDates[4].label}
          </span>
          <button onClick={() => { const d = new Date(weekStart); d.setDate(d.getDate() + 7); setWeekStart(d) }} className="p-1.5 hover:bg-slate-100 rounded-lg transition">
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="grid gap-px bg-slate-200" style={{ gridTemplateColumns: '80px repeat(5, 1fr)', minWidth: '700px' }}>
          <div className="bg-white p-2" />
          {DAYS.map((day, i) => (
            <div key={day} className="bg-white p-2 text-center">
              <div className="text-xs font-semibold text-slate-500 uppercase">{day.slice(0, 3)}</div>
              <div className={`text-sm font-bold mt-0.5 ${weekDates[i].date.toDateString() === today.toDateString() ? 'text-blue-600' : 'text-slate-800'}`}>
                {weekDates[i].date.getDate()}
              </div>
            </div>
          ))}

          {rows.map((row) => (
            <Fragment key={row.start}>
              <div className="bg-white p-2 flex items-start justify-end">
                <span className="text-xs text-slate-400 font-medium">{row.start.slice(0, 5)}</span>
              </div>
              {DAYS.map((_, dayIdx) => {
                const dayOfWeek = dayIdx + 1
                const cellLessons = getLessonsForCell(dayOfWeek, row.start)
                return (
                  <div
                    key={`${dayOfWeek}-${row.start}`}
                    className={`bg-white min-h-[80px] p-1 space-y-1 ${cellLessons.length === 0 ? 'hover:bg-slate-50' : ''}`}
                  >
                    {cellLessons.map((lesson) => (
                      <LessonCard key={lesson.id} lesson={lesson} hasCollision={collisionIds.has(lesson.id)} />
                    ))}
                  </div>
                )
              })}
            </Fragment>
          ))}
        </div>
      </Card>

      {isLoading && (
        <div className="text-center text-sm text-slate-400 animate-pulse">
          Loading timetable from server...
        </div>
      )}
    </div>
  )
}
