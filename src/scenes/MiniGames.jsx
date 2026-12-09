import React, { useState, useEffect, useRef, useCallback } from 'react'
import { addXP } from '../systems/save.js'
import CatGuide from '../components/CatGuide.jsx'

/* ══════════════════════════════════════════
   MINI-GAME 1: FHE LAB
══════════════════════════════════════════ */
function FHELab({ onComplete }) {
  const [step, setStep]       = useState(0)
  const [result, setResult]   = useState(null)
  const [a, setA]             = useState(42)
  const [b, setB]             = useState(17)
  const [op, setOp]           = useState('add')

  function compute() {
    const vals = { add: a+b, sub: Math.abs(a-b), mul: a*b }
    setResult(vals[op])
  }

  const steps = [
    {
      title:'What is FHE?',
      content:'"Imagine a lockbox that can do math on what\'s inside — without ever opening it. That\'s Fully Homomorphic Encryption." — Fluton Cat',
      action:<button className="btn btn-primary" onClick={() => setStep(1)}>Enter the Lab →</button>,
    },
    {
      title:'Encrypt Your Values',
      content:'These numbers represent token amounts. In FHE, they would be stored as ciphertexts — unreadable to anyone without the key.',
      action:(
        <div>
          <div style={{ display:'flex', gap:20, alignItems:'center', margin:'16px 0', flexWrap:'wrap' }}>
            <div style={{ textAlign:'center' }}>
              <div style={{ fontSize:11, color:'#87918C', marginBottom:4 }}>Value A</div>
              <input type="number" value={a} onChange={e=>setA(+e.target.value)} min={1} max={999}
                style={{ background:'rgba(0,217,154,.1)', border:'1px solid #00D99A', borderRadius:6,
                  padding:'8px 12px', color:'#00D99A', fontFamily:'Orbitron,sans-serif', fontSize:18,
                  width:80, textAlign:'center' }}/>
              <div style={{ marginTop:4, fontSize:10, color:'#87918C' }}>Encrypted: 0x{a.toString(16).padStart(8,'f')}</div>
            </div>
            <select value={op} onChange={e=>setOp(e.target.value)}
              style={{ background:'rgba(16,23,20,.9)', border:'1px solid #1a3028', borderRadius:6,
                padding:'8px 12px', color:'#F5F7F6', fontSize:16 }}>
              <option value="add">+ ADD</option>
              <option value="sub">− SUBTRACT</option>
              <option value="mul">× MULTIPLY</option>
            </select>
            <div style={{ textAlign:'center' }}>
              <div style={{ fontSize:11, color:'#87918C', marginBottom:4 }}>Value B</div>
              <input type="number" value={b} onChange={e=>setB(+e.target.value)} min={1} max={999}
                style={{ background:'rgba(0,217,154,.1)', border:'1px solid #00D99A', borderRadius:6,
                  padding:'8px 12px', color:'#00D99A', fontFamily:'Orbitron,sans-serif', fontSize:18,
                  width:80, textAlign:'center' }}/>
              <div style={{ marginTop:4, fontSize:10, color:'#87918C' }}>Encrypted: 0x{b.toString(16).padStart(8,'f')}</div>
            </div>
          </div>
          <button className="btn btn-primary" onClick={() => { compute(); setStep(2) }}>Compute on Ciphertexts ⚡</button>
        </div>
      ),
    },
    {
      title:'FHE Result',
      content:`The CoFHE coprocessor performed the operation on the ENCRYPTED values. No one saw the plaintext during computation.`,
      action:(
        <div>
          <div style={{ margin:'16px 0', padding:'20px', background:'rgba(0,217,154,.1)',
            border:'1px solid #00D99A', borderRadius:10, textAlign:'center' }}>
            <div style={{ fontSize:11, color:'#87918C' }}>Encrypted Result (Ciphertext)</div>
            <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:11, color:'#00D99A', margin:'4px 0' }}>
              0x{(result||0).toString(16).padStart(16,'a')}...
            </div>
            <div style={{ fontSize:11, color:'#87918C', margin:'8px 0' }}>↓ After authorized decryption</div>
            <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:32, color:'#00D99A' }}>{result}</div>
            <div style={{ fontSize:11, color:'#87918C', marginTop:4 }}>Plaintext Result</div>
          </div>
          <div style={{ fontSize:12, color:'#87918C', marginBottom:12, lineHeight:1.6 }}>
            In Fluton, your balance ({a}) and the pool's reserve ({b}) are both encrypted. The pool can {op==='add'?'add':'process'} them without ever knowing their values — only the authorized party gets the decrypted result.
          </div>
          <button className="btn btn-primary" onClick={onComplete}>Complete FHE Lab ✅</button>
        </div>
      ),
    },
  ]

  return (
    <div style={{ padding:24 }}>
      <div className="sec-title">🔬 FHE LAB — Step {step+1}/3</div>
      <div style={{ marginBottom:16, fontFamily:'Orbitron,sans-serif', fontSize:16, color:'#ffdd00' }}>
        {steps[step].title}
      </div>
      <div style={{ fontSize:13, color:'#87918C', marginBottom:20, lineHeight:1.6 }}>
        {steps[step].content}
      </div>
      {steps[step].action}
    </div>
  )
}

