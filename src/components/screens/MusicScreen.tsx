import { useState, useEffect } from 'react'
import { useApp } from '../../context/AppContext'

export default function MusicScreen() {
  const { goTo, startMusic, isPlaying, isMuted, toggleMute, audioRef } = useApp()
  const [hasInteracted, setHasInteracted] = useState(false)
  const [audioError, setAudioError] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const handleError = () => setAudioError(true)
    audio.addEventListener('error', handleError)
    return () => audio.removeEventListener('error', handleError)
  }, [audioRef])

  const handlePlay = () => {
    setHasInteracted(true)
    startMusic()
  }

  return (
    <div style={{
      minHeight: '100dvh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '32px 24px',
      background: 'linear-gradient(160deg, #fff0f5 0%, #fbf9f7 50%, #f0eeff 100%)',
      position: 'relative',
    }}>
      <div className="fade-up" style={{ textAlign: 'center', maxWidth: 340, width: '100%' }}>
        <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.1em', color: 'var(--lavender)', marginBottom: 8, textTransform: 'uppercase' }}>
          First things first...
        </p>
        <h2 className="font-serif" style={{ fontSize: 'clamp(26px, 7vw, 36px)', color: 'var(--rose-dark)', marginBottom: 4, fontStyle: 'italic' }}>
          Put on your headphones
        </h2>
        <p style={{ fontSize: 22, marginBottom: 40 }}>🎧</p>

        {/* Vinyl Player */}
        <div className="glass" style={{
          borderRadius: 24,
          padding: '28px 24px',
          marginBottom: 32,
          position: 'relative',
        }}>
          {/* Vinyl disc */}
          <div style={{
            width: 140, height: 140,
            borderRadius: '50%',
            background: 'radial-gradient(circle at 50% 50%, #fff 8%, #2a2a2a 9%, #2a2a2a 30%, #383838 31%, #383838 50%, #454545 51%, #454545 70%, #2a2a2a 71%)',
            margin: '0 auto 20px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }} className={isPlaying ? 'spin-slow' : ''}>
            <div style={{
              width: 24, height: 24,
              borderRadius: '50%',
              background: 'var(--rose-container)',
              border: '2px solid var(--rose-light)',
            }} />
          </div>

          {/* Track info */}
          <p style={{ fontWeight: 600, fontSize: 15, color: 'var(--rose-dark)', marginBottom: 4 }}>
            Layana&apos;s Vibe
          </p>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 20 }}>
            {audioError ? '(File not found — add your MP3!)' : 'invitation-song.mp3'}
          </p>

          {/* Equalizer bars */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 4, height: 24, marginBottom: 20 }}>
            {[0.4, 0.8, 0.6, 1.0, 0.5, 0.9, 0.3, 0.7].map((h, i) => (
              <div key={i} style={{
                width: 4,
                height: `${h * 100}%`,
                background: `var(--rose)`,
                borderRadius: 2,
                opacity: isPlaying ? 1 : 0.25,
                transformOrigin: 'bottom',
                animation: isPlaying ? `eq-bounce ${0.5 + i * 0.08}s ease-in-out ${i * 0.05}s infinite alternate` : 'none',
              }} />
            ))}
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button
              onClick={handlePlay}
              disabled={audioError}
              style={{
                width: 52, height: 52,
                borderRadius: '50%',
                background: audioError ? '#ddd' : 'var(--rose)',
                border: 'none',
                color: '#fff',
                fontSize: 20,
                cursor: audioError ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: audioError ? 'none' : '0 4px 16px rgba(130,81,82,0.4)',
                transition: 'transform 0.15s',
              }}
              onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.93)')}
              onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
            >
              {isPlaying ? '⏸' : '▶'}
            </button>
            <button
              onClick={toggleMute}
              style={{
                width: 52, height: 52,
                borderRadius: '50%',
                background: 'var(--cream-dark)',
                border: '1.5px solid var(--rose-container)',
                color: 'var(--rose)',
                fontSize: 18,
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              {isMuted ? '🔇' : '🔊'}
            </button>
          </div>
        </div>

        {!hasInteracted && (
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 24, fontStyle: 'italic' }}>
            Press play, then continue 🎵
          </p>
        )}

        <button className="btn-rose" style={{ width: '100%', maxWidth: 280 }}
          onClick={() => goTo('mood')}>
          I&apos;m listening ✨
        </button>
        <button className="btn-ghost" style={{ width: '100%', maxWidth: 280, marginTop: 12 }}
          onClick={() => goTo('mood')}>
          Skip for now
        </button>
      </div>
    </div>
  )
}
