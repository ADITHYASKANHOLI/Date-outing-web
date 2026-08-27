import { useApp } from '../context/AppContext'
import type { Step } from '../context/AppContext'

const BACK_MAP: Partial<Record<Step, Step>> = {
  music: 'home',
  mood: 'music',
  invite: 'mood',
  no: 'invite',
  yes: 'invite',
  restaurants: 'yes',
  choice: 'restaurants',
  datetime: 'choice',
  summary: 'datetime',
  confirmation: 'summary',
}

export default function TopBar() {
  const { step, goTo, isMuted, toggleMute, isPlaying } = useApp()
  const backStep = BACK_MAP[step]

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      height: 56,
      display: 'flex', alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 16px',
      background: 'rgba(251,249,247,0.85)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(221,160,161,0.15)',
      maxWidth: '100%',
    }}>
      {/* Back button */}
      <div style={{ width: 40 }}>
        {backStep && (
          <button
            onClick={() => goTo(backStep)}
            style={{
              width: 36, height: 36, borderRadius: '50%',
              border: '1.5px solid var(--rose-container)',
              background: 'transparent', cursor: 'pointer',
              color: 'var(--rose)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18,
            }}
          >
            ‹
          </button>
        )}
      </div>

      {/* Title */}
      <span className="font-serif" style={{
        fontSize: 17, color: 'var(--rose-dark)', fontStyle: 'italic', fontWeight: 600,
      }}>
        Layana
      </span>

      {/* Mute toggle — only show after music screen */}
      <div style={{ width: 40, display: 'flex', justifyContent: 'flex-end' }}>
        {step !== 'home' && (
          <button
            onClick={toggleMute}
            style={{
              width: 36, height: 36, borderRadius: '50%',
              border: '1.5px solid var(--rose-container)',
              background: 'transparent', cursor: 'pointer',
              color: 'var(--rose)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 14, position: 'relative',
            }}
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? '🔇' : isPlaying ? '🔊' : '🔈'}
          </button>
        )}
      </div>
    </div>
  )
}
