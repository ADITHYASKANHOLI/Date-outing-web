import { useState } from 'react'
import { useApp } from '../../context/AppContext'

const TIMES = ['6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM']

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay()
}

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December']
const DAY_NAMES = ['Su','Mo','Tu','We','Th','Fr','Sa']

export default function DateTimeScreen() {
  const { setDate, setTime, selectedDate, selectedTime, goTo } = useApp()
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())

  const daysInMonth = getDaysInMonth(viewYear, viewMonth)
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth)

  const handlePrevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1) }
    else setViewMonth(m => m - 1)
  }
  const handleNextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1) }
    else setViewMonth(m => m + 1)
  }

  const handleDayClick = (day: number) => {
    const d = new Date(viewYear, viewMonth, day)
    if (d < today) return
    setDate(d)
  }

  const canContinue = selectedDate && selectedTime

  return (
    <div style={{
      minHeight: '100dvh',
      background: 'linear-gradient(160deg, #fff5f6 0%, #fbf9f7 80%)',
      padding: '40px 20px 40px',
    }}>
      <div className="fade-up" style={{ maxWidth: 380, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.1em', color: 'var(--lavender)', marginBottom: 4, textTransform: 'uppercase' }}>
            Almost there...
          </p>
          <h2 className="font-serif" style={{
            fontSize: 'clamp(24px, 7vw, 32px)',
            color: 'var(--rose-dark)',
            fontStyle: 'italic',
          }}>
            Pick a date &amp; time 📅
          </h2>
        </div>

        {/* Calendar */}
        <div className="glass" style={{ borderRadius: 24, padding: '20px', marginBottom: 16 }}>
          {/* Month nav */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <button
              onClick={handlePrevMonth}
              style={{
                width: 36, height: 36, borderRadius: '50%',
                border: '1.5px solid var(--rose-container)',
                background: 'transparent', cursor: 'pointer',
                fontSize: 16, color: 'var(--rose)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >‹</button>
            <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--rose-dark)' }}>
              {MONTH_NAMES[viewMonth]} {viewYear}
            </span>
            <button
              onClick={handleNextMonth}
              style={{
                width: 36, height: 36, borderRadius: '50%',
                border: '1.5px solid var(--rose-container)',
                background: 'transparent', cursor: 'pointer',
                fontSize: 16, color: 'var(--rose)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >›</button>
          </div>

          {/* Day headers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: 8 }}>
            {DAY_NAMES.map(d => (
              <div key={d} style={{
                textAlign: 'center', fontSize: 11, fontWeight: 700,
                color: 'var(--lavender)', padding: '4px 0',
              }}>
                {d}
              </div>
            ))}
          </div>

          {/* Days grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2 }}>
            {/* Empty cells */}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`e${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              const thisDate = new Date(viewYear, viewMonth, day)
              const isPast = thisDate < today
              const isToday = thisDate.getTime() === today.getTime()
              const isSelected = selectedDate &&
                selectedDate.getFullYear() === viewYear &&
                selectedDate.getMonth() === viewMonth &&
                selectedDate.getDate() === day

              return (
                <button
                  key={day}
                  onClick={() => handleDayClick(day)}
                  className={`cal-day${isPast ? ' cal-disabled' : ''}${isToday ? ' cal-today' : ''}${isSelected ? ' cal-selected' : ''}`}
                  style={{ border: 'none', background: 'none', width: '100%' }}
                >
                  {day}
                </button>
              )
            })}
          </div>
        </div>

        {/* Time slots */}
        <div className="glass" style={{ borderRadius: 20, padding: '18px 20px', marginBottom: 24 }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--rose-dark)', marginBottom: 12 }}>
            Evening time
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {TIMES.map(t => (
              <button
                key={t}
                className={`chip${selectedTime === t ? ' active' : ''}`}
                onClick={() => setTime(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <button
          className="btn-rose"
          style={{
            width: '100%',
            opacity: canContinue ? 1 : 0.55,
            cursor: canContinue ? 'pointer' : 'not-allowed',
          }}
          onClick={() => canContinue && goTo('summary')}
        >
          {canContinue ? 'Looks good! →' : 'Pick a date and time'}
        </button>
      </div>
    </div>
  )
}