/* ══════════════════════════════════════════
   MINI-GAME 2: ZK CHALLENGE
══════════════════════════════════════════ */
function ZKChallenge({ onComplete }) {
  const [phase, setPhase]   = useState(0)
  const [secret]            = useState(Math.floor(Math.random()*900)+100)
  const [guess, setGuess]   = useState('')
  const [revealed, setRev]  = useState(false)
  const [proved, setProved] = useState(false)

  const hash = (n) => `0x${(n*7+13).toString(16).padStart(8,'0')}...`

  return (
    <div style={{ padding:24 }}>
      <div className="sec-title">🔭 ZERO-KNOWLEDGE CHALLENGE</div>
      {phase === 0 && (
        <div>
          <div style={{ fontSize:13, color:'#87918C', marginBottom:20, lineHeight:1.6 }}>
            A ZK proof lets you convince someone a statement is true WITHOUT revealing WHY it's true. In Fluton, users prove they own notes without revealing which deposits created them.
          </div>
          <div style={{ padding:16, background:'rgba(0,212,255,.08)', border:'1px solid rgba(0,212,255,.3)', borderRadius:10, marginBottom:16 }}>
            <div style={{ fontSize:12, color:'#00d4ff', marginBottom:4, fontFamily:'Orbitron,sans-serif' }}>THE SECRET</div>
            <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:40, color:'#00d4ff', textAlign:'center', margin:'12px 0' }}>???</div>
            <div style={{ fontSize:11, color:'#87918C' }}>I know a secret number. I will PROVE I know it without telling you what it is.</div>
          </div>
          <div style={{ padding:16, background:'rgba(16,23,20,.8)', border:'1px solid #1a3028', borderRadius:10, marginBottom:16 }}>
            <div style={{ fontSize:12, color:'#87918C', marginBottom:8 }}>The hash of my secret (public commitment):</div>
            <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:11, color:'#00D99A', wordBreak:'break-all' }}>{hash(secret)}</div>
          </div>
          <div style={{ fontSize:13, color:'#87918C', marginBottom:16 }}>Can you guess my secret just from its hash? Try to verify my commitment.</div>
          <div style={{ display:'flex', gap:10, marginBottom:16 }}>
            <input type="number" value={guess} onChange={e=>setGuess(e.target.value)}
              placeholder="Enter your guess..."
              style={{ flex:1, background:'rgba(16,23,20,.9)', border:'1px solid #1a3028', borderRadius:8,
                padding:'10px 14px', color:'#F5F7F6', fontSize:14 }}/>
            <button className="btn btn-secondary" onClick={() => setRev(true)}>Verify Hash</button>
          </div>
          {revealed && (
            <div style={{ padding:12, background:'rgba(255,68,85,.1)', border:'1px solid rgba(255,68,85,.3)', borderRadius:8, marginBottom:16 }}>
              <div style={{ color:'#ff4455', fontSize:13 }}>
                {hash(+guess) === hash(secret)
                  ? '🎯 Lucky guess! But in a real ZK system, this hash is cryptographically infeasible to reverse.'
                  : `❌ Wrong! Hash of ${guess} = ${hash(+guess)} ≠ ${hash(secret)}`}
              </div>
            </div>
          )}
          <button className="btn btn-primary" onClick={() => setPhase(1)}>See the ZK Proof →</button>
        </div>
      )}
      {phase === 1 && (
        <div>
          <div style={{ fontSize:13, color:'#87918C', marginBottom:16, lineHeight:1.6 }}>
            Now I'll prove I know the secret using a Zero-Knowledge Proof — without revealing the number itself.
          </div>
          <div style={{ padding:16, background:'rgba(0,217,154,.08)', border:'1px solid rgba(0,217,154,.3)', borderRadius:10, marginBottom:16 }}>
            <div style={{ fontSize:11, color:'#87918C', marginBottom:8, fontFamily:'Orbitron,sans-serif' }}>ZK PROOF GENERATION</div>
            <div style={{ fontSize:11, color:'#87918C' }}>Prover's private input: <span style={{color:'#00D99A'}}>[SECRET — hidden]</span></div>
            <div style={{ fontSize:11, color:'#87918C' }}>Public commitment: <span style={{color:'#00D99A'}}>{hash(secret)}</span></div>
            <div style={{ fontSize:11, color:'#87918C', margin:'8px 0' }}>Proof (Groth16): <span style={{color:'#9945ff'}}>π = (A:0xab12..., B:0x34cd..., C:0xef89...)</span></div>
            <div style={{ fontSize:11, color:'#87918C' }}>Statement: "I know a value x such that hash(x) = {hash(secret)}"</div>
          </div>
          <div style={{ padding:16, background:'rgba(153,69,255,.08)', border:'1px solid rgba(153,69,255,.3)', borderRadius:10, marginBottom:16 }}>
            <div style={{ fontSize:11, color:'#9945ff', marginBottom:8, fontFamily:'Orbitron,sans-serif' }}>VERIFIER CHECKS</div>
            <div style={{ fontSize:11, color:'#87918C' }}>✅ Proof structure valid</div>
            <div style={{ fontSize:11, color:'#87918C' }}>✅ Commitment matches</div>
            <div style={{ fontSize:11, color:'#87918C' }}>✅ No secret revealed</div>
            <div style={{ fontSize:11, color:'#87918C', marginTop:8 }}>Verdict: <span style={{color:'#00D99A', fontFamily:'Orbitron,sans-serif'}}>PROOF ACCEPTED</span></div>
          </div>
          <div style={{ fontSize:13, color:'#87918C', marginBottom:16, lineHeight:1.6 }}>
            The secret was <strong style={{color:'#00D99A'}}>{secret}</strong>. The verifier confirmed I knew it without learning the value. This is exactly how Fluton proves note ownership.
          </div>
          <button className="btn btn-primary" onClick={onComplete}>Complete ZK Challenge ✅</button>
        </div>
      )}
    </div>
  )
}

