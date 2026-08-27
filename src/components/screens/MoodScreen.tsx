import { useState } from 'react'
import { useApp } from '../../context/AppContext'

const MOODS = [
  { emoji: '😊', label: 'Happy', response: "A happy Layana = perfect evening energy. Let's make it even better 🌟" },
  { emoji: '🥰', label: 'Feeling cute', response: "Obviously you are 💅 This plan is going to suit you perfectly." },
  { emoji: '😴', label: 'Sleepy', response: "Good food will fix that 100%. Trust. 🍽️" },
  { emoji: '😌', label: 'Chillin\'', response: "Exactly the vibe. A relaxed evening, good food, zero stress 🌿" },
  { emoji: '🤪', label: 'Chaotic', response: "Okay chaotic energy + good food = the funniest evening ever 😂" },
  { emoji: '✨', label: 'Main character', response: "You're always the main character, Layana 👑 Let's plan accordingly." },
]

export default function MoodScreen() {
  const { goTo, setMood } = useApp()
  const [selected, setSelected] = useState<string | null>(null)
  const [response, setResponse] = useState<string | null>(null)

  const handleSelect = (mood: typeof MOODS[0]) => {
    setSelected(mood.label)
    setMood(mood.label)
    setResponse(mood.response)
  }

  return (
    <div style={{
      minHeight: '100dvh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '40px 20px 32px',
      background: 'linear-gradient(160deg, #fff5f6 0%, #fbf9f7 60%, #f5f4ff 100%)',
    }}>
      <div className="fade-up" style={{ textAlign: 'center', width: '100%', maxWidth: 380 }}>
        <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.1em', color: 'var(--lavender)', marginBottom: 6, textTransform: 'uppercase' }}>
          Before I ask you something...
        </p>
        <h2 className="font-serif" style={{ fontSize: 'clamp(24px, 7vw, 32px)', color: 'var(--rose-dark)', marginBottom: 28, fontStyle: 'italic' }}>
          How&apos;s your mood today?
        </h2>

        {/* Bento grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 12,
          marginBottom: 24,
        }}>
          {MOODS.map(mood => (
            <button
              key={mood.label}
              onClick={() => handleSelect(mood)}
              style={{
                background: selected === mood.label
                  ? 'linear-gradient(135deg, var(--rose-container), #fce8f0)'
                  : 'rgba(255,255,255,0.75)',
                backdropFilter: 'blur(12px)',
                border: selected === mood.label
                  ? '2px solid var(--rose-light)'
                  : '1.5px solid rgba(221,160,161,0.3)',
                borderRadius: 20,
                padding: '18px 12px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                textAlign: 'center',
                boxShadow: selected === mood.label
                  ? '0 4px 20px rgba(130,81,82,0.15)'
                  : '0 2px 10px rgba(130,81,82,0.06)',
                transform: selected === mood.label ? 'scale(1.02)' : 'scale(1)',
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 6 }}>{mood.emoji}</div>
              <div style={{
                fontSize: 13, fontWeight: 600,
                color: selected === mood.label ? 'var(--rose-dark)' : 'var(--text)',
              }}>
                {mood.label}
              </div>
            </button>
          ))}
        </div>

        {/* Response bubble */}
        {response && (
          <div className="glass fade-up" style={{
            borderRadius: 16,
            padding: '16px 20px',
            marginBottom: 24,
            background: 'rgba(254,214,217,0.4)',
            border: '1px solid rgba(221,160,161,0.3)',
            textAlign: 'left',
          }}>
            <p style={{ fontSize: 14, color: 'var(--rose-dark)', lineHeight: 1.55, margin: 0 }}>
              {response}
            </p>
          </div>
        )}

        <button
          className="btn-rose"
          style={{ width: '100%', maxWidth: 300, opacity: selected ? 1 : 0.6 }}
          onClick={() => selected && goTo('invite')}
        >
          Continue →
        </button>
      </div>
    </div>
  )
}
