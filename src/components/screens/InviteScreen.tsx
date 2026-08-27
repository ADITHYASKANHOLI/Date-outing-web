import { useApp } from '../../context/AppContext'

export default function InviteScreen() {
  const { goTo, setInvitationResponse } = useApp()

  return (
    <div style={{
      minHeight: '100dvh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '32px 24px',
      background: 'linear-gradient(160deg, #fff5f6 0%, #fbf9f7 50%, #f0eeff 100%)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative blobs */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: '45%',
        background: 'radial-gradient(ellipse at 60% 0%, rgba(254,214,217,0.5) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="fade-up" style={{ textAlign: 'center', maxWidth: 360, zIndex: 1, width: '100%' }}>
        <p style={{
          fontSize: 13, fontWeight: 600, letterSpacing: '0.1em',
          color: 'var(--lavender)', marginBottom: 8, textTransform: 'uppercase',
        }}>
          One important question...
        </p>
        <h2 className="font-serif" style={{
          fontSize: 'clamp(26px, 8vw, 38px)',
          color: 'var(--rose-dark)',
          fontStyle: 'italic',
          marginBottom: 20,
          lineHeight: 1.2,
        }}>
          Wanna go out for food with me? 🍽️
        </h2>

        <div className="glass" style={{
          borderRadius: 20,
          padding: '20px 24px',
          marginBottom: 36,
          background: 'rgba(255,255,255,0.6)',
        }}>
          <p style={{ fontSize: 15, color: 'var(--text-muted)', lineHeight: 1.65, margin: 0 }}>
            Just a friends&apos; date. Good food, random conversations,
            laughs and a nice evening in Kozhikode. 🌆
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <button
            className="btn-rose"
            style={{ width: '100%', maxWidth: 300, fontSize: 16, padding: '16px 32px' }}
            onClick={() => {
              setInvitationResponse('yes')
              goTo('yes')
            }}
          >
            YES, LET&apos;S GO 💗
          </button>
          <button
            className="btn-ghost"
            style={{ width: '100%', maxWidth: 300 }}
            onClick={() => {
              setInvitationResponse('no')
              goTo('no')
            }}
          >
            NO 🙃
          </button>
        </div>
      </div>
    </div>
  )
}