/* ══════════════════════════════════════════
   MINI-GAME 3: MEV DEFENDER
══════════════════════════════════════════ */
function MEVDefender({ onComplete, showToast }) {
  const canvasRef = useRef(null)
  const stateRef  = useRef({
    running:false, score:0, lives:3, frame:0, defended:0,
    tx:{ x:50, y:150, w:40, h:40, shielded:false, shieldTime:0 },
    bots:[], shields:[], particles:[],
    speed:2,
  })
  const [display, setDisplay] = useState({ score:0, lives:3, defended:0 })
  const [gameState, setGameState] = useState('idle') // idle, playing, over, won

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const W=canvas.width, H=canvas.height
    const S = stateRef.current

    ctx.fillStyle='#030610'
    ctx.fillRect(0,0,W,H)

    // Grid
    ctx.strokeStyle='rgba(0,217,154,.04)'
    for (let x=0;x<W;x+=40) { ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke() }
    for (let y=0;y<H;y+=40) { ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke() }

    // Track
    ctx.strokeStyle='rgba(0,217,154,.2)'; ctx.lineWidth=1; ctx.setLineDash([8,8])
    ctx.beginPath(); ctx.moveTo(0,H/2); ctx.lineTo(W,H/2); ctx.stroke(); ctx.setLineDash([])

    if (!S.running) {
      ctx.fillStyle='rgba(0,217,154,.7)'; ctx.font='14px Orbitron,sans-serif'
      ctx.textAlign='center'
      ctx.fillText(gameState==='over'?'CHAIN EXPOSED — Press RESET':'Press START to defend the mempool', W/2, H/2-10)
      ctx.font='11px Share Tech Mono,monospace'; ctx.fillStyle='rgba(135,145,140,.6)'
      ctx.fillText('SPACE to shield · Arrow keys to dodge', W/2, H/2+15)
      return
    }

    // Particles
    for (let i=S.particles.length-1;i>=0;i--) {
      const p=S.particles[i]; p.x+=p.vx; p.y+=p.vy; p.life-=0.05; p.size*=0.93
      if(p.life<=0){S.particles.splice(i,1);continue}
      ctx.globalAlpha=p.life; ctx.fillStyle=p.color
      ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,Math.PI*2); ctx.fill()
      ctx.globalAlpha=1
    }

    // Shields pickup
    S.shields.forEach((s,i) => {
      s.x -= S.speed; s.rot += 0.05
      ctx.save(); ctx.translate(s.x,s.y); ctx.rotate(s.rot)
      ctx.fillStyle='rgba(0,217,154,.2)'; ctx.strokeStyle='#00D99A'; ctx.lineWidth=2
      ctx.beginPath(); ctx.moveTo(0,-12); ctx.lineTo(10,8); ctx.lineTo(-10,8); ctx.closePath()
      ctx.fill(); ctx.stroke(); ctx.restore()
      if (Math.abs(s.x-S.tx.x)<30 && Math.abs(s.y-S.tx.y)<30) {
        S.shields.splice(i,1); S.tx.shielded=true; S.tx.shieldTime=180
        for(let p=0;p<10;p++) S.particles.push({x:S.tx.x,y:S.tx.y,vx:(Math.random()-.5)*5,vy:(Math.random()-.5)*5,life:1,color:'#00D99A',size:4})
      }
    })

    // Bots
    S.bots.forEach((b,i) => {
      b.x -= b.speed
      const hit = !S.tx.shielded && Math.abs(b.x-S.tx.x)<35 && Math.abs(b.y-S.tx.y)<35
      if (hit || b.x<-20) {
        if (hit) {
          S.lives--; S.bots.splice(i,1)
          for(let p=0;p<12;p++) S.particles.push({x:S.tx.x,y:S.tx.y,vx:(Math.random()-.5)*6,vy:(Math.random()-.5)*6,life:1,color:'#ff4455',size:5})
        } else { S.bots.splice(i,1); S.score+=10; S.defended++ }
        return
      }
      ctx.fillStyle=b.color+'33'; ctx.strokeStyle=b.color; ctx.lineWidth=2
      ctx.fillRect(b.x-15,b.y-15,30,30); ctx.strokeRect(b.x-15,b.y-15,30,30)
      ctx.font='16px serif'; ctx.textAlign='center'; ctx.fillText(b.emoji,b.x,b.y+6)
      ctx.font='7px Orbitron,sans-serif'; ctx.fillStyle=b.color
      ctx.fillText(b.label,b.x,b.y-18)
    })

    if (S.tx.shieldTime>0) { S.tx.shieldTime--; if(S.tx.shieldTime===0) S.tx.shielded=false }

    // Tx (player)
    if (S.tx.shielded) { ctx.shadowColor='#00D99A'; ctx.shadowBlur=20 }
    ctx.fillStyle=S.tx.shielded?'rgba(0,217,154,.4)':'rgba(0,212,255,.3)'
    ctx.strokeStyle=S.tx.shielded?'#00D99A':'#00d4ff'; ctx.lineWidth=2
    ctx.fillRect(S.tx.x-20,S.tx.y-20,40,40); ctx.strokeRect(S.tx.x-20,S.tx.y-20,40,40)
    ctx.font='20px serif'; ctx.textAlign='center'; ctx.fillText('💸',S.tx.x,S.tx.y+8)
    if(S.tx.shielded) { ctx.font='10px Orbitron,sans-serif'; ctx.fillStyle='#00D99A'; ctx.fillText('SHIELDED',S.tx.x,S.tx.y+28) }
    ctx.shadowBlur=0

    // HUD
    ctx.fillStyle='rgba(0,0,0,.5)'; ctx.fillRect(0,0,W,30)
    ctx.font='10px Orbitron,sans-serif'; ctx.textAlign='left'; ctx.fillStyle='#00D99A'
    ctx.fillText(`SCORE: ${S.score}`,10,20)
    ctx.fillStyle='#ff4455'; ctx.fillText(`LIVES: ${'❤️'.repeat(Math.max(0,S.lives))}`,160,20)
    ctx.fillStyle='#9945ff'; ctx.fillText(`DEFENDED: ${S.defended}`,320,20)

    setDisplay({ score:S.score, lives:S.lives, defended:S.defended })

    if (S.lives<=0) { S.running=false; setGameState('over'); return }
    if (S.defended>=20) { S.running=false; setGameState('won'); onComplete(); return }

    S.frame++; S.speed = 2 + S.frame*0.002
    if (S.frame%80===0) {
      const types=[{emoji:'🤖',label:'FRONT-RUN',color:'#ff4455'},{emoji:'🥪',label:'SANDWICH',color:'#ff8800'},{emoji:'👁️',label:'WATCHER',color:'#ff2244'}]
      const t=types[Math.floor(Math.random()*types.length)]
      S.bots.push({x:W+20,y:80+Math.random()*(H-120),speed:S.speed+Math.random()*2,...t})
    }
    if (S.frame%200===0) S.shields.push({x:W+20,y:80+Math.random()*(H-120),rot:0})

    requestAnimationFrame(drawFrame)
  }, [onComplete])

  useEffect(() => {
    const handleKey = e => {
      const S=stateRef.current; if(!S.running) return
      if (e.key==='ArrowUp'||e.key==='w') S.tx.y=Math.max(40,S.tx.y-25)
      if (e.key==='ArrowDown'||e.key==='s') S.tx.y=Math.min(canvasRef.current?.height-40,S.tx.y+25)
      if (e.key===' ') { S.tx.shielded=true; S.tx.shieldTime=120 }
    }
    window.addEventListener('keydown',handleKey)
    return ()=>window.removeEventListener('keydown',handleKey)
  },[])

  function startMEV() {
    const S=stateRef.current
    Object.assign(S,{running:true,score:0,lives:3,frame:0,defended:0,bots:[],shields:[],particles:[],speed:2})
    S.tx={x:80,y:150,w:40,h:40,shielded:false,shieldTime:0}
    setGameState('playing'); requestAnimationFrame(drawFrame)
  }

  return (
    <div style={{ padding:24 }}>
      <div className="sec-title">⚔️ MEV DEFENDER</div>
      <div style={{ fontSize:13, color:'#87918C', marginBottom:12, lineHeight:1.6 }}>
        Your transaction (💸) is in the mempool. MEV bots are coming. Use <strong style={{color:'#00D99A'}}>↑↓ arrows</strong> to dodge, <strong style={{color:'#00D99A'}}>SPACE</strong> to activate shield. Defend 20 transactions to win!
      </div>
      <canvas ref={canvasRef} width={560} height={260}
        style={{ border:'2px solid #1a3028', borderRadius:8, display:'block',
          boxShadow:'0 0 20px rgba(0,217,154,.1)', maxWidth:'100%' }}/>
      <div style={{ display:'flex', gap:10, marginTop:10, flexWrap:'wrap' }}>
        <button className="btn btn-primary" onClick={startMEV}>▶ {gameState==='over'?'RESTART':'START'}</button>
        {gameState==='won' && <button className="btn btn-secondary" onClick={onComplete}>Complete ✅</button>}
      </div>
      {gameState==='won' && (
        <div style={{ marginTop:12, padding:12, background:'rgba(0,217,154,.1)', border:'1px solid #00D99A', borderRadius:8 }}>
          <div style={{ color:'#00D99A', fontSize:13 }}>🏆 20 transactions defended! With Fluton\'s encrypted intents, bots can\'t see what to attack.</div>
        </div>
      )}
    </div>
  )
}

