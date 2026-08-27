import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { RESTAURANTS, CUISINE_FILTERS } from '../../data/restaurants'

export default function RestaurantsScreen() {
  const { setRestaurant, goTo } = useApp()
  const [activeFilter, setActiveFilter] = useState('All')
  const [hovered, setHovered] = useState<string | null>(null)

  const filtered = activeFilter === 'All'
    ? RESTAURANTS
    : RESTAURANTS.filter(r => r.cuisine.includes(activeFilter))

  const handleSelect = (r: typeof RESTAURANTS[0]) => {
    setRestaurant(r)
    goTo('choice')
  }

  return (
    <div style={{
      minHeight: '100dvh',
      background: 'linear-gradient(160deg, #fff5f6 0%, #fbf9f7 80%)',
      paddingBottom: 40,
    }}>
      {/* Header */}
      <div style={{
        padding: '40px 20px 16px',
        textAlign: 'center',
        position: 'sticky', top: 0, zIndex: 10,
        background: 'rgba(251,249,247,0.9)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(221,160,161,0.15)',
      }}>
        <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.1em', color: 'var(--lavender)', marginBottom: 4, textTransform: 'uppercase' }}>
          Kozhikode picks
        </p>
        <h2 className="font-serif" style={{
          fontSize: 'clamp(22px, 6vw, 30px)',
          color: 'var(--rose-dark)',
          fontStyle: 'italic',
          marginBottom: 16,
        }}>
          Where are we eating?
        </h2>

        {/* Filter chips */}
        <div style={{
          display: 'flex',
          gap: 8,
          overflowX: 'auto',
          paddingBottom: 4,
          scrollbarWidth: 'none',
          justifyContent: 'flex-start',
        }}>
          {CUISINE_FILTERS.map(f => (
            <button
              key={f}
              className={`chip${activeFilter === f ? ' active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div style={{ padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map(r => (
          <div
            key={r.id}
            className="glass"
            style={{
              borderRadius: 20,
              padding: '20px',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
              transform: hovered === r.id ? 'translateY(-2px)' : 'translateY(0)',
              boxShadow: hovered === r.id
                ? '0 12px 40px rgba(130,81,82,0.18)'
                : '0 4px 16px rgba(130,81,82,0.08)',
            }}
            onMouseEnter={() => setHovered(r.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              {/* Emoji icon */}
              <div style={{
                width: 52, height: 52,
                borderRadius: 14,
                background: 'var(--rose-container)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 24,
                flexShrink: 0,
              }}>
                {r.emoji}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                  <h3 style={{
                    fontSize: 15, fontWeight: 700, color: 'var(--text)',
                    margin: 0, lineHeight: 1.3,
                  }}>
                    {r.name}
                  </h3>
                  <span style={{
                    fontSize: 12, color: 'var(--lavender)',
                    fontWeight: 600, flexShrink: 0,
                    background: 'var(--lavender-pale)',
                    padding: '2px 8px', borderRadius: 99,
                  }}>
                    {r.priceCategory}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '6px 0' }}>
                  {r.cuisine.map(c => (
                    <span key={c} style={{
                      fontSize: 11, fontWeight: 600,
                      background: 'var(--rose-container)',
                      color: 'var(--rose-dark)',
                      padding: '2px 8px', borderRadius: 99,
                    }}>
                      {c}
                    </span>
                  ))}
                </div>

                <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: '4px 0 12px', lineHeight: 1.5 }}>
                  📍 {r.location}
                </p>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: '0 0 14px', lineHeight: 1.55 }}>
                  {r.description}
                </p>

                <button
                  className="btn-rose"
                  style={{ padding: '10px 20px', fontSize: 13, width: '100%' }}
                  onClick={() => handleSelect(r)}
                >
                  Pick this one ✓
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
