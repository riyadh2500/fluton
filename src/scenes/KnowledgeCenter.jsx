import React, { useState } from 'react'
import { addXP } from '../systems/save.js'
import CatGuide from '../components/CatGuide.jsx'

const LESSONS = [
  {
    id:'what_is_fluton', title:'What is Fluton?', icon:'⚡', color:'#00D99A',
    summary:'The universal confidential execution layer',
    content:`<strong>Fluton</strong> is a universal confidential execution layer for blockchains. It enables applications, agents, and users to execute private actions across chains — including swaps, bridging, payments, and yield — without migrating to a new blockchain and without exposing balances, strategies, or intent.<br/><br/>
    <strong>Key facts:</strong><br/>
    • Live on Arbitrum One (mainnet beta)<br/>
    • Supports USDC and WETH in the Privacy Pool<br/>
    • No new chain required — works with existing wallets<br/>
    • Privacy is enforced at the execution layer, not as an optional add-on<br/><br/>
    <strong>What can you do with Fluton today?</strong><br/>
    • Shield (deposit) USDC or WETH privately<br/>
    • Make private transfers to shielded addresses<br/>
    • Withdraw privately with no link to your deposit`,
    quiz:{ q:'What is Fluton\'s core proposition?', opts:['A new blockchain','A universal confidential execution layer that works with existing chains','A DEX','A wallet'], correct:1 },
  },
  {
    id:'why_privacy', title:'Why Privacy Matters', icon:'🔒', color:'#9945ff',
    summary:'The case for financial privacy in DeFi',
    content:`Public blockchains are transparent by design. This creates serious problems for real-world use:<br/><br/>
    <strong>For individuals:</strong> Your salary, savings, and spending habits are readable by anyone — employers, stalkers, hackers.<br/><br/>
    <strong>For traders:</strong> Every pending swap is visible in the mempool. Bots front-run, sandwich, and copy strategies in real time.<br/><br/>
    <strong>For institutions:</strong> Treasury management, trading strategies, and business relationships become public intelligence for competitors.<br/><br/>
    <strong>The solution:</strong> Financial privacy isn't about hiding from law enforcement — it's about basic financial dignity. Your bank balance isn't public. Your on-chain balance shouldn't be either.`,
    quiz:{ q:'Why do traders need blockchain privacy?', opts:['To avoid taxes','To prevent MEV bots from front-running their transactions','To speed up transactions','To reduce fees'], correct:1 },
  },
  {
    id:'how_fluton_works', title:'How Fluton Works', icon:'⚙️', color:'#00d4ff',
    summary:'The four-stage execution model',
    content:`Fluton's privacy works in four stages:<br/><br/>
    <strong>1. Entry (Deposit/Shield)</strong><br/>
    Public act. Your wallet, amount, and token are visible. Your funds become a private note in the pool.<br/><br/>
    <strong>2. Private State</strong><br/>
    Inside the pool, nothing is public. Notes are commitments on a Merkle tree. Amount, owner, and token are hidden.<br/><br/>
    <strong>3. Confidential Execution</strong><br/>
    Transactions are ZK proofs. Payments create new private notes. A relayer can submit your proof — hiding your sender address too.<br/><br/>
    <strong>4. Settlement (Withdraw/Unshield)</strong><br/>
    Public act again. The recipient, amount, and token are visible — but there's no on-chain link to the deposit that funded it.`,
    quiz:{ q:'Which stages of a Fluton transaction are public?', opts:['All of them','None of them','Deposit and withdrawal (entry and exit)','Only deposits'], correct:2 },
  },
  {
    id:'privacy_pool', title:'Privacy Pools Explained', icon:'🏊', color:'#00ff88',
    summary:'How the shared pool maximizes anonymity',
    content:`The <strong>Privacy Pool</strong> is a smart contract holding encrypted token reserves using FHERC20 wrappers.<br/><br/>
    <strong>Key design choices:</strong><br/><br/>
    • <strong>Shared anonymity set:</strong> All listed tokens (USDC, WETH) share one Merkle tree. A USDC note is indistinguishable from a WETH note — this maximizes the anonymity set.<br/><br/>
    • <strong>UTXO model:</strong> Value is held as notes, not account balances. Each transaction destroys some notes and creates new ones via a join-split proof.<br/><br/>
    • <strong>Encrypted reserves:</strong> Pool balances are FHERC20 ciphertexts — the pool's total USDC isn't visible even to the pool operator.<br/><br/>
    • <strong>Composable:</strong> New transaction types can be added as new proof types over the same pool state.`,
    quiz:{ q:'Why do all tokens share one Merkle tree in Fluton?', opts:['To reduce gas costs','To maximize the anonymity set — a USDC note looks identical to a WETH note','For regulatory compliance','To simplify the code'], correct:1 },
  },
  {
    id:'fhe_explained', title:'FHE Explained Simply', icon:'🔬', color:'#ffdd00',
    summary:'Computing on encrypted data without decrypting it',
    content:`<strong>Fully Homomorphic Encryption (FHE)</strong> is a cryptographic technique that allows computation on encrypted data without ever decrypting it.<br/><br/>
    <strong>Simple analogy:</strong> Imagine a lockbox with mathematical gloves built in. You can add, subtract, and compare the numbers INSIDE the box — without opening it. Only the person with the key sees the result.<br/><br/>
    <strong>How Fluton uses FHE:</strong><br/>
    • Token balances are stored as ciphertexts (FHERC20)<br/>
    • The pool adds encrypted reserves without knowing the amounts<br/>
    • Fhenix CoFHE coprocessor performs the encrypted arithmetic<br/>
    • Only authorized parties receive decrypted results<br/><br/>
    <strong>Critical property:</strong> FHERC20 transfers that exceed your balance don't revert — they silently move 0. Fluton's multi-step deposit flow exists because of this.`,
    quiz:{ q:'What makes FHE revolutionary for blockchain?', opts:['It makes transactions faster','It allows smart contracts to compute on encrypted values without decrypting them','It eliminates gas fees','It creates anonymous wallets'], correct:1 },
  },
  {
    id:'zk_explained', title:'ZK Proofs Explained', icon:'🔭', color:'#00d4ff',
    summary:'Proving facts without revealing the underlying data',
    content:`<strong>Zero-Knowledge Proofs</strong> let you prove a statement is true without revealing WHY it's true.<br/><br/>
    <strong>Classic example:</strong> Prove you know the solution to a maze without showing the path.<br/><br/>
    <strong>Fluton uses Groth16 proofs to prove:</strong><br/>
    • "I own these notes" — without revealing which deposits created them<br/>
    • "My transaction balances" — without revealing individual amounts<br/>
    • "My notes are unspent" — without revealing which tree leaves they are<br/><br/>
    <strong>How it works technically:</strong><br/>
    Your browser generates a proof using Circom circuits and snarkjs. The proof contains a mathematical argument that can be verified quickly (milliseconds) without re-doing the computation. Your private key never leaves your device.`,
    quiz:{ q:'Where are Fluton\'s ZK proofs generated?', opts:['On Arbitrum nodes','In Fluton\'s servers','In your browser using snarkjs','On Fhenix CoFHE'], correct:2 },
  },
  {
    id:'keys_view_keys', title:'Keys and View Keys', icon:'🗝️', color:'#9945ff',
    summary:'Spend keys, shielded addresses, and audit-ready view keys',
    content:`<strong>Spend Key:</strong> Derived from one wallet signature. Same wallet = same spend key on any device. Secret — losing it = losing shielded funds.<br/><br/>
    <strong>Shielded Address (pp-addr:...):</strong> Contains your spend public key + x25519 encryption key. Share this to receive private payments. Never appears on-chain.<br/><br/>
    <strong>View Key (pp-view:...):</strong> Read-only key derived from spend key. Reveals:<br/>
    • Your complete balance and history<br/>
    • Which notes are spent<br/>
    • All amounts received<br/><br/>
    Does NOT reveal: ability to spend, outgoing payment recipients<br/><br/>
    <strong>Use case:</strong> Give your accountant a view key for tax purposes — they can audit your history without touching your funds.`,
    quiz:{ q:'What can a view key holder do that a spend key holder cannot?', opts:['Move funds','Prove ownership in ZK','See your balance without spending ability','Change your screening status'], correct:2 },
  },
]


