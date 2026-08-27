import { useApp } from '../../context/AppContext'

export default function ChoiceScreen() {
  const { selectedRestaurant, goTo } = useApp()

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
        <div style={{ fontSize: 48, marginBottom: 12 }}>👀</div>
        <h2 className="font-serif" style={{
          fontSize: 'clamp(26px, 8vw, 36px)',
          color: 'var(--rose-dark)',
          fontStyle: 'italic',
          marginBottom: 8,
        }}>
          Oooo, good choice.
        </h2>

        <div className="glass" style={{
          borderRadius: 20,
          padding: '20px 24px',
          marginBottom: 32,
          background: 'rgba(254,214,217,0.35)',
        }}>
          <div style={{ fontSize: 28, marginBottom: 8 }}>
            {selectedRestaurant?.emoji}
          </div>
          <p style={{ fontSize: 16, fontWeight: 700, color: 'var(--rose-dark)', marginBottom: 4 }}>
            {selectedRestaurant?.name}
          </p>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0 }}>
            📍 {selectedRestaurant?.location}
          </p>
        </div>

        <button
          className="btn-rose"
          style={{ width: '100%', maxWidth: 280 }}
          onClick={() => goTo('datetime')}
        >
          Now pick a date 📅
        </button>
        <button
          className="btn-ghost"
          style={{ width: '100%', maxWidth: 280, marginTop: 10 }}
          onClick={() => goTo('restaurants')}
        >
          Actually, change spot
        </button>
      </div>
    </div>
  )
}
