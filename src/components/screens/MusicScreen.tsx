import { useApp } from '../../context/AppContext'

export default function MusicScreen() {
  const {
    goTo,
    isPlaying,
    isLoading,
    hasAudioError,
    audioErrorMessage,
    isMuted,
    volume,
    setVolume,
    togglePlay,
    toggleMute,
    retryMusic,
  } = useApp()

  const handlePlayClick = () => {
    if (hasAudioError) {
      retryMusic()
    } else {
      togglePlay()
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
      background: 'linear-gradient(160deg, #fff0f5 0%, #fbf9f7 50%, #f0eeff 100%)',
      position: 'relative',
    }}>
      <div className="fade-up" style={{ textAlign: 'center', maxWidth: 340, width: '100%' }}>
        <p style={{
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: '0.1em',
          color: 'var(--lavender)',
          marginBottom: 8,
          textTransform: 'uppercase',
        }}>
          First things first...
        </p>
        <h2 className="font-serif" style={{
          fontSize: 'clamp(26px, 7vw, 36px)',
          color: 'var(--rose-dark)',
          marginBottom: 4,
          fontStyle: 'italic',
        }}>
          Put on your headphones
        </h2>
        <p style={{ fontSize: 22, marginBottom: 36 }}>🎧</p>

        {/* Vinyl Player */}
        <div className="glass" style={{
          borderRadius: 24,
          padding: '26px 20px',
          marginBottom: 28,
          position: 'relative',
        }}>
          {/* Vinyl disc */}
          <div style={{
            width: 140, height: 140,
            borderRadius: '50%',
            background: 'radial-gradient(circle at 50% 50%, #fff 8%, #2a2a2a 9%, #2a2a2a 30%, #383838 31%, #383838 50%, #454545 51%, #454545 70%, #2a2a2a 71%)',
            margin: '0 auto 18px',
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
          <p style={{ fontWeight: 600, fontSize: 15, color: 'var(--rose-dark)', marginBottom: 2 }}>
            Layana&apos;s Vibe
          </p>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
            {isLoading
              ? 'Loading audio...'
              : isPlaying
              ? 'Now Playing 🎵'
              : 'Tap play to begin ✨'}
          </p>

          {/* Equalizer bars */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 4, height: 24, marginBottom: 18 }}>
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
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', alignItems: 'center' }}>
            <button
              onClick={handlePlayClick}
              aria-label={isPlaying ? 'Pause music' : 'Play music'}
              style={{
                width: 54, height: 54,
                borderRadius: '50%',
                background: 'var(--rose)',
                border: 'none',
                color: '#fff',
                fontSize: 20,
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(130,81,82,0.4)',
                transition: 'transform 0.15s, background 0.15s',
              }}
              onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.93)')}
              onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
            >
              {isLoading ? '⏳' : isPlaying ? '⏸' : '▶'}
            </button>
            <button
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute music' : 'Mute music'}
              style={{
                width: 54, height: 54,
                borderRadius: '50%',
                background: 'var(--cream-dark)',
                border: '1.5px solid var(--rose-container)',
                color: 'var(--rose)',
                fontSize: 18,
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'transform 0.15s',
              }}
              onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.93)')}
              onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
            >
              {isMuted ? '🔇' : '🔊'}
            </button>
          </div>

          {/* Volume Slider */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            marginTop: 18,
            paddingTop: 12,
            borderTop: '1px solid rgba(221,160,161,0.2)',
          }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>🔈</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              style={{
                width: 140,
                accentColor: 'var(--rose)',
                cursor: 'pointer',
              }}
              aria-label="Volume slider"
            />
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>🔊</span>
          </div>

          {/* Error Message */}
          {hasAudioError && (
            <div style={{
              marginTop: 14,
              padding: '8px 12px',
              borderRadius: 12,
              background: 'rgba(254,214,217,0.7)',
              border: '1px solid var(--rose-light)',
              fontSize: 12,
              color: 'var(--rose-dark)',
              lineHeight: 1.4,
            }}>
              {audioErrorMessage || "Music couldn't load — tap play to try again."}
            </div>
          )}
        </div>

        <button
          className="btn-rose"
          style={{ width: '100%', maxWidth: 280 }}
          onClick={() => goTo('mood')}
        >
          I&apos;m listening ✨
        </button>
        <button
          className="btn-ghost"
          style={{ width: '100%', maxWidth: 280, marginTop: 10 }}
          onClick={() => goTo('mood')}
        >
          Skip for now
        </button>
      </div>
    </div>
  )
}