/* ══════════════════════════════════════════
   MINI-GAME 4: PRIVACY NETWORK
══════════════════════════════════════════ */
function PrivacyNetwork({ onComplete }) {
  const items = [
    { id:'note',    label:'Private Note',       desc:'Contains amount, owner key, blinding, asset' },
    { id:'commit',  label:'Commitment',          desc:'Poseidon hash of note — public tree leaf' },
    { id:'null',    label:'Nullifier',           desc:'Revealed when spending — proves note used once' },
    { id:'proof',   label:'ZK Proof',            desc:'Proves validity without revealing note contents' },
    { id:'pool',    label:'Privacy Pool',        desc:'Smart contract holding encrypted reserves' },
  ]
  const matches = [
    { id:'note',   match:'commit',  q:'What does a note\'s Poseidon hash create?' },
    { id:'null',   match:'proof',   q:'What must accompany a nullifier to spend a note?' },
    { id:'commit', match:'pool',    q:'Where are commitments stored on-chain?' },
  ]
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState(null)
  const [correct, setCorrect] = useState([])

  if (current >= matches.length) {
    return (
      <div style={{ padding:24, textAlign:'center' }}>
        <div style={{ fontSize:48, marginBottom:12 }}>🌐</div>
        <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:20, color:'#00D99A', marginBottom:8 }}>Network Connected!</div>
        <div style={{ color:'#87918C', marginBottom:20 }}>You understand how Fluton's privacy components link together.</div>
        <button className="btn btn-primary" onClick={onComplete}>Complete ✅</button>
      </div>
    )
  }

  const m = matches[current]
  return (
    <div style={{ padding:24 }}>
      <div className="sec-title">🌐 PRIVACY NETWORK — {current+1}/3</div>
      <div style={{ fontSize:14, color:'#F5F7F6', marginBottom:20 }}>{m.q}</div>
      <div style={{ display:'flex', gap:16, alignItems:'center', marginBottom:16, flexWrap:'wrap' }}>
        <div style={{ padding:'12px 16px', background:'rgba(0,212,255,.1)', border:'1px solid #00d4ff', borderRadius:8, fontSize:13, color:'#00d4ff', fontFamily:'Orbitron,sans-serif' }}>
          {items.find(i=>i.id===m.id)?.label}
        </div>
        <div style={{ color:'#87918C' }}>→ connects to →</div>
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
        {items.filter(i=>i.id!==m.id).map(i => (
          <button key={i.id} onClick={() => {
            if (i.id === m.match) {
              setCorrect(c=>[...c,m.id]); setCurrent(c=>c+1); setSelected(null)
            } else { setSelected(i.id) }
          }} style={{
            background: selected===i.id?'rgba(255,68,85,.15)':correct.includes(i.id)?'rgba(0,217,154,.1)':'rgba(16,23,20,.8)',
            border:`1px solid ${selected===i.id?'#ff4455':'#1a3028'}`,
            borderRadius:8, padding:'12px 16px', cursor:'pointer', textAlign:'left',
          }}>
            <div style={{ fontSize:13, color:'#F5F7F6' }}>{i.label}</div>
            <div style={{ fontSize:11, color:'#87918C' }}>{i.desc}</div>
          </button>
        ))}
      </div>
      {selected && <div style={{ marginTop:12, color:'#ff4455', fontSize:12 }}>Not quite — try again!</div>}
    </div>
  )
}

