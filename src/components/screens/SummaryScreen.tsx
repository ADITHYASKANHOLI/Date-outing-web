import { useState } from 'react'
import { useApp } from '../../context/AppContext'

export default function SummaryScreen() {
  const {
    selectedRestaurant,
    selectedDate,
    selectedTime,
    goTo,
    submitPlan,
    submissionStatus,
    submissionError,
  } = useApp()

  const [localNotice, setLocalNotice] = useState<string | null>(null)
  const isSending = submissionStatus === 'sending'

  const formatDate = (d: Date | null) => {
    if (!d) return '—'
    return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })
  }

  const handleLockItIn = async () => {
    if (isSending) return
    setLocalNotice(null)

    const success = await submitPlan()
    if (!success) {
      setLocalNotice("Your plan is saved, but the notification couldn't be sent right now.")
      // Gracefully advance to confirmation after brief feedback so the user experience is never blocked
      setTimeout(() => {
        goTo('confirmation')
      }, 1000)
    } else {
      goTo('confirmation')
    }
  }

  return (
    <div style={{
      minHeight: '100dvh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '32px 24px',
      background: 'linear-gradient(160deg, #fff5f6 0%, #fbf9f7 50%, #f0eeff 100%)',
    }}>
      <div className="fade-up" style={{ textAlign: 'center', maxWidth: 360, width: '100%' }}>
        <p style={{
          fontSize: 13, fontWeight: 600, letterSpacing: '0.1em',
          color: 'var(--lavender)', marginBottom: 6, textTransform: 'uppercase',
        }}>
          The plan
        </p>
        <h2 className="font-serif" style={{
          fontSize: 'clamp(26px, 8vw, 36px)',
          color: 'var(--rose-dark)',
          fontStyle: 'italic',
          marginBottom: 28,
        }}>
          Okay, we have a plan. 💗
        </h2>

        {/* Summary card */}
        <div className="glass" style={{
          borderRadius: 24,
          padding: '24px',
          marginBottom: 24,
          textAlign: 'left',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {/* Restaurant */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '14px 0',
              borderBottom: '1px solid rgba(221,160,161,0.2)',
            }}>
              <div style={{
                width: 44, height: 44,
                borderRadius: 12,
                background: 'var(--rose-container)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, flexShrink: 0,
              }}>
                {selectedRestaurant?.emoji || '🍽️'}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 11, color: 'var(--lavender)', fontWeight: 600, marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Restaurant</p>
                <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', margin: 0 }}>{selectedRestaurant?.name || '—'}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: 0 }}>📍 {selectedRestaurant?.location}</p>
              </div>
              <button
                onClick={() => goTo('restaurants')}
                disabled={isSending}
                style={{
                  fontSize: 12, color: 'var(--rose)',
                  border: '1px solid var(--rose-container)',
                  borderRadius: 99, padding: '4px 10px',
                  background: 'transparent', cursor: 'pointer', flexShrink: 0,
                }}
              >Change</button>
            </div>

            {/* Date */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '14px 0',
              borderBottom: '1px solid rgba(221,160,161,0.2)',
            }}>
              <div style={{
                width: 44, height: 44,
                borderRadius: 12,
                background: 'var(--lavender-pale)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, flexShrink: 0,
              }}>
                📅
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 11, color: 'var(--lavender)', fontWeight: 600, marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Date</p>
                <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', margin: 0 }}>{formatDate(selectedDate)}</p>
              </div>
              <button
                onClick={() => goTo('datetime')}
                disabled={isSending}
                style={{
                  fontSize: 12, color: 'var(--rose)',
                  border: '1px solid var(--rose-container)',
                  borderRadius: 99, padding: '4px 10px',
                  background: 'transparent', cursor: 'pointer', flexShrink: 0,
                }}
              >Change</button>
            </div>

            {/* Time */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '14px 0',
            }}>
              <div style={{
                width: 44, height: 44,
                borderRadius: 12,
                background: 'rgba(254,214,217,0.5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, flexShrink: 0,
              }}>
                🕐
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 11, color: 'var(--lavender)', fontWeight: 600, marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Time</p>
                <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', margin: 0 }}>{selectedTime || '—'}</p>
              </div>
              <button
                onClick={() => goTo('datetime')}
                disabled={isSending}
                style={{
                  fontSize: 12, color: 'var(--rose)',
                  border: '1px solid var(--rose-container)',
                  borderRadius: 99, padding: '4px 10px',
                  background: 'transparent', cursor: 'pointer', flexShrink: 0,
                }}
              >Change</button>
            </div>
          </div>
        </div>

        <p style={{
          fontSize: 14, color: 'var(--text-muted)',
          fontStyle: 'italic', marginBottom: 20,
          lineHeight: 1.6,
        }}>
          Good food. Good company. Good evening. 🌆
        </p>

        {/* Fallback Notice */}
        {(localNotice || submissionError) && (
          <div style={{
            marginBottom: 16,
            padding: '10px 14px',
            borderRadius: 14,
            background: 'rgba(254,214,217,0.7)',
            border: '1px solid var(--rose-light)',
            fontSize: 13,
            color: 'var(--rose-dark)',
            lineHeight: 1.4,
          }}>
            {localNotice || submissionError}
          </div>
        )}

        <button
          className="btn-rose"
          style={{
            width: '100%',
            maxWidth: 300,
            fontSize: 16,
            opacity: isSending ? 0.75 : 1,
            cursor: isSending ? 'not-allowed' : 'pointer',
          }}
          disabled={isSending}
          onClick={handleLockItIn}
        >
          {isSending ? 'Locking it in... ✨' : 'Lock it in ✨'}
        </button>
      </div>
    </div>
  )
}
