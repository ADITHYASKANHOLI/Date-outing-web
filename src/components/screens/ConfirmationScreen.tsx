import { useEffect, useRef } from 'react'
import { useApp } from '../../context/AppContext'

export default function ConfirmationScreen() {
  const { selectedRestaurant, selectedDate, selectedTime, reset, goTo, submissionStatus } = useApp()
  const firedRef = useRef(false)

  const formatDate = (d: Date | null) =>
    d ? d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }) : '—'

  // Confetti on mount
  useEffect(() => {
    if (firedRef.current) return
    firedRef.current = true

    let confetti: ((opts: Record<string, unknown>) => void) | undefined

    import('canvas-confetti').then(m => {
      confetti = m.default as typeof confetti
      const fire = (angle: number, origin: { x: number; y: number }) =>
        confetti?.({
          particleCount: 50,
          angle,
          spread: 60,
          origin,
          colors: ['#825152', '#fed6d9', '#b0adc8', '#dda0a1', '#fff'],
          scalar: 0.9,
        })

      fire(60,  { x: 0, y: 0.6 })
      fire(120, { x: 1, y: 0.6 })
      setTimeout(() => {
        fire(75,  { x: 0.2, y: 0.4 })
        fire(105, { x: 0.8, y: 0.4 })
      }, 300)
    }).catch(() => { /* canvas-confetti not available */ })
  }, [])

  const shareText =
    `It's a plan! 🎉\n\nRestaurant: ${selectedRestaurant?.name}\nDate: ${formatDate(selectedDate)}\nTime: ${selectedTime}\n\nSee you soon, Layana! 💗`

  const handleWhatsApp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank')
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(shareText).catch(() => {})
  }

  return (
    <div style={{
      minHeight: '100dvh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '32px 24px',
      background: 'linear-gradient(160deg, #fff5f6 0%, #fbf9f7 40%, #f0eeff 100%)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative blob */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        background: 'radial-gradient(ellipse at 50% 20%, rgba(254,214,217,0.4) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      <div className="pop-in" style={{ textAlign: 'center', maxWidth: 360, width: '100%', zIndex: 1 }}>
        <div style={{ fontSize: 52, marginBottom: 8 }}>🎉</div>

        <h1 className="font-serif" style={{
          fontSize: 'clamp(28px, 9vw, 40px)',
          color: 'var(--rose-dark)',
          fontStyle: 'italic',
          marginBottom: 6,
          lineHeight: 1.1,
        }}>
          IT&apos;S A PLAN!
        </h1>

        <p style={{ fontSize: 18, color: 'var(--text)', fontWeight: 600, marginBottom: 4 }}>
          See you soon, Layana.
        </p>
        <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 28, fontStyle: 'italic' }}>
          Come hungry. 🍽️
        </p>

        {/* Final summary mini card */}
        <div className="glass" style={{
          borderRadius: 20,
          padding: '18px 20px',
          marginBottom: 20,
          background: 'rgba(254,214,217,0.3)',
          textAlign: 'left',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{ fontSize: 16 }}>{selectedRestaurant?.emoji || '🍽️'}</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>{selectedRestaurant?.name}</span>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{ fontSize: 16 }}>📅</span>
              <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>{formatDate(selectedDate)}</span>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{ fontSize: 16 }}>🕐</span>
              <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>{selectedTime}</span>
            </div>
          </div>
        </div>

        {submissionStatus === 'error' && (
          <p style={{ fontSize: 12, color: 'var(--rose)', fontStyle: 'italic', marginBottom: 18 }}>
            Your plan is confirmed! (Email notification could not be sent right now).
          </p>
        )}

        {/* Share buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center', marginBottom: 20 }}>
          <button
            className="btn-rose"
            style={{ width: '100%', maxWidth: 300 }}
            onClick={handleWhatsApp}
          >
            Share on WhatsApp 📲
          </button>
          <button
            className="btn-ghost"
            style={{ width: '100%', maxWidth: 300 }}
            onClick={handleCopy}
          >
            Copy details 📋
          </button>
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => goTo('summary')}
            style={{
              fontSize: 13, color: 'var(--text-muted)',
              background: 'none', border: 'none', cursor: 'pointer',
              textDecoration: 'underline',
            }}
          >
            Change something
          </button>
          <span style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>·</span>
          <button
            onClick={reset}
            style={{
              fontSize: 13, color: 'var(--text-muted)',
              background: 'none', border: 'none', cursor: 'pointer',
              textDecoration: 'underline',
            }}
          >
            Replay this adventure ↺
          </button>
        </div>
      </div>
    </div>
  )
}
