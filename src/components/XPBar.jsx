import React from 'react'
import { getLevelTitle } from '../systems/save.js'

export default function XPBar({ save, compact=false }) {
  const { level, xp, xpToNext } = save.player
  const pct = Math.min((xp / xpToNext) * 100, 100)
  if (compact) return (
    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
      <span style={{ fontFamily:'Orbitron,sans-serif', fontSize:11, color:'#00D99A' }}>Lv{level}</span>
      <div className="xp-bar-bg" style={{ flex:1, minWidth:80 }}>
        <div className="xp-bar-fill" style={{ width:pct+'%' }} />
      </div>
      <span style={{ fontSize:10, color:'#87918C' }}>{xp}/{xpToNext}</span>
    </div>
  )
  return (
    <div style={{ background:'rgba(16,23,20,.8)', border:'1px solid #1a3028', borderRadius:12, padding:'14px 18px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8 }}>
        <div>
          <span style={{ fontFamily:'Orbitron,sans-serif', fontSize:20, fontWeight:900, color:'#00D99A' }}>Lv {level}</span>
          <span style={{ fontSize:11, color:'#87918C', marginLeft:8 }}>{getLevelTitle(level)}</span>
        </div>
        <span style={{ fontSize:11, color:'#87918C' }}>{xp} / {xpToNext} XP</span>
      </div>
      <div className="xp-bar-bg">
        <div className="xp-bar-fill" style={{ width:pct+'%' }} />
      </div>
    </div>
  )
}
