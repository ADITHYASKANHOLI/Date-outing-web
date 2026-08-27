import { useApp } from '../../context/AppContext'

export default function YesScreen() {
  const { goTo } = useApp()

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
      <div className="pop-in" style={{ textAlign: 'center', maxWidth: 320 }}>
        <div style={{ fontSize: 52, marginBottom: 16 }}>🎉</div>
        <h2 className="font-serif" style={{
          fontSize: 'clamp(28px, 8vw, 38px)',
          color: 'var(--rose-dark)',
          fontStyle: 'italic',
          marginBottom: 12,
          lineHeight: 1.2,
        }}>
          YAY.
        </h2>
        <p style={{ fontSize: 16, color: 'var(--text)', marginBottom: 8, fontWeight: 500 }}>
          Okay, now we have one serious problem.
        </p>
        <p style={{ fontSize: 16, color: 'var(--text-muted)', marginBottom: 40, lineHeight: 1.5 }}>
          Where are we eating? 🤔
        </p>

        <button
          className="btn-rose"
          style={{ width: '100%', maxWidth: 280, fontSize: 15 }}
          onClick={() => goTo('restaurants')}
        >
          Let&apos;s pick a spot 🍽️
        </button>
      </div>
    </div>
  )
}
