import { useApp } from '../../context/AppContext'

export default function HomeScreen() {
  const { goTo, playMusic } = useApp()

  const handleOpen = () => {
    playMusic()
    goTo('music')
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
      {/* Decorative blobs */}
      <div style={{
        position: 'absolute', top: '-80px', right: '-80px',
        width: 280, height: 280,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(221,160,161,0.25) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-60px', left: '-60px',
        width: 220, height: 220,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(176,173,200,0.20) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="fade-up" style={{ textAlign: 'center', maxWidth: 340, zIndex: 1 }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          background: 'rgba(254,214,217,0.7)',
          border: '1px solid rgba(221,160,161,0.4)',
          borderRadius: 999,
          padding: '6px 14px',
          marginBottom: 28,
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: '0.08em',
          color: 'var(--rose-dark)',
          backdropFilter: 'blur(8px)',
        }}>
          💗 A SPECIAL INVITE
        </div>

        <h1 className="font-serif" style={{
          fontSize: 'clamp(36px, 10vw, 48px)',
          fontWeight: 700,
          color: 'var(--rose-dark)',
          lineHeight: 1.15,
          marginBottom: 16,
          fontStyle: 'italic',
        }}>
          Hey Layana...
        </h1>

        <p style={{
          fontSize: 17,
          color: 'var(--text-muted)',
          marginBottom: 8,
          fontWeight: 400,
          lineHeight: 1.5,
        }}>
          I made something for you.
        </p>
        <p style={{
          fontSize: 15,
          color: 'var(--lavender)',
          marginBottom: 44,
          fontStyle: 'italic',
        }}>
          Give me 2 minutes.
        </p>

        <button className="btn-rose" style={{ width: '100%', maxWidth: 280, fontSize: 16 }}
          onClick={handleOpen}>
          Open it ✨
        </button>
      </div>
    </div>
  )
}
