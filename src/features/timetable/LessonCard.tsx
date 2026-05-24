import { AlertTriangle } from 'lucide-react'
import type { LessonDetail } from '@/types'

interface LessonCardProps {
  lesson: LessonDetail
  hasCollision?: boolean
}

export function LessonCard({ lesson, hasCollision }: LessonCardProps) {
  const subjectName =
    typeof lesson?.subject === 'object' && lesson.subject !== null
      ? lesson.subject.name
      : `Subject #${lesson?.subject ?? '?'}`
  const classroomName =
    typeof lesson?.classroom === 'object' && lesson.classroom !== null
      ? lesson.classroom.name
      : `Room #${lesson?.classroom ?? '?'}`

  return (
    <div
      className={`
        px-2 py-1.5 rounded-md text-xs cursor-pointer transition-colors
        ${hasCollision
          ? 'bg-red-50 border border-red-300 text-red-800 hover:bg-red-100'
          : 'bg-blue-50 border border-blue-200 text-blue-800 hover:bg-blue-100'
        }
      `}
    >
      <div className="flex items-center gap-1 font-medium truncate">
        {hasCollision && <AlertTriangle size={12} className="shrink-0 text-red-500" />}
        <span className="truncate">{subjectName}</span>
      </div>
      <div className="text-[10px] opacity-75 truncate">
        {classroomName}
      </div>
    </div>
  )
}
