import React from 'react'
import { getLevelTitle } from '../systems/save.js'
import XPBar from '../components/XPBar.jsx'
import CatGuide from '../components/CatGuide.jsx'
import { CHAPTERS } from '../data/questions.js'

export default function Dashboard({ save, goTo }) {
  const chapsDone = Object.values(save.chapters).filter(Boolean).length
  const quizTotal = save.stats.quizzesTaken
  const accuracy  = save.stats.totalAnswers > 0
    ? Math.round((save.stats.correctAnswers/save.stats.totalAnswers)*100) : 0

  const msg = chapsDone===6
    ? '"You have mastered all six chapters. The chain holds no secrets from you. 👑"'
    : chapsDone>0
    ? `"Chapter ${chapsDone} complete. ${6-chapsDone} remaining. Keep going."`
    : '"Your journey starts here. Chapter 1 is waiting for you."'

  return (
    <div style={{ minHeight:'100vh', position:'relative', zIndex:1 }}>
      <div style={{ padding:'12px 24px', display:'flex', alignItems:'center', gap:16,
        borderBottom:'1px solid #1a3028', background:'rgba(8,11,10,.8)' }}>
        <button className="btn btn-secondary" style={{ padding:'6px 14px', fontSize:11 }} onClick={() => goTo('menu')}>← Menu</button>
        <span style={{ fontFamily:'Orbitron,sans-serif', fontSize:14, color:'#00D99A' }}>DASHBOARD</span>
      </div>
      <div style={{ maxWidth:720, margin:'0 auto', padding:24 }}>
        <CatGuide message={msg} expression={chapsDone===6?'excited':'happy'}/>
        <div style={{ margin:'20px 0' }}><XPBar save={save}/></div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))', gap:12, marginBottom:24 }}>
          {[
            { label:'Total XP',       value: save.stats.totalXp.toLocaleString(), color:'#00D99A' },
            { label:'Level',          value: `${save.player.level} · ${getLevelTitle(save.player.level)}`, color:'#9945ff' },
            { label:'Chapters Done',  value: `${chapsDone}/6`, color:'#00d4ff' },
            { label:'Quizzes Taken',  value: quizTotal,         color:'#ffdd00' },
            { label:'Quiz Accuracy',  value: accuracy+'%',      color: accuracy>70?'#00D99A':accuracy>50?'#ffdd00':'#ff4455' },
            { label:'Achievements',   value: `${save.achievements.length}/9`, color:'#ffaa00' },
            { label:'Lessons Done',   value: save.lessonsCompleted.length,   color:'#00ff88' },
            { label:'Mini-games',     value: Object.values(save.minigameScores).filter(v=>v>0).length+'/5', color:'#ff4455' },
          ].map(s => (
            <div key={s.label} className="glass" style={{ padding:'14px 16px' }}>
              <div style={{ fontSize:9, letterSpacing:2, color:'#87918C', textTransform:'uppercase', marginBottom:6 }}>{s.label}</div>
              <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:16, color:s.color, fontWeight:700 }}>{s.value}</div>
            </div>
          ))}
        </div>

        <div className="sec-title">CHAPTER PROGRESS</div>
        <div style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:24 }}>
          {CHAPTERS.map(ch => {
            const done = save.chapters[ch.id]
            return (
              <div key={ch.id} style={{ display:'flex', alignItems:'center', gap:14, padding:'12px 16px',
                background:done?'rgba(0,217,154,.06)':'rgba(16,23,20,.7)',
                border:`1px solid ${done?ch.color+'44':'#1a3028'}`, borderRadius:10 }}>
                <span style={{ fontSize:22 }}>{ch.icon}</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, color:done?ch.color:'#87918C', fontFamily:'Orbitron,sans-serif' }}>
                    Ch.{ch.id} — {ch.title}
                  </div>
                </div>
                {done
                  ? <span className="badge badge-live">✅ Complete</span>
                  : <span className="badge badge-planned">Not started</span>}
              </div>
            )
          })}
        </div>

        <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
          <button className="btn btn-primary" style={{ flex:1 }} onClick={() => goTo('story')}>Continue Story</button>
          <button className="btn btn-secondary" style={{ flex:1 }} onClick={() => goTo('quiz')}>Quiz Arena</button>
        </div>
      </div>
    </div>
  )
}
