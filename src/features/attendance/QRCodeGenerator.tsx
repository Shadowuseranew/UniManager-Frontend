import { useEffect, useRef, useState } from 'react'
import QRCode from 'qrcode'

interface QRCodeGeneratorProps {
  lessonId: number | null
  secret?: string
}

function generateTOTP(secret: string): string {
  const interval = Math.floor(Date.now() / 3000)
  const hash = btoa(secret + interval).slice(0, 8)
  return hash
}

export function QRCodeGenerator({ lessonId, secret = 'unimanager-totp-secret' }: QRCodeGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [token, setToken] = useState('')
  const [timeLeft, setTimeLeft] = useState(3)

  useEffect(() => {
    if (!lessonId) return

    const update = () => {
      const newToken = generateTOTP(`${secret}-${lessonId}`)
      setToken(newToken)
      setTimeLeft(3 - (Math.floor(Date.now() / 1000) % 3))

      const qrData = JSON.stringify({ lesson_id: lessonId, token: newToken, ts: Date.now() })

      if (canvasRef.current) {
        QRCode.toCanvas(canvasRef.current, qrData, {
          width: 200,
          margin: 2,
          color: { dark: '#1e293b', light: '#ffffff' },
        })
      }
    }

    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [lessonId, secret])

  if (!lessonId) {
    return (
      <div className="flex items-center justify-center h-52 bg-slate-50 rounded-xl">
        <p className="text-sm text-slate-400">Select a lesson to generate QR code</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="bg-white p-4 rounded-xl shadow-sm ring-1 ring-slate-200">
        <canvas ref={canvasRef} className="rounded-lg" />
      </div>
      <div className="flex items-center gap-2">
        <div
          className="w-2 h-2 rounded-full animate-pulse"
          style={{ backgroundColor: timeLeft > 1 ? '#22c55e' : '#ef4444' }}
        />
        <span className="text-xs text-slate-500 font-mono">
          Token: {token} · refreshes in {timeLeft}s
        </span>
      </div>
      <p className="text-xs text-slate-400 text-center max-w-xs">
        Students scan this QR code with their phone to mark attendance.
        Code auto-refreshes every 3 seconds.
      </p>
    </div>
  )
}
