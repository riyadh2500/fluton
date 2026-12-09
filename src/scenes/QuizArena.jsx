import React, { useState, useEffect, useRef } from 'react'
import { addXP, saveQuizScore } from '../systems/save.js'
import { QUESTION_BANK } from '../data/questions.js'
import CatGuide from '../components/CatGuide.jsx'

const CATEGORIES = [
  { id:'fundamentals', label:'Fluton Fundamentals',   icon:'\u26A1', color:'#00D99A' },
  { id:'privacy',      label:'Blockchain Privacy',    icon:'\u{1F512}', color:'#9945ff' },
  { id:'fhe',          label:'FHE Deep Dive',         icon:'\u{1F52C}', color:'#ffdd00' },
  { id:'zk',           label:'Zero-Knowledge Proofs', icon:'\u{1F52D}', color:'#00d4ff' },
]

// Answer pattern: 1-indexed positions, converted to 0-indexed when used
// Pattern: 1,3,1,4,2,1,2,3,4,1,3,2,1,2,3,4,1,...
const ANSWER_PATTERN = [1,3,1,4,2,1,2,3,4,1,3,2,1,2,3,4,1,3,1,4,2,1,2,3,4,1,3,2,1,2,3,4,1]

function shuffleArray(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Rearranges question options so the correct answer appears at targetPos (0-indexed)
function placeCorrectAt(question, targetPos) {
  const opts = [...question.opts]
  const correctText = opts[question.correct]

  // Remove correct answer from its current position
  const others = opts.filter((_, i) => i !== question.correct)
  // Shuffle the wrong answers
  const shuffledOthers = shuffleArray(others)

  // Insert correct answer at target position
  const newOpts = [...shuffledOthers]
  newOpts.splice(targetPos, 0, correctText)

  return {
    ...question,
    opts: newOpts,
    correct: targetPos,
  }
}

export default function QuizArena({ save, setSave, goTo, showToast }) {
  const [view,     setView]     = useState('menu')
  const [catId,    setCatId]    = useState(null)
  const [questions,setQuestions]= useState([])
  const [qi,       setQi]       = useState(0)
  const [selected, setSelected] = useState(null)
  const [answered, setAnswered] = useState(false)
  const [score,    setScore]    = useState(0)
  const [time,     setTime]     = useState(30)
  const [results,  setResults]  = useState([])
  const timerRef = useRef(null)

  useEffect(() => {
    if (view !== 'quiz' || answered) { clearInterval(timerRef.current); return }
    setTime(30)
    timerRef.current = setInterval(() => {
      setTime(t => {
        if (t <= 1) { clearInterval(timerRef.current); handleAnswer(-1); return 0 }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [qi, view, answered])

  function startQuiz(id) {
    const rawQs = shuffleArray(QUESTION_BANK[id] || []).slice(0, 10)
    // Apply the answer pattern: position in pattern (1-4) -> 0-indexed slot
    const processedQs = rawQs.map((q, idx) => {
      const patternVal = ANSWER_PATTERN[idx % ANSWER_PATTERN.length] // 1,2,3, or 4
      const targetPos  = patternVal - 1                              // convert to 0-3
      return placeCorrectAt(q, targetPos)
    })
    setQuestions(processedQs)
    setCatId(id); setQi(0)
    setSelected(null); setAnswered(false); setScore(0); setResults([])
    setView('quiz')
  }

  function handleAnswer(idx) {
    if (answered) return
    clearInterval(timerRef.current)
    setSelected(idx)
    setAnswered(true)
    const q = questions[qi]
    const correct = idx === q.correct
    setResults(r => [...r, { q: q.q, correct, selected: idx, correctIdx: q.correct, exp: q.exp }])
    if (correct) setScore(s => s + 1)
  }

  function nextQuestion() {
    if (qi < questions.length - 1) {
      setQi(qi + 1); setSelected(null); setAnswered(false)
    } else {
      const finalScore = score + (selected === questions[qi]?.correct ? 1 : 0)
      let s = addXP({ ...save }, finalScore * 20)
      s = saveQuizScore(s, catId, finalScore, questions.length)
      if (finalScore === questions.length) {
        s.achievements = s.achievements.includes('quiz_champion') ? s.achievements : [...s.achievements, 'quiz_champion']
        s = addXP(s, 200)
        showToast('\u{1F3C6} Perfect Score! Achievement Unlocked!')
      }
      setSave(s)
      setView('results')
    }
  }

  if (view === 'results') {
    const cat = CATEGORIES.find(c => c.id === catId)
    const pct = Math.round((score / questions.length) * 100)
    return (
      <div style={{ minHeight:'100vh', position:'relative', zIndex:1 }}>
        <div style={{ padding:'12px 24px', borderBottom:'1px solid #1a3028', background:'rgba(8,11,10,.8)', display:'flex', gap:16, alignItems:'center' }}>
          <button className="btn btn-secondary" style={{ padding:'6px 14px', fontSize:11 }} onClick={() => setView('menu')}>\u2190 Back</button>
          <span style={{ fontFamily:'Orbitron,sans-serif', fontSize:13, color:cat?.color }}>QUIZ RESULTS</span>
        </div>
        <div style={{ maxWidth:640, margin:'0 auto', padding:24 }}>
          <div style={{ textAlign:'center', marginBottom:32 }}>
            <div style={{ fontSize:64, marginBottom:8 }}>{pct>=80?'\u{1F3C6}':pct>=60?'\u{1F44D}':'\u{1F4DA}'}</div>
            <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:40, fontWeight:900,
              color: pct===100?'#ffdd00':pct>=80?'#00D99A':pct>=60?'#9945ff':'#ff4455' }}>
              {score}/{questions.length}
            </div>
            <div style={{ fontSize:14, color:'#87918C' }}>{pct}% \u00B7 +{score*20} XP</div>
            {pct===100 && <div style={{ marginTop:8, color:'#ffdd00', fontSize:13 }}>\u2B50 Perfect Score!</div>}
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:24 }}>
            {results.map((r, i) => (
              <div key={i} style={{ background: r.correct?'rgba(0,217,154,.08)':'rgba(255,68,85,.08)',
                border:`1px solid ${r.correct?'rgba(0,217,154,.3)':'rgba(255,68,85,.3)'}`,
                borderRadius:10, padding:'12px 16px' }}>
                <div style={{ fontSize:12, color:'#F5F7F6', marginBottom:6 }}>{i+1}. {r.q}</div>
                {!r.correct && <div style={{ fontSize:11, color:'#ff4455', marginBottom:4 }}>
                  Your answer: {questions[i]?.opts?.[r.selected] || 'Time out'}
                </div>}
                <div style={{ fontSize:11, color:'#00D99A', marginBottom:6 }}>
                  \u2713 {questions[i]?.opts?.[r.correctIdx]}
                </div>
                <div style={{ fontSize:11, color:'#87918C', lineHeight:1.5 }}
                     dangerouslySetInnerHTML={{ __html: r.exp }}/>
              </div>
            ))}
          </div>
          <div style={{ display:'flex', gap:12 }}>
            <button className="btn btn-primary" style={{ flex:1 }} onClick={() => startQuiz(catId)}>Retry</button>
            <button className="btn btn-secondary" style={{ flex:1 }} onClick={() => setView('menu')}>Choose Category</button>
          </div>
        </div>
      </div>
    )
  }

  if (view === 'quiz' && questions.length > 0) {
    const q   = questions[qi]
    const cat = CATEGORIES.find(c => c.id === catId)
    const pct = (qi / questions.length) * 100
    const tColor = time>10?'#00D99A':time>5?'#ffdd00':'#ff4455'
    return (
      <div style={{ minHeight:'100vh', position:'relative', zIndex:1 }}>
        <div style={{ padding:'12px 24px', borderBottom:'1px solid #1a3028', background:'rgba(8,11,10,.8)',
          display:'flex', alignItems:'center', gap:16 }}>
          <button className="btn btn-secondary" style={{ padding:'6px 14px', fontSize:11 }} onClick={() => setView('menu')}>\u2715</button>
          <div style={{ flex:1 }}>
            <div style={{ height:4, background:'rgba(255,255,255,.1)', borderRadius:2, overflow:'hidden' }}>
              <div style={{ height:'100%', background:cat?.color, width:pct+'%', transition:'width .3s' }}/>
            </div>
          </div>
          <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:11, color:'#87918C' }}>
            {qi+1}/{questions.length}
          </div>
          <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:16, color:tColor, minWidth:28, textAlign:'right' }}>
            {time}
          </div>
        </div>
        <div style={{ maxWidth:640, margin:'0 auto', padding:24 }}>
          <div style={{ marginBottom:20, padding:'16px', background:'rgba(0,217,154,.06)',
            border:'1px solid rgba(0,217,154,.2)', borderRadius:10, textAlign:'center' }}>
            <div style={{ fontSize:11, color:cat?.color, fontFamily:'Orbitron,sans-serif', marginBottom:4 }}>
              {cat?.icon} {cat?.label.toUpperCase()}
            </div>
            <div style={{ fontSize:16, color:'#F5F7F6', lineHeight:1.5 }}>{q.q}</div>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {q.opts.map((opt, i) => {
              let bg='rgba(16,23,20,.8)', border='#1a3028', c='#c8e0ff'
              if (answered) {
                if (i === q.correct) { bg='rgba(0,217,154,.15)'; border='#00D99A'; c='#00D99A' }
                else if (i === selected) { bg='rgba(255,68,85,.15)'; border='#ff4455'; c='#ff4455' }
              }
              return (
                <button key={i} onClick={() => handleAnswer(i)}
                  style={{ background:bg, border:`1px solid ${border}`, borderRadius:8,
                    padding:'13px 16px', color:c, cursor:answered?'default':'pointer',
                    textAlign:'left', fontSize:13, transition:'all .2s' }}>
                  <span style={{ fontFamily:'Orbitron,sans-serif', fontSize:9, opacity:.6, marginRight:10 }}>
                    {['A','B','C','D'][i]}.
                  </span>
                  {opt}
                </button>
              )
            })}
          </div>
          {answered && (
            <div style={{ marginTop:16, padding:'14px', borderRadius:10,
              background: selected===q.correct?'rgba(0,217,154,.1)':'rgba(255,68,85,.1)',
              border:`1px solid ${selected===q.correct?'#00D99A':'#ff4455'}` }}>
              <div style={{ fontSize:12, color: selected===q.correct?'#00D99A':'#ff4455', marginBottom:6 }}>
                {selected===-1 ? "\u23F0 Time's up!" : selected===q.correct ? '\u2705 Correct!' : '\u274C Not quite.'}
              </div>
              <div style={{ fontSize:12, color:'#87918C', lineHeight:1.5, marginBottom:12 }}
                   dangerouslySetInnerHTML={{ __html: q.exp }}/>
              <button className="btn btn-primary" style={{ width:'100%' }} onClick={nextQuestion}>
                {qi < questions.length-1 ? 'Next Question \u2192' : 'See Results \u{1F3C6}'}
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight:'100vh', position:'relative', zIndex:1 }}>
      <div style={{ padding:'12px 24px', display:'flex', alignItems:'center', gap:16,
        borderBottom:'1px solid #1a3028', background:'rgba(8,11,10,.8)' }}>
        <button className="btn btn-secondary" style={{ padding:'6px 14px', fontSize:11 }} onClick={() => goTo('menu')}>\u2190 Menu</button>
        <span style={{ fontFamily:'Orbitron,sans-serif', fontSize:14, color:'#00D99A' }}>QUIZ ARENA</span>
      </div>
      <div style={{ maxWidth:720, margin:'0 auto', padding:24 }}>
        <div style={{ marginBottom:24 }}>
          <CatGuide message='"Test your Fluton knowledge. 10 questions per round, 30 seconds each. Correct answers earn XP. Perfect score = bonus achievement."' expression="excited" />
        </div>
        <div className="sec-title">SELECT CATEGORY</div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:14 }}>
          {CATEGORIES.map(cat => {
            const qs = save.quizScores[cat.id]
            return (
              <div key={cat.id} className="glass" style={{ padding:20, cursor:'pointer', transition:'all .25s' }}
                onClick={() => startQuiz(cat.id)}
                onMouseEnter={e => e.currentTarget.style.borderColor=cat.color+'66'}
                onMouseLeave={e => e.currentTarget.style.borderColor='#1a3028'}>
                <div style={{ fontSize:28, marginBottom:10 }}>{cat.icon}</div>
                <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:13, color:cat.color, marginBottom:4 }}>{cat.label}</div>
                <div style={{ fontSize:11, color:'#87918C', marginBottom:12 }}>{QUESTION_BANK[cat.id]?.length} questions</div>
                {qs ? (
                  <div style={{ fontSize:11, color:'#87918C' }}>
                    Best: <span style={{ color:'#00D99A' }}>{qs.best}/10</span> \u00B7 Played {qs.attempts}\u00D7
                  </div>
                ) : (
                  <span className="badge badge-low">Not played</span>
                )}
              </div>
            )
          })}
        </div>
        <div style={{ marginTop:24, padding:16, background:'rgba(0,217,154,.05)', border:'1px solid rgba(0,217,154,.2)', borderRadius:10 }}>
          <div style={{ fontSize:11, color:'#87918C', textAlign:'center' }}>
            More categories coming soon: MEV Protection \u00B7 Security & Compliance \u00B7 Developer Ecosystem
          </div>
        </div>
      </div>
    </div>
  )
}