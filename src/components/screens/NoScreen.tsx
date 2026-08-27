import { useApp } from '../../context/AppContext'

export default function NoScreen() {
  const { goTo, noStage, setNoStage, setInvitationResponse } = useApp()

  if (noStage === 'final') {
    return (
      <div style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 24px',
        background: 'linear-gradient(160deg, #f5f4ff 0%, #fbf9f7 60%)',
      }}>
        <div className="fade-up" style={{ textAlign: 'center', maxWidth: 320 }}>
          <div style={{ fontSize: 52, marginBottom: 16 }}>😭</div>
          <h2 className="font-serif" style={{
            fontSize: 28, color: 'var(--rose-dark)', fontStyle: 'italic', marginBottom: 12,
          }}>
            Okay fine 😭
          </h2>
          <p style={{ fontSize: 16, color: 'var(--text-muted)', marginBottom: 8, lineHeight: 1.6 }}>
            No pressure. I respect it.
          </p>
          <p style={{ fontSize: 14, color: 'var(--lavender)', marginBottom: 36, fontStyle: 'italic' }}>
            The offer stands whenever you&apos;re ready 💗
          </p>
          <button
            className="btn-ghost"
            onClick={() => { setNoStage('first'); goTo('invite') }}
            style={{ width: '100%', maxWidth: 260 }}
          >
            Go back
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      minHeight: '100dvh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '32px 24px',
      background: 'linear-gradient(160deg, #fff0f5 0%, #fbf9f7 60%, #f5f4ff 100%)',
    }}>
      <div className="fade-up" style={{ textAlign: 'center', maxWidth: 320 }}>
        <div style={{ fontSize: 52, marginBottom: 16 }}>😭</div>
        <h2 className="font-serif" style={{
          fontSize: 'clamp(26px, 8vw, 34px)',
          color: 'var(--rose-dark)',
          fontStyle: 'italic',
          marginBottom: 12,
        }}>
          Pleaseeee cutieeee 😭
        </h2>

        <div className="glass" style={{
          borderRadius: 20,
          padding: '18px 22px',
          marginBottom: 32,
        }}>
          <p style={{ fontSize: 15, color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
            At least think about it once? It&apos;ll be fun, I promise 🌟
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <button
            className="btn-rose"
            style={{ width: '100%', maxWidth: 300 }}
            onClick={() => {
              setInvitationResponse('yes')
              goTo('yes')
            }}
          >
            Okay okay, I&apos;ll think about it 💗
          </button>
          <button
            className="btn-ghost"
            style={{ width: '100%', maxWidth: 300 }}
            onClick={() => setNoStage('final')}
          >
            Still no 😭
          </button>
        </div>
      </div>
    </div>
  )
}
