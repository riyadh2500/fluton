import React, { useState } from 'react'
import CatGuide from '../components/CatGuide.jsx'

const GAMES = [
  {
    id: 'flutonrunner',
    title: 'FLUTON RUNNER 3D',
    subtitle: 'Endless Runner',
    icon: '🏃',
    color: '#00D99A',
    desc: '3D Subway Surfer style! Run forward as Fluton Cat, switch lanes, jump over obstacles, slide under barriers, collect Fluton coins!',
    controls: '← → to switch lanes · ↑/Space to Jump · ↓ to Slide',
    mechanics: ['Jump over low obstacles', 'Slide under tall obstacles', 'Collect 💰 Fluton coins', 'Speed increases over time', 'Full 3D graphics with Three.js'],
    highScoreKey: 'flutonrunner_hi',
  },
]

export default function ArcadeHub({ save, goTo, showToast }) {
  const [hover, setHover] = useState(null)

  function getHiScore(key) {
    try { return parseInt(localStorage.getItem(key) || '0') } catch { return 0 }
  }

  return (
    <div style={{ minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      {/* Header */}
      <div style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: 16,
        borderBottom: '1px solid #1a3028', background: 'rgba(8,11,10,.95)', backdropFilter: 'blur(10px)' }}>
        <button className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: 11 }}
          onClick={() => goTo('menu')}>← Menu</button>
        <div style={{ fontFamily: 'Orbitron,sans-serif', fontSize: 16, fontWeight: 900,
          background: 'linear-gradient(135deg, #ff4455, #ff8800)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          🕹️ ARCADE GAMES
        </div>
        <div style={{ marginLeft: 'auto', fontSize: 11, color: '#87918C' }}>
          Lv <strong style={{ color: '#00D99A' }}>{save.player.level}</strong> · {save.stats.totalXp.toLocaleString()} XP
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
        <div style={{ marginBottom: 28 }}>
          <CatGuide
            message="Three real arcade games. Each one teaches Fluton's privacy mechanics through actual gameplay. Pick your challenge."
            expression="excited"
            size={100}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
          {GAMES.map(g => {
            const hi = getHiScore(g.highScoreKey)
            const isHover = hover === g.id
            return (
              <div key={g.id}
                onMouseEnter={() => setHover(g.id)}
                onMouseLeave={() => setHover(null)}
                style={{
                  background: isHover
                    ? `linear-gradient(135deg, ${g.color}20, ${g.color}08)`
                    : 'rgba(16,23,20,.8)',
                  border: `2px solid ${isHover ? g.color : '#1a3028'}`,
                  borderRadius: 16,
                  padding: 24,
                  cursor: 'pointer',
                  transition: 'all .3s',
                  transform: isHover ? 'translateY(-6px)' : 'none',
                  boxShadow: isHover ? `0 12px 40px ${g.color}33` : 'none',
                }}
                onClick={() => goTo(g.id)}
              >
                {/* Game icon + cat */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 60, height: 60, background: `${g.color}22`,
                    border: `2px solid ${g.color}`, borderRadius: 12,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, flexShrink: 0 }}>
                    {g.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Orbitron,sans-serif', fontSize: 13, fontWeight: 900,
                      color: g.color, letterSpacing: 1 }}>{g.title}</div>
                    <div style={{ fontSize: 10, color: '#87918C', letterSpacing: 2, marginTop: 2 }}>
                      {g.subtitle.toUpperCase()}
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: 12, color: '#87918C', lineHeight: 1.6, marginBottom: 16 }}>{g.desc}</p>

                {/* Mechanics */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 16 }}>
                  {g.mechanics.map((m, i) => (
                    <div key={i} style={{ fontSize: 11, color: '#c8e0ff' }}>
                      <span style={{ color: g.color }}>→ </span>{m}
                    </div>
                  ))}
                </div>

                {/* Controls */}
                <div style={{ padding: '8px 10px', background: 'rgba(0,0,0,.3)', borderRadius: 6,
                  fontSize: 10, color: '#87918C', marginBottom: 16, lineHeight: 1.5 }}>
                  🎮 {g.controls}
                </div>

                {/* High score + play button */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: 9, color: '#87918C', letterSpacing: 2 }}>BEST SCORE</div>
                    <div style={{ fontFamily: 'Orbitron,sans-serif', fontSize: 18, color: g.color, fontWeight: 700 }}>
                      {hi.toLocaleString()}
                    </div>
                  </div>
                  <div style={{
                    background: `linear-gradient(135deg, ${g.color}, ${g.color}aa)`,
                    color: '#000', fontFamily: 'Orbitron,sans-serif', fontSize: 11, fontWeight: 700,
                    padding: '10px 20px', borderRadius: 8, letterSpacing: 1,
                    boxShadow: isHover ? `0 4px 16px ${g.color}66` : 'none',
                    transition: 'all .2s',
                  }}>
                    ▶ PLAY
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Footer note */}
        <div style={{ marginTop: 32, padding: 16, background: 'rgba(0,217,154,.04)',
          border: '1px solid rgba(0,217,154,.15)', borderRadius: 10, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: '#87918C' }}>
            Scores are saved locally · No internet required · Fluton educational simulations
          </div>
        </div>
      </div>
    </div>
  )
}