// Answer shuffling
const KC_PATTERN = [1,3,1,4,2,1,2,3,4,1,3,2,1,2,3,4,1];
function shuffleQuizKC(quiz, idx) {
  const pos = KC_PATTERN[idx % KC_PATTERN.length] - 1;
  const correctText = quiz.opts[quiz.correct];
  const others = quiz.opts.filter((_, i) => i !== quiz.correct);
  for (let i = others.length - 1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [others[i],others[j]]=[others[j],others[i]]; }
  const newOpts = [...others]; newOpts.splice(pos, 0, correctText);
  return { ...quiz, opts: newOpts, correct: pos };
}
export default function KnowledgeCenter({ save, setSave, goTo, showToast }) {
  const [lesson, setLesson]   = useState(null)
  const [quizDone, setQuizDone] = useState(false)
  const [selected, setSelected] = useState(null)
  const [answered, setAnswered] = useState(false)

  function openLesson(l, idx) { const sl = { ...l, quiz: shuffleQuizKC(l.quiz, idx) }; setLesson(sl); setQuizDone(false); setSelected(null); setAnswered(false); }

  function answer(idx) {
    if (answered) return
    setSelected(idx); setAnswered(true)
    if (idx === lesson.quiz.correct) {
      let s = addXP({ ...save }, 50)
      s = { ...s, lessonsCompleted: s.lessonsCompleted.includes(lesson.id) ? s.lessonsCompleted : [...s.lessonsCompleted, lesson.id] }
      if (s.lessonsCompleted.length >= 1 && !s.achievements.includes('privacy_beginner')) {
        s.achievements = [...s.achievements, 'privacy_beginner']
        showToast('🏅 Achievement: Privacy Beginner!')
      }
      setSave(s)
      setQuizDone(true)
      showToast('✅ Lesson complete! +50 XP')
    }
  }

  if (lesson) return (
    <div style={{ minHeight:'100vh', position:'relative', zIndex:1 }}>
      <div style={{ padding:'12px 24px', display:'flex', alignItems:'center', gap:16,
        borderBottom:'1px solid #1a3028', background:'rgba(8,11,10,.8)' }}>
        <button className="btn btn-secondary" style={{ padding:'6px 14px', fontSize:11 }} onClick={() => setLesson(null)}>← Back</button>
        <span style={{ fontFamily:'Orbitron,sans-serif', fontSize:13, color:lesson.color }}>{lesson.icon} {lesson.title.toUpperCase()}</span>
      </div>
      <div style={{ maxWidth:680, margin:'0 auto', padding:24 }}>
        <div className="glass" style={{ padding:24, marginBottom:20 }}>
          <div className="sec-title">{lesson.title}</div>
          <div style={{ fontSize:14, color:'#c8e0ff', lineHeight:1.9 }}
               dangerouslySetInnerHTML={{ __html: lesson.content }}/>
        </div>
        <div className="glass" style={{ padding:24 }}>
          <div className="sec-title">🧩 Knowledge Check</div>
          <div style={{ fontSize:14, color:'#F5F7F6', marginBottom:16 }}>{lesson.quiz.q}</div>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {lesson.quiz.opts.map((opt, i) => {
              let bg='rgba(16,23,20,.8)', border='#1a3028', c='#c8e0ff'
              if (answered) {
                if (i===lesson.quiz.correct) { bg='rgba(0,217,154,.15)'; border='#00D99A'; c='#00D99A' }
                else if (i===selected) { bg='rgba(255,68,85,.15)'; border='#ff4455'; c='#ff4455' }
              }
              return (
                <button key={i} onClick={() => answer(i)} style={{
                  background:bg, border:`1px solid ${border}`, borderRadius:8, padding:'11px 14px',
                  color:c, cursor:answered?'default':'pointer', textAlign:'left', fontSize:13, transition:'all .2s'
                }}>
                  <span style={{ opacity:.5, marginRight:8 }}>{['A','B','C','D'][i]}.</span>{opt}
                </button>
              )
            })}
          </div>
          {quizDone && <div style={{ marginTop:12, padding:12, background:'rgba(0,217,154,.1)',
            border:'1px solid rgba(0,217,154,.3)', borderRadius:8, color:'#00D99A', fontSize:12 }}>
            ✅ Lesson complete! +50 XP
            <button className="btn btn-secondary" style={{ marginTop:10, width:'100%', fontSize:11 }}
              onClick={() => setLesson(null)}>Back to Lessons</button>
          </div>}
        </div>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight:'100vh', position:'relative', zIndex:1 }}>
      <div style={{ padding:'12px 24px', display:'flex', alignItems:'center', gap:16,
        borderBottom:'1px solid #1a3028', background:'rgba(8,11,10,.8)' }}>
        <button className="btn btn-secondary" style={{ padding:'6px 14px', fontSize:11 }} onClick={() => goTo('menu')}>← Menu</button>
        <span style={{ fontFamily:'Orbitron,sans-serif', fontSize:14, color:'#00D99A' }}>KNOWLEDGE CENTER</span>
      </div>
      <div style={{ maxWidth:720, margin:'0 auto', padding:24 }}>
        <CatGuide message='"Seven lessons covering everything from the basics to advanced cryptography. Each lesson ends with a knowledge check. +50 XP per lesson."' expression="thinking"/>
        <div style={{ marginTop:24, display:'flex', flexDirection:'column', gap:12 }}>
          {LESSONS.map(l => {
            const done = save.lessonsCompleted.includes(l.id)
            return (
              <div key={l.id} className="glass" style={{ padding:'18px 20px', cursor:'pointer', transition:'all .25s',
                borderColor: done?`${l.color}44`:'#1a3028' }}
                onClick={() => openLesson(l, LESSONS.indexOf(l))}
                onMouseEnter={e=>e.currentTarget.style.borderColor=l.color+'66'}
                onMouseLeave={e=>e.currentTarget.style.borderColor=done?`${l.color}44`:'#1a3028'}>
                <div style={{ display:'flex', alignItems:'center', gap:14 }}>
                  <span style={{ fontSize:28 }}>{l.icon}</span>
                  <div style={{ flex:1 }}>
                    <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:14, color:l.color, marginBottom:3 }}>{l.title}</div>
                    <div style={{ fontSize:11, color:'#87918C' }}>{l.summary}</div>
                  </div>
                  <div style={{ textAlign:'right' }}>
                    {done ? <span className="badge badge-live">✅ Done</span> : <span style={{ fontSize:11, color:l.color }}>+50 XP</span>}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <div style={{ marginTop:16, padding:12, background:'rgba(0,217,154,.04)', border:'1px solid rgba(0,217,154,.15)', borderRadius:8, fontSize:11, color:'#87918C', textAlign:'center' }}>
          {save.lessonsCompleted.length}/{LESSONS.length} lessons completed
        </div>
      </div>
    </div>
  )
}
