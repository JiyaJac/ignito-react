import { useEffect, useState } from 'react'

const LAUNCH_DATE = new Date('2026-10-17T00:00:00+05:30').getTime()

function getRemaining() {
  const diff = Math.max(0, LAUNCH_DATE - Date.now())
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    mins: Math.floor((diff % 3600000) / 60000),
    secs: Math.floor((diff % 60000) / 1000),
  }
}

export default function Countdown() {
  const [time, setTime] = useState(getRemaining())

  useEffect(() => {
    const id = setInterval(() => setTime(getRemaining()), 1000)
    return () => clearInterval(id)
  }, [])

  const units = [
    { label: 'DAYS', value: time.days },
    { label: 'HRS', value: time.hours },
    { label: 'MIN', value: time.mins },
    { label: 'SEC', value: time.secs },
  ]

  return (
    <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
      {units.map((u) => (
        <div key={u.label} className="digit-box rounded-xl py-4 text-center">
          <div className="font-mono text-2xl sm:text-3xl font-semibold">{String(u.value).padStart(2, '0')}</div>
          <div className="mono-tag text-[10px] text-mist mt-1">{u.label}</div>
        </div>
      ))}
    </div>
  )
}
