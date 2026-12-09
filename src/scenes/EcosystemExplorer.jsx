import React, { useState } from 'react'
import CatGuide from '../components/CatGuide.jsx'

const FEATURES = [
  { id:'pool',       name:'Privacy Pool',           status:'live',     icon:'🏊', color:'#00D99A',
    desc:'Smart contracts on Arbitrum One holding encrypted FHERC20 token reserves. Shared Merkle tree for USDC and WETH.',
    details:['Deployed on Arbitrum One','Supports USDC and WETH','Shared anonymity set for all tokens','FHERC20 encrypted reserves','Groth16 ZK proofs (Circom)','Poseidon hashing'] },
  { id:'shield',     name:'Shielding (Deposit)',    status:'live',     icon:'🛡️', color:'#00D99A',
    desc:'Deposit USDC or WETH into the Privacy Pool. TOKEN (one-step) or eTOKEN (multi-step FHE-verified) formats.',
    details:['TOKEN format: one-step','eTOKEN format: multi-step','Deposit screening required','Minimum: 10 USDC / 0.001 ETH','Referral system included','Fail-closed: API down = deposits stop'] },
  { id:'unshield',   name:'Unshielding (Withdraw)', status:'live',     icon:'📤', color:'#00D99A',
    desc:'Withdraw from the Privacy Pool. 0.35% platform fee. Relayer submits the tx to hide your sender address.',
    details:['Platform fee: 0.35% (max 1%)','2-day notice period for fee changes','Relayer submits tx (hides sender)','TOKEN or eTOKEN output','Change note stays inside pool','Payout status tracked on-chain'] },
  { id:'transfer',   name:'Private Transfers',      status:'live',     icon:'📨', color:'#00D99A',
    desc:'Send assets inside the pool with zero on-chain trace. Amount, recipient, and token stay hidden. Relayer hides sender.',
    details:['Amount hidden','Recipient hidden','Token hidden','Sender hidden (with relayer)','No gas needed to receive','Proof built in browser'] },
  { id:'fhe',        name:'FHE (FHERC20)',          status:'live',     icon:'🔬', color:'#00D99A',
    desc:'Fully Homomorphic Encryption via Fhenix CoFHE. Pool reserves and balances stored as encrypted ciphertexts.',
    details:['Fhenix CoFHE coprocessor','FHERC20 wrapper for each token','Encrypted reserves','Backing invariant verifiable by anyone','Silent-zero transfer handled','Multi-step deposit verifies receipt'] },
  { id:'zk',         name:'ZK Proofs',              status:'live',     icon:'🔭', color:'#00D99A',
    desc:'Groth16 proofs (Circom/snarkjs). Join-split circuit: up to 2 inputs, 3 outputs. 16-input consolidation circuit.',
    details:['Groth16 (snarkjs + Circom)','Proof generated in browser','2-input standard circuit','16-input consolidation circuit','Poseidon Merkle tree (depth 20)','Trusted setup included'] },
  { id:'relayer',    name:'Relayer Network',         status:'live',     icon:'⚡', color:'#00D99A',
    desc:'Hosted relayer at relayer.fluton.io. Fee paid as private note. Anyone can run their own relayer.',
    details:['Fee paid as private note (slot 2)','Relayer is on-chain sender','Cannot redirect payments','Minimum fee enforced','Self-hostable (Docker image coming)','Proof-bound fee prevents cheating'] },
  { id:'viewkey',    name:'View Keys',              status:'live',     icon:'🗝️', color:'#00D99A',
    desc:'Read-only key for auditors/accountants. Shows full balance and history. Cannot create proofs or move funds.',
    details:['Derived from spend key','Shows balance and history','Shows which notes are spent','Cannot spend funds','Cannot see outgoing recipients','Share with auditors safely'] },
  { id:'screening',  name:'Deposit Screening',      status:'live',     icon:'🛂', color:'#00D99A',
    desc:'Every deposit screened via CipherOwl through Fluton API. Signed attestation required. Fail-closed design.',
    details:['Powered by CipherOwl','EIP-712 signed attestation','One-time-use nonce','1-hour validity','Fail-closed (API down = no deposits)','Entry-only (not withdrawals/transfers)'] },
  { id:'intents',    name:'Encrypted Intents',      status:'planned',  icon:'🎯', color:'#9945ff',
    desc:'[PLANNED] Cross-chain swaps with encrypted parameters. Solvers compute on ciphertexts. No front-running possible.',
    details:['Intent encrypted before broadcast','Solvers cannot see amounts/tokens','Cross-chain execution','No MEV possible','SDK: @fluton/sdk intent client','Not yet deployed'] },
  { id:'sdk',        name:'Fluton SDK',             status:'progress', icon:'📦', color:'#ffdd00',
    desc:'TypeScript SDK. Pool client documented and available. Intent client planned. Not yet published to npm.',
    details:['Pool client: documented','Intent client: planned','Not on npm yet','Browser + Node entry points','Viem-based','snarkjs for proving'] },
  { id:'private_swap',name:'Private Swaps',         status:'planned',  icon:'🔄', color:'#9945ff',
    desc:'[PLANNED] Trade tokens without revealing amounts or strategy to validators, relayers, or competing traders.',
    details:['Not yet deployed','Part of encrypted intents roadmap','Strategy stays encrypted','No front-running','Requires intent client','Multi-chain support planned'] },
]

