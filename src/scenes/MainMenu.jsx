import React, { useState, useEffect } from 'react'
import { getLevelTitle } from '../systems/save.js'

const MENU_ITEMS = [
  { id:'dashboard',    label:'Continue Game',        icon:'▶',  color:'#00D99A', desc:'Resume your progress · Quiz & Story', highlight:true },
  { id:'story',        label:'Story Mode',           icon:'📖', color:'#9945ff', desc:'6 Chapters · Missions · Puzzles' },
  { id:'quiz',         label:'Quiz Arena',           icon:'🧠', color:'#00d4ff', desc:'12 Categories · 150+ Questions' },
  { id:'tools',        label:'🛠️ PRIVACY TOOLS',    icon:'🛠️', color:'#ff4455', desc:'Gas Calculator · Privacy Checker · ZK Playground' },
  { id:'minigames',    label:'Mini-Games',           icon:'🎮', color:'#ffdd00', desc:'FHE Lab · ZK Challenge · MEV Defender' },
  { id:'knowledge',    label:'Knowledge Center',     icon:'📚', color:'#18FFB0', desc:'14 Lessons · Interactive Learning' },
  { id:'ecosystem',    label:'Ecosystem Explorer',   icon:'🌐', color:'#00ff88', desc:'Fluton Architecture · Feature Map' },
  { id:'achievements', label:'Achievements',         icon:'🏆', color:'#ffaa00', desc:'9 Achievements · Progress Tracker' },
  { id:'settings',     label:'Settings',             icon:'⚙️', color:'#87918C', desc:'Save · Sound · Display' },
]

export default function MainMenu({ save, goTo }) {
  const [hover, setHover] = useState(null)
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 100); return () => clearTimeout(t) }, [])

  const chapsDone = Object.values(save.chapters).filter(Boolean).length
  const totalXp   = save.stats.totalXp

  return (
    <div style={{ minHeight:'100vh', position:'relative', zIndex:1, display:'flex', flexDirection:'column' }}>
      {/* Top bar */}
      <div style={{ padding:'12px 24px', display:'flex', justifyContent:'space-between', alignItems:'center',
        borderBottom:'1px solid #1a3028', background:'rgba(8,11,10,.8)', backdropFilter:'blur(10px)' }}>
        <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:11, color:'#00D99A', letterSpacing:3 }}>
          ⚡ FLUTON PROTOCOL
        </div>
        <div style={{ display:'flex', gap:16, fontSize:11, color:'#87918C' }}>
          <span>Lv <strong style={{color:'#00D99A'}}>{save.player.level}</strong></span>
          <span>{totalXp.toLocaleString()} XP</span>
          <span>{chapsDone}/6 Chapters</span>
        </div>
      </div>

      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', padding:'40px 24px' }}>

        {/* Hero section */}
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', marginBottom:48,
          opacity: loaded?1:0, transform: loaded?'none':'translateY(-20px)',
          transition:'all .6s ease' }}>

          {/* Cat */}
          <div style={{ position:'relative', marginBottom:20 }}>
            <div style={{
              position:'absolute', inset:-30,
              background:'radial-gradient(circle, rgba(0,217,154,.12), transparent 70%)',
              borderRadius:'50%', animation:'pulse 3s ease-in-out infinite',
            }}/>
            <img src="./assets/images/fluton-cat.png" alt="Fluton Cat"
              style={{ width:160, height:160, objectFit:'contain', position:'relative', zIndex:2,
                filter:'drop-shadow(0 0 24px rgba(0,217,154,.5))',
                animation:'float 4s ease-in-out infinite' }}/>
          </div>

          {/* Title */}
          <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:11, letterSpacing:6,
            color:'rgba(0,217,154,.7)', marginBottom:8 }}>THE FLUTON PROTOCOL</div>
          <h1 style={{ fontFamily:'Orbitron,sans-serif',
            fontSize:'clamp(32px, 7vw, 64px)', fontWeight:900,
            background:'linear-gradient(135deg, #F5F7F6 0%, #00D99A 50%, #18FFB0 100%)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
            lineHeight:1.1, textAlign:'center', marginBottom:12 }}>
            PRIVACY VAULT
          </h1>
          <p style={{ color:'#87918C', fontSize:14, textAlign:'center', maxWidth:420, lineHeight:1.6 }}>
            Learn blockchain privacy through story missions, puzzles, quizzes, and interactive simulations.
          </p>

          {/* Player badge */}
          <div style={{ marginTop:16, display:'flex', gap:12, flexWrap:'wrap', justifyContent:'center' }}>
            {[
              { label:'Level', value: save.player.level },
              { label:'XP', value: save.stats.totalXp.toLocaleString() },
              { label:'Chapters', value: `${chapsDone}/6` },
              { label:'Quizzes', value: save.stats.quizzesTaken },
            ].map(s => (
              <div key={s.label} style={{ background:'rgba(0,217,154,.08)', border:'1px solid rgba(0,217,154,.2)',
                borderRadius:8, padding:'6px 14px', textAlign:'center' }}>
                <div style={{ fontSize:9, letterSpacing:2, color:'#87918C', textTransform:'uppercase' }}>{s.label}</div>
                <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:16, color:'#00D99A', fontWeight:700 }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Menu grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))',
          gap:12, width:'100%', maxWidth:900,
          opacity:loaded?1:0, transform:loaded?'none':'translateY(20px)',
          transition:'all .6s ease .2s' }}>
          {MENU_ITEMS.map((item, i) => (
            <button
              key={item.id}
              onClick={() => goTo(item.id)}
              onMouseEnter={() => setHover(item.id)}
              onMouseLeave={() => setHover(null)}
              style={{
                background: hover===item.id
                  ? `linear-gradient(135deg, ${item.color}22, ${item.color}11)`
                  : item.highlight ? `linear-gradient(135deg, ${item.color}18, ${item.color}08)` : 'rgba(16,23,20,.7)',
                border: `1px solid ${hover===item.id ? item.color+'88' : item.highlight ? item.color+'44' : '#1a3028'}`,
                borderRadius:12, padding:'16px 20px',
                cursor:'pointer', transition:'all .25s',
                display:'flex', alignItems:'center', gap:14,
                transform: hover===item.id ? 'translateY(-3px)' : 'none',
                boxShadow: hover===item.id ? `0 8px 24px ${item.color}22` : 'none',
                textAlign:'left',
              }}
            >
              <span style={{ fontSize:28, flexShrink:0 }}>{item.icon}</span>
              <div>
                <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:12, fontWeight:700,
                  color: hover===item.id ? item.color : '#F5F7F6', marginBottom:4 }}>
                  {item.label}
                </div>
                <div style={{ fontSize:11, color:'#87918C' }}>{item.desc}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div style={{ marginTop:40, fontSize:10, color:'rgba(135,145,140,.5)', textAlign:'center', letterSpacing:1 }}>
          PRIVACY VAULT v1.0 · Educational Simulation · Not an official Fluton product<br/>
          Built to teach Fluton Protocol concepts · fluton.io
        </div>
      </div>
    </div>
  )
}