/* ══════════════════════════════════════════
   MINI-GAME 5: PRIVATE TRANSFER SIMULATOR
══════════════════════════════════════════ */
function TransferSim({ onComplete }) {
  const [step, setStep] = useState(0)
  const [amount, setAmount] = useState(100)
  const [token, setToken] = useState('USDC')
  const [useRelayer, setUseRelayer] = useState(true)

  const publicWith    = useRelayer ? ['Relayer address','New commitments on tree','Ciphertexts (encrypted)'] : ['YOUR wallet address','New commitments on tree','Ciphertexts (encrypted)']
  const hiddenWith    = ['Transfer amount','Recipient identity','Token type', ...(useRelayer?['Original sender']:[])]

  if (step===0) return (
    <div style={{ padding:24 }}>
      <div className="sec-title">📨 PRIVATE TRANSFER SIMULATOR</div>
      <div style={{ fontSize:13, color:'#87918C', marginBottom:20 }}>Configure your private payment.</div>
      <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
        <div>
          <div style={{ fontSize:11, color:'#87918C', marginBottom:6 }}>Amount</div>
          <input type="number" value={amount} onChange={e=>setAmount(+e.target.value)}
            style={{ background:'rgba(16,23,20,.9)', border:'1px solid #1a3028', borderRadius:8,
              padding:'10px 14px', color:'#00D99A', fontFamily:'Orbitron,sans-serif', fontSize:16, width:'100%' }}/>
        </div>
        <div>
          <div style={{ fontSize:11, color:'#87918C', marginBottom:6 }}>Token</div>
          <select value={token} onChange={e=>setToken(e.target.value)}
            style={{ background:'rgba(16,23,20,.9)', border:'1px solid #1a3028', borderRadius:8,
              padding:'10px 14px', color:'#F5F7F6', fontSize:14, width:'100%' }}>
            <option>USDC</option><option>WETH</option>
          </select>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <input type="checkbox" checked={useRelayer} onChange={e=>setUseRelayer(e.target.checked)} id="rel" style={{ width:18, height:18 }}/>
          <label htmlFor="rel" style={{ fontSize:13, color:'#87918C' }}>Use Relayer (hides your sender address)</label>
        </div>
        <button className="btn btn-primary" onClick={()=>setStep(1)}>Initiate Private Transfer →</button>
      </div>
    </div>
  )

  if (step===1) return (
    <div style={{ padding:24 }}>
      <div className="sec-title">📨 GENERATING ZK PROOF</div>
      <div style={{ display:'flex', gap:12, alignItems:'center', marginBottom:20 }}>
        <div style={{ width:24, height:24, border:'3px solid #00D99A', borderTopColor:'transparent',
          borderRadius:'50%', animation:'spin .8s linear infinite' }}/>
        <div style={{ fontSize:13, color:'#87918C' }}>Building join-split proof in browser... (simulated)</div>
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:6, marginBottom:20 }}>
        {['Selecting input notes', 'Computing nullifiers', 'Building Merkle proof', 'Generating Groth16 proof', 'Encrypting output notes'].map((s,i) => (
          <div key={i} style={{ fontSize:11, color:'#00D99A' }}>✅ {s}</div>
        ))}
      </div>
      <button className="btn btn-primary" onClick={()=>setStep(2)}>Submit to Relayer →</button>
    </div>
  )

  return (
    <div style={{ padding:24 }}>
      <div className="sec-title">📨 TRANSFER COMPLETE</div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:20 }}>
        <div style={{ background:'rgba(255,68,85,.08)', border:'1px solid rgba(255,68,85,.3)', borderRadius:10, padding:16 }}>
          <div style={{ fontSize:11, color:'#ff4455', marginBottom:8, fontFamily:'Orbitron,sans-serif' }}>👁️ PUBLIC ON-CHAIN</div>
          {publicWith.map((i,idx)=><div key={idx} style={{ fontSize:11, color:'#87918C', padding:'3px 0' }}>• {i}</div>)}
        </div>
        <div style={{ background:'rgba(0,217,154,.08)', border:'1px solid rgba(0,217,154,.3)', borderRadius:10, padding:16 }}>
          <div style={{ fontSize:11, color:'#00D99A', marginBottom:8, fontFamily:'Orbitron,sans-serif' }}>🔒 HIDDEN</div>
          {hiddenWith.map((i,idx)=><div key={idx} style={{ fontSize:11, color:'#87918C', padding:'3px 0' }}>• {i}</div>)}
        </div>
      </div>
      <div style={{ padding:12, background:'rgba(0,217,154,.06)', border:'1px solid rgba(0,217,154,.2)', borderRadius:8, marginBottom:16 }}>
        <div style={{ fontSize:12, color:'#87918C' }}>
          Your {amount} {token} reached the recipient. They decrypt their note with their private key.
          {useRelayer ? ' Your wallet never appeared on-chain.' : ' Your wallet was visible as the sender.'}
        </div>
      </div>
      <button className="btn btn-primary" onClick={onComplete}>Complete Simulator ✅</button>
    </div>
  )
}