const STATUS_MAP = {
  live:     { label:'LIVE',        color:'#00D99A', cls:'badge-live' },
  progress: { label:'IN PROGRESS', color:'#ffdd00', cls:'badge-progress' },
  planned:  { label:'PLANNED',     color:'#9945ff', cls:'badge-planned' },
}

export default function EcosystemExplorer({ save, goTo }) {
  const [selected, setSelected] = useState(null)
  const [filter,   setFilter]   = useState('all')

  const filtered = filter==='all' ? FEATURES : FEATURES.filter(f=>f.status===filter)
  const feat = selected ? FEATURES.find(f=>f.id===selected) : null

  return (
    <div style={{ minHeight:'100vh', position:'relative', zIndex:1 }}>
      <div style={{ padding:'12px 24px', display:'flex', alignItems:'center', gap:16,
        borderBottom:'1px solid #1a3028', background:'rgba(8,11,10,.8)' }}>
        <button className="btn btn-secondary" style={{ padding:'6px 14px', fontSize:11 }} onClick={() => goTo('menu')}>← Menu</button>
        <span style={{ fontFamily:'Orbitron,sans-serif', fontSize:14, color:'#00D99A' }}>ECOSYSTEM EXPLORER</span>
      </div>
      <div style={{ maxWidth:900, margin:'0 auto', padding:24 }}>
        <CatGuide message='"Every component of the Fluton ecosystem. Green = live today. Yellow = in progress. Purple = planned roadmap."' expression="idle"/>

        {/* Filter */}
        <div style={{ display:'flex', gap:10, margin:'20px 0', flexWrap:'wrap' }}>
          {[['all','All Features'],['live','✅ Live'],['progress','🔄 In Progress'],['planned','🔮 Planned']].map(([v,l]) => (
            <button key={v} onClick={() => setFilter(v)} className={filter===v?'btn btn-primary':'btn btn-secondary'}
              style={{ padding:'8px 16px', fontSize:11 }}>{l}</button>
          ))}
        </div>

        {/* Stats */}
        <div style={{ display:'flex', gap:14, marginBottom:20, flexWrap:'wrap' }}>
          {[
            {label:'Live', count:FEATURES.filter(f=>f.status==='live').length,     color:'#00D99A'},
            {label:'In Progress', count:FEATURES.filter(f=>f.status==='progress').length, color:'#ffdd00'},
            {label:'Planned', count:FEATURES.filter(f=>f.status==='planned').length,  color:'#9945ff'},
          ].map(s => (
            <div key={s.label} style={{ background:`${s.color}11`, border:`1px solid ${s.color}44`, borderRadius:8, padding:'8px 16px', textAlign:'center' }}>
              <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:20, color:s.color }}>{s.count}</div>
              <div style={{ fontSize:10, color:'#87918C' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:12 }}>
          {filtered.map(f => {
            const st = STATUS_MAP[f.status]
            return (
              <div key={f.id} className="glass" style={{
                padding:18, cursor:'pointer', transition:'all .25s',
                borderColor: selected===f.id ? f.color+'88' : '#1a3028',
                boxShadow: selected===f.id ? `0 0 20px ${f.color}22` : 'none',
              }} onClick={() => setSelected(selected===f.id?null:f.id)}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:10 }}>
                  <span style={{ fontSize:24 }}>{f.icon}</span>
                  <span className={`badge ${st.cls}`}>{st.label}</span>
                </div>
                <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:12, color:f.color, marginBottom:4 }}>{f.name}</div>
                <div style={{ fontSize:11, color:'#87918C', lineHeight:1.5 }}>{f.desc.slice(0,80)}...</div>
              </div>
            )
          })}
        </div>

        {/* Detail panel */}
        {feat && (
          <div className="glass" style={{ marginTop:20, padding:24, borderColor:`${feat.color}44` }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:12 }}>
              <div>
                <div style={{ fontSize:28, marginBottom:4 }}>{feat.icon}</div>
                <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:18, color:feat.color }}>{feat.name}</div>
              </div>
              <span className={`badge ${STATUS_MAP[feat.status].cls}`} style={{ fontSize:11 }}>
                {STATUS_MAP[feat.status].label}
              </span>
            </div>
            <div style={{ fontSize:13, color:'#c8e0ff', marginBottom:16, lineHeight:1.6 }}>{feat.desc}</div>
            <div className="sec-title">Technical Details</div>
            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
              {feat.details.map((d,i) => (
                <div key={i} style={{ display:'flex', gap:10, fontSize:12, color:'#87918C' }}>
                  <span style={{ color:feat.color }}>→</span>{d}
                </div>
              ))}
            </div>
            {feat.status==='planned' && (
              <div style={{ marginTop:16, padding:10, background:'rgba(153,69,255,.1)', border:'1px solid rgba(153,69,255,.3)', borderRadius:8 }}>
                <div style={{ fontSize:11, color:'#9945ff' }}>🔮 This is a planned feature. It is not currently deployed or available. This game presents it as a simulation for educational purposes only.</div>
              </div>
            )}
          </div>
        )}

        <div style={{ marginTop:20, padding:14, background:'rgba(0,217,154,.04)', border:'1px solid rgba(0,217,154,.15)', borderRadius:8, fontSize:11, color:'#87918C', textAlign:'center' }}>
          Content based on official Fluton documentation at docs.fluton.io · Status as of latest available information
        </div>
      </div>
    </div>
  )
}
