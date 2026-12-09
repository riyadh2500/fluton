import React from 'react'
import { ACHIEVEMENTS } from '../data/questions.js'
import CatGuide from '../components/CatGuide.jsx'
import XPBar from '../components/XPBar.jsx'

export default function Achievements({ save, goTo }) {
  const unlocked = save.achievements
  const total    = ACHIEVEMENTS.length
  const done     = unlocked.length

  return (
    <div style={{ minHeight:'100vh', position:'relative', zIndex:1 }}>
      <div style={{ padding:'12px 24px', display:'flex', alignItems:'center', gap:16,
        borderBottom:'1px solid #1a3028', background:'rgba(8,11,10,.8)' }}>
        <button className="btn btn-secondary" style={{ padding:'6px 14px', fontSize:11 }} onClick={() => goTo('menu')}>← Menu</button>
        <span style={{ fontFamily:'Orbitron,sans-serif', fontSize:14, color:'#00D99A' }}>ACHIEVEMENTS</span>
      </div>
      <div style={{ maxWidth:720, margin:'0 auto', padding:24 }}>
        <CatGuide message={`"You've unlocked <strong>${done}/${total}</strong> achievements. ${done===0?'Start your journey!':done===total?'You are the Fluton Master! 👑':'Keep going — you\'re doing great.'}"`} expression={done===total?'excited':'happy'}/>

        <div style={{ margin:'20px 0' }}>
          <XPBar save={save} />
        </div>

        {/* Progress ring */}
        <div style={{ textAlign:'center', margin:'24px 0' }}>
          <svg width={120} height={120} viewBox="0 0 120 120">
            <circle cx={60} cy={60} r={50} fill="none" stroke="rgba(255,255,255,.1)" strokeWidth={8}/>
            <circle cx={60} cy={60} r={50} fill="none" stroke="#00D99A" strokeWidth={8}
              strokeLinecap="round"
              strokeDasharray={`${2*Math.PI*50}`}
              strokeDashoffset={`${2*Math.PI*50*(1-done/total)}`}
              transform="rotate(-90 60 60)" style={{ transition:'stroke-dashoffset .6s' }}/>
            <text x={60} y={56} textAnchor="middle" fill="#00D99A" fontFamily="Orbitron,sans-serif" fontSize={22} fontWeight={700}>{done}</text>
            <text x={60} y={72} textAnchor="middle" fill="#87918C" fontFamily="Orbitron,sans-serif" fontSize={10}>{`/${total}`}</text>
          </svg>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:12 }}>
          {ACHIEVEMENTS.map(a => {
            const got = unlocked.includes(a.id)
            return (
              <div key={a.id} className="glass" style={{
                padding:20, opacity:got?1:.5,
                borderColor: got?'rgba(0,217,154,.4)':'#1a3028',
                boxShadow: got?'0 0 16px rgba(0,217,154,.12)':'none',
                transition:'all .3s',
              }}>
                <div style={{ fontSize:36, marginBottom:10, filter:got?'none':'grayscale(1)' }}>{a.icon}</div>
                <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:13,
                  color:got?'#00D99A':'#87918C', marginBottom:4 }}>{a.title}</div>
                <div style={{ fontSize:11, color:'#87918C', marginBottom:12, lineHeight:1.4 }}>{a.desc}</div>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <span style={{ fontSize:11, color:'#ffdd00', fontFamily:'Orbitron,sans-serif' }}>+{a.xp} XP</span>
                  {got ? <span className="badge badge-live">✅ EARNED</span> : <span className="badge badge-planned">🔒 LOCKED</span>}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