/* ══════════════════════════════════════════
   MAIN MINIGAMES MENU
══════════════════════════════════════════ */
const GAMES = [
  { id:'fhe',      label:'FHE Lab',                   icon:'🔬', color:'#ffdd00', comp:FHELab,      xp:150, desc:'Explore encrypted computation' },
  { id:'zk',       label:'ZK Challenge',              icon:'🔭', color:'#00d4ff', comp:ZKChallenge, xp:150, desc:'Prove knowledge without revealing secrets' },
  { id:'mev',      label:'MEV Defender',              icon:'⚔️', color:'#ff4455', comp:MEVDefender, xp:150, desc:'Defend transactions from bots' },
  { id:'network',  label:'Privacy Network',           icon:'🌐', color:'#9945ff', comp:PrivacyNetwork,xp:150,desc:'Connect the components of Fluton' },
  { id:'transfer', label:'Private Transfer Simulator',icon:'📨', color:'#00D99A', comp:TransferSim, xp:150, desc:'Simulate a confidential payment' },
]

export default function MiniGames({ save, setSave, goTo, showToast }) {
  const [current, setCurrent] = useState(null)

  function complete(gameId) {
    let s = addXP({ ...save }, 150)
    s = { ...s, minigameScores: { ...s.minigameScores, [gameId]: (s.minigameScores[gameId]||0)+1 } }
    setSave(s)
    showToast('🎮 Mini-game complete! +150 XP')
    setCurrent(null)
  }

  if (current) {
    const g = GAMES.find(x=>x.id===current)
    const Comp = g.comp
    return (
      <div style={{ minHeight:'100vh', position:'relative', zIndex:1 }}>
        <div style={{ padding:'12px 24px', display:'flex', alignItems:'center', gap:16,
          borderBottom:'1px solid #1a3028', background:'rgba(8,11,10,.8)' }}>
          <button className="btn btn-secondary" style={{ padding:'6px 14px', fontSize:11 }} onClick={() => setCurrent(null)}>← Back</button>
          <span style={{ fontFamily:'Orbitron,sans-serif', fontSize:13, color:g.color }}>{g.icon} {g.label.toUpperCase()}</span>
        </div>
        <div style={{ maxWidth:640, margin:'0 auto' }}>
          <div className="glass" style={{ margin:24 }}>
            <Comp onComplete={() => complete(current)} showToast={showToast} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight:'100vh', position:'relative', zIndex:1 }}>
      <div style={{ padding:'12px 24px', display:'flex', alignItems:'center', gap:16,
        borderBottom:'1px solid #1a3028', background:'rgba(8,11,10,.8)' }}>
        <button className="btn btn-secondary" style={{ padding:'6px 14px', fontSize:11 }} onClick={() => goTo('menu')}>← Menu</button>
        <span style={{ fontFamily:'Orbitron,sans-serif', fontSize:14, color:'#00D99A' }}>MINI-GAMES</span>
      </div>
      <div style={{ maxWidth:720, margin:'0 auto', padding:24 }}>
        <CatGuide message="Five interactive simulations. Each one teaches a different layer of Fluton's technology. +150 XP each." expression="excited"/>
        <div style={{ marginTop:24, display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:14 }}>
          {GAMES.map(g => {
            const played = save.minigameScores[g.id] > 0
            return (
              <div key={g.id} className="glass" style={{ padding:20, cursor:'pointer', transition:'all .25s' }}
                onClick={() => setCurrent(g.id)}
                onMouseEnter={e=>e.currentTarget.style.borderColor=g.color+'66'}
                onMouseLeave={e=>e.currentTarget.style.borderColor='#1a3028'}>
                <div style={{ fontSize:32, marginBottom:10 }}>{g.icon}</div>
                <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:13, color:g.color, marginBottom:4 }}>{g.label}</div>
                <div style={{ fontSize:11, color:'#87918C', marginBottom:12 }}>{g.desc}</div>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <span style={{ fontSize:11, color:g.color, fontFamily:'Orbitron,sans-serif' }}>+{g.xp} XP</span>
                  {played ? <span className="badge badge-live">✅ Done</span> : <span className="badge badge-low">New</span>}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
