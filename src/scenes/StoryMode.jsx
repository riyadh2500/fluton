import React, { useState } from 'react'
import { addXP, completeChapter, writeSave } from '../systems/save.js'
import CatGuide from '../components/CatGuide.jsx'
import { CHAPTERS } from '../data/questions.js'

const CHAPTER_CONTENT = {
  1: {
    catMsg: '"Look at this city. Every transaction — amounts, addresses, strategy — permanently public. The chain never forgets. Let\'s find out exactly what gets exposed."',
    steps: [
      {
        type:'info', title:'Public Blockchain Transparency',
        content:`On Ethereum and Arbitrum, every transaction is permanently recorded and readable by anyone. When you send 100 USDC to a DeFi protocol, the world sees:
        <br/><br/>
        • <strong>Your wallet address</strong> — permanently linked to this action<br/>
        • <strong>The exact amount</strong> — 100 USDC<br/>
        • <strong>The recipient protocol</strong> — Uniswap, Aave, etc.<br/>
        • <strong>The timestamp</strong> — exactly when<br/><br/>
        This is called <strong>blockchain transparency</strong>. It's great for auditability, but terrible for financial privacy.`,
      },
      {
        type:'puzzle', title:'Identify the Exposed Data',
        question:'A trader sends 50,000 USDC to a DeFi protocol at 2 AM. What can a competitor see?',
        options:['Nothing — it\'s anonymous','The exact amount, their wallet address, the protocol, and the timestamp','Only the amount','Only the sender address'],
        correct:1,
        exp:'"Exactly right. Every detail is public. That trader just told every MEV bot on the network: I have 50K USDC and I\'m trading right now. Front-running bots are already preparing."',
      },
      {
        type:'info', title:'MEV: The Cost of Transparency',
        content:`Maximal Extractable Value (MEV) is profit extracted by exploiting public transaction visibility.<br/><br/>
        <strong>Front-running:</strong> A bot sees your pending transaction and executes the same trade first.<br/>
        <strong>Sandwich attacks:</strong> A bot places trades before AND after yours, profiting from the price impact.<br/>
        <strong>Back-running:</strong> Following your transaction to capture arbitrage.<br/><br/>
        In 2023, MEV extraction exceeded <strong>$1 billion</strong> on Ethereum alone. Every public transaction is a target.`,
      },
      {
        type:'puzzle', title:'MEV Detection',
        question:'Which scenario creates the highest MEV vulnerability?',
        options:['Sending ETH to a cold wallet','Swapping 100,000 USDC on a public DEX without privacy','Staking on a L2','Checking your balance'],
        correct:1,
        exp:'"Large DEX swaps are prime MEV targets. The mempool is public — bots see your transaction and can sandwich you before it confirms. With Fluton\'s encrypted intents, this exposure disappears."',
      },
    ],
  },
  2: {
    catMsg: '"I know a place where tokens go to disappear. The Fluton Privacy Pool. Once you shield your assets, the chain only knows they went in and came out — nothing about what happened between."',
    steps: [
      {
        type:'info', title:'The Fluton Privacy Pool',
        content:`The Fluton Privacy Pool is a set of smart contracts on Arbitrum One. When you <strong>shield</strong> (deposit) tokens:<br/><br/>
        • Your tokens enter an <strong>encrypted pool</strong><br/>
        • They become a <strong>private note</strong> — a hidden UTXO<br/>
        • The pool holds reserves as <strong>FHERC20 encrypted balances</strong><br/>
        • Your note joins thousands of others in one <strong>anonymity set</strong><br/><br/>
        What's public: the deposit amount, token, and your wallet. What's private: everything after.`,
      },
      {
        type:'simulation', title:'Shield Simulation',
        desc:'Drag your USDC into the Privacy Pool',
        from:'100 USDC (Public Wallet)', to:'Private Note in Pool',
        publicInfo:['100 USDC deposited','Your wallet address','Token: USDC','Format: TOKEN'],
        privateInfo:['Your note amount (inside pool)','Who else is in the pool','Your future transfers','Your total shielded balance'],
      },
      {
        type:'puzzle', title:'TOKEN vs eTOKEN',
        question:'What is the difference between TOKEN and eTOKEN deposits?',
        options:[
          'TOKEN and eTOKEN are identical',
          'TOKEN is a one-step deposit; eTOKEN is a multi-step deposit where tokens move first, then notes are created after FHE verification',
          'eTOKEN deposits are free; TOKEN deposits cost fees',
          'TOKEN is for ETH only; eTOKEN is for stablecoins',
        ],
        correct:1,
        exp:'"TOKEN deposits are simple one-step operations. eTOKEN deposits are multi-step because FHERC20 transfers can silently fail — the pool must verify the actual received amount via CoFHE before creating notes."',
      },
      {
        type:'info', title:'Notes and the Merkle Tree',
        content:`Inside Fluton, your value is held as a <strong>note</strong> — a tuple of (amount, keypair, blinding, asset).<br/><br/>
        A <strong>commitment</strong> (Poseidon hash of the note) is added to a public Merkle tree.<br/>
        Only you can open the commitment — only you know the note's contents.<br/><br/>
        Every listed token shares <strong>one tree and one anonymity set</strong>. A USDC note looks identical to a WETH note until spent. This maximizes privacy for everyone.`,
      },
    ],
  },
  3: {
    catMsg: '"Need to pay someone privately? No amount on-chain, no recipient visible, no token shown. Just a ZK proof that says: I own value, and I\'m sending it. That\'s all the chain needs to know."',
    steps: [
      {
        type:'info', title:'Private Transfers',
        content:`A private transfer moves value between shielded addresses inside the pool.<br/><br/>
        What the chain sees: <strong>new commitments and ciphertexts added to the tree</strong>. That's it.<br/><br/>
        What stays hidden:<br/>
        • <strong>The amount</strong> — not revealed<br/>
        • <strong>The recipient</strong> — not visible<br/>
        • <strong>The token</strong> — not named<br/>
        • <strong>The sender</strong> — hidden when using a relayer<br/><br/>
        The recipient decrypts their note using their private key. No gas required to receive.`,
      },
      {
        type:'simulation', title:'Private Transfer Flow',
        desc:'Send a private payment',
        from:'Your Shielded Note (100 USDC)', to:'Recipient Shielded Address',
        publicInfo:['A ZK proof was submitted','New commitments added to tree','Relayer submitted the tx'],
        privateInfo:['Amount transferred','Recipient identity','Token type','Your remaining balance'],
      },
      {
        type:'puzzle', title:'Shielded Address',
        question:'What is a shielded address (pp-addr:...) in Fluton?',
        options:[
          'A regular Ethereum address',
          'An address containing a spend public key and an x25519 encryption key — allows receiving private payments without being on-chain',
          'A smart contract address',
          'A multi-sig wallet',
        ],
        correct:1,
        exp:'"A shielded address contains two public keys: your Poseidon spend public key (creates notes for you) and your x25519 encryption key (encrypts note data only you can read). Share it to receive private payments."',
      },
      {
        type:'puzzle', title:'Relayer Role',
        question:'When using a relayer for a private transfer, what does the on-chain transaction show?',
        options:[
          'Your wallet address and the recipient',
          'The relayer\'s address as sender, new commitments, ciphertexts — but no amount, recipient, token, or original sender',
          'Nothing at all',
          'Only the token amount',
        ],
        correct:1,
        exp:'"With a relayer, your wallet never appears on-chain. The relayer submits the proof and is compensated with a private fee note (output slot 2). The chain only sees the relayer\'s address."',
      },
    ],
  },
  4: {
    catMsg: '"Mathematics. This is where privacy becomes real. FHE lets a contract compute on encrypted values without ever decrypting them. ZK proofs let you prove ownership without revealing anything. Pure cryptographic magic."',
    steps: [
      {
        type:'info', title:'Fully Homomorphic Encryption (FHE)',
        content:`FHE allows computation on encrypted data without decryption.<br/><br/>
        Example: The Fluton Pool needs to verify its reserves are sufficient. With standard ERC-20, it reads plaintext balances. With <strong>FHERC20</strong>, it adds encrypted ciphertexts together — the result is still encrypted, but mathematically correct.<br/><br/>
        <strong>Key insight:</strong> An FHERC20 transfer that exceeds your balance doesn't revert — it silently moves 0. The pool must receive a <strong>signed decryption from Fhenix CoFHE</strong> before crediting any value.<br/><br/>
        This is why eTOKEN deposits are multi-step: requestDeposit → verifyDeposit → finalizeDeposit.`,
      },
      {
        type:'puzzle', title:'FHE Challenge',
        question:'Why can\'t Fluton simply check if an FHERC20 transfer succeeded by reading the return value?',
        options:[
          'FHERC20 transfers always succeed',
          'The return value is an encrypted handle — it cannot be read as plaintext without CoFHE decryption',
          'Fluton doesn\'t use return values',
          'FHE transfers are synchronous',
        ],
        correct:1,
        exp:'"FHERC20 operations return encrypted handles. The pool cannot determine success or failure without an authenticated decryption from the Fhenix CoFHE coprocessor network. This is the fundamental constraint the multi-step deposit flow is built around."',
      },
      {
        type:'info', title:'Zero-Knowledge Proofs',
        content:`A ZK proof lets you convince someone a statement is true without revealing WHY it's true.<br/><br/>
        In Fluton, Groth16 proofs prove:<br/>
        • <strong>"I own these notes"</strong> — without revealing which deposits created them<br/>
        • <strong>"Amounts balance"</strong> — without revealing the actual amounts<br/>
        • <strong>"Notes are unspent"</strong> — without revealing which tree leaves they are<br/><br/>
        The proof is generated in <strong>your browser</strong> using snarkjs and Circom circuits. Your secret key never leaves your device.`,
      },
      {
        type:'puzzle', title:'ZK Proof Purpose',
        question:'What does the join-split ZK proof verify WITHOUT revealing?',
        options:[
          'The user\'s identity only',
          'That input notes exist and are unspent, amounts balance (sumInputs + publicAmount = sumOutputs), and outputs are valid — all without revealing individual amounts or which deposits funded the tx',
          'Only that the user has enough balance',
          'The token type only',
        ],
        correct:1,
        exp:'"The join-split proof is a comprehensive validity proof. It proves value conservation, Merkle membership, nullifier uniqueness, and output validity — all in one proof that reveals nothing beyond the net public amount crossing the pool boundary."',
      },
    ],
  },
  5: {
    catMsg: '"The chain is a battlefield. MEV bots hunt every pending transaction. But Fluton has defenses: encrypted inputs, private relayers, deposit screening. Let\'s activate them."',
    steps: [
      {
        type:'info', title:'MEV Attack Types',
        content:`<strong>Front-running:</strong> Bot sees your pending swap and buys first, then sells at your expense.<br/><br/>
        <strong>Sandwich attack:</strong> Bot buys before you (raises price) and sells after you (captures profit from your price impact).<br/><br/>
        <strong>Back-running:</strong> Bot exploits the state change your transaction creates.<br/><br/>
        <strong>How Fluton defeats MEV:</strong> With encrypted intents, the transaction details (amounts, tokens, strategy) never appear in the mempool. Solvers compute on ciphertexts. Bots have nothing to front-run.`,
      },
      {
        type:'puzzle', title:'MEV Defense',
        question:'How does Fluton\'s design prevent sandwich attacks?',
        options:[
          'By using a private mempool with no public visibility',
          'Encrypted intents hide the amount and token — bots cannot see what to sandwich',
          'By requiring KYC',
          'By limiting transaction size',
        ],
        correct:1,
        exp:'"With encrypted intents, the pending transaction contains only ciphertexts. MEV bots see a transaction but cannot determine its value or token. Without knowing what to front-run, sandwich attacks become impossible."',
      },
      {
        type:'info', title:'Deposit Screening',
        content:`Every deposit into Fluton requires a <strong>deposit screening</strong> — a signed statement that the depositing wallet is not sanctioned.<br/><br/>
        Process:<br/>
        1. The app calls Fluton's API with your wallet address<br/>
        2. The API checks with <strong>CipherOwl</strong> (compliance provider)<br/>
        3. If cleared: a signed screening (nonce + expiry + signature) is returned<br/>
        4. The smart contract verifies the screening signer matches the pool's trusted signer<br/><br/>
        <strong>Key properties:</strong> Fail-closed (API down = deposits stop), one-time use nonces, entry-only screening.`,
      },
      {
        type:'puzzle', title:'View Key Usage',
        question:'What can an auditor do with a Fluton view key?',
        options:[
          'Spend your funds',
          'See your balance, history, and which notes are spent — but cannot create proofs or move funds',
          'Change your screening status',
          'Access your wallet seed phrase',
        ],
        correct:1,
        exp:'"The view key contains the nullifier key (determines spent notes) and the x25519 decryption key (decrypts note ciphertexts). An auditor can reconstruct your complete history without any ability to spend. This enables regulatory compliance without sacrificing privacy."',
      },
    ],
  },
  6: {
    catMsg: '"The pool is just the beginning. Encrypted intents will let you swap, bridge, and lend across chains without revealing your strategy to anyone. This is the future of confidential DeFi."',
    steps: [
      {
        type:'info', title:'Encrypted Intents (Planned)',
        content:`<span style="display:inline-block;background:rgba(153,69,255,.2);border:1px solid #9945ff;border-radius:4px;padding:2px 8px;font-size:9px;font-family:Orbitron,sans-serif;color:#9945ff;margin-bottom:12px">🔮 PLANNED FEATURE</span><br/><br/>
        Encrypted intents allow cross-chain DeFi with privacy:<br/><br/>
        • User creates an intent locally: "swap 100 USDC for ETH on Arbitrum"<br/>
        • The intent is <strong>encrypted before broadcast</strong><br/>
        • Solvers receive ciphertexts — they compete to fill orders without seeing the details<br/>
        • No front-running possible (solvers can't read the amount/token)<br/>
        • The winning solver executes the trade and proves correctness`,
      },
      {
        type:'info', title:'Cross-Chain Privacy (Planned)',
        content:`<span style="display:inline-block;background:rgba(153,69,255,.2);border:1px solid #9945ff;border-radius:4px;padding:2px 8px;font-size:9px;font-family:Orbitron,sans-serif;color:#9945ff;margin-bottom:12px">🔮 PLANNED FEATURE</span><br/><br/>
        The vision: privacy across every chain without bridges exposing your strategy.<br/><br/>
        • <strong>Private swaps:</strong> Trade tokens privately across protocols<br/>
        • <strong>Private lending:</strong> Borrow without revealing collateral publicly<br/>
        • <strong>Private bridging:</strong> Move assets cross-chain without linking source and destination<br/><br/>
        <strong>What's live today:</strong> Fluton Pool on Arbitrum One with USDC and WETH, private deposits, private transfers, and private withdrawals.`,
      },
      {
        type:'puzzle', title:'Current vs Planned',
        question:'Which of these is LIVE on Fluton today?',
        options:[
          'Encrypted intents for cross-chain swaps',
          'Private deposits, private transfers, and private withdrawals in the Fluton Pool on Arbitrum One',
          'Private lending on all chains',
          'The Fluton Token (FLT) launch',
        ],
        correct:1,
        exp:'"The Fluton Pool on Arbitrum One is live in mainnet beta with private deposits (TOKEN and eTOKEN formats), private transfers, and private withdrawals — supporting USDC and WETH. Cross-chain encrypted intents are planned and not yet deployed."',
      },
      {
        type:'puzzle', title:'SDK Status',
        question:'What is the status of the Fluton SDK (@fluton/sdk)?',
        options:[
          'Fully published on npm with all features',
          'The pool client exists and is documented; the intent client is planned and not yet released',
          'Only available for enterprise customers',
          'Deprecated',
        ],
        correct:1,
        exp:'"The @fluton/sdk pool client covers notes, keys, scanning, proving, deposits, withdrawals, and private transfers. The intent client for cross-chain operations is documented but not yet published."',
      },
    ],
  },
}


// Answer shuffling for story puzzles
const SM_PATTERN = [1,3,1,4,2,1,2,3,4,1,3,2,1,2,3,4,1];
let smPatternIdx = 0;
function shufflePuzzleSM(puzzle) {
  const pos = SM_PATTERN[smPatternIdx % SM_PATTERN.length] - 1;
  smPatternIdx++;
  const correctText = puzzle.options[puzzle.correct];
  const others = puzzle.options.filter((_, i) => i !== puzzle.correct);
  for (let i = others.length - 1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [others[i],others[j]]=[others[j],others[i]]; }
  const newOpts = [...others]; newOpts.splice(pos, 0, correctText);
  return { ...puzzle, options: newOpts, correct: pos };
}
export default function StoryMode({ save, setSave, goTo, showToast }) {
  const [view, setView]       = useState('map')
  const [chapter, setChapter] = useState(null)
  const [step, setStep]       = useState(0)
  const [answered, setAnswered] = useState(null)
  const [selected, setSelected] = useState(null)

  function openChapter(ch) {
    if (ch.id > 1 && !save.chapters[ch.id-1]) {
      showToast('⚠️ Complete the previous chapter first!'); return
    }
    smPatternIdx = 0;
    const content = CHAPTER_CONTENT[ch.id];
    content.steps = content.steps.map(s => s.type === 'puzzle' ? shufflePuzzleSM({...s}) : s);
    setChapter(ch); setStep(0); setAnswered(null); setSelected(null); setView('chapter')
  }

  function nextStep() {
    const steps = CHAPTER_CONTENT[chapter.id].steps
    if (step < steps.length - 1) {
      setStep(step+1); setAnswered(null); setSelected(null)
    } else {
      // Complete chapter
      let s = { ...save }
      s = addXP(s, chapter.xpReward)
      s = completeChapter(s, chapter.id)
      setSave(s)
      showToast(`✅ Chapter ${chapter.id} complete! +${chapter.xpReward} XP`)
      setView('complete')
    }
  }

  function answer(idx) {
    if (answered !== null) return
    setSelected(idx)
    const steps = CHAPTER_CONTENT[chapter.id].steps
    const q = steps[step]
    setAnswered(idx === q.correct)
    if (idx === q.correct) {
      let s = addXP({ ...save }, 25)
      setSave(s)
    }
  }

  if (view === 'complete') {
    return (
      <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:24, position:'relative', zIndex:1 }}>
        <div style={{ maxWidth:500, textAlign:'center' }}>
          <div style={{ fontSize:64, marginBottom:16 }}>🏆</div>
          <h2 style={{ fontFamily:'Orbitron,sans-serif', fontSize:28, color:'#00D99A', marginBottom:8 }}>Chapter Complete!</h2>
          <div style={{ fontSize:18, color:'#F5F7F6', marginBottom:4 }}>{chapter.title}</div>
          <div style={{ fontSize:13, color:'#87918C', marginBottom:24 }}>+{chapter.xpReward} XP earned</div>
          <div style={{ display:'flex', gap:12, justifyContent:'center' }}>
            <button className="btn btn-primary" onClick={() => { setView('map'); setChapter(null) }}>Back to Map</button>
            {chapter.id < 6 && <button className="btn btn-secondary" onClick={() => openChapter(CHAPTERS[chapter.id])}>Next Chapter</button>}
          </div>
        </div>
      </div>
    )
  }

  if (view === 'chapter' && chapter) {
    const content = CHAPTER_CONTENT[chapter.id]
    const steps   = content.steps
    const cur     = steps[step]
    const pct     = ((step) / steps.length) * 100

    return (
      <div style={{ minHeight:'100vh', position:'relative', zIndex:1 }}>
        {/* Header */}
        <div style={{ padding:'12px 24px', display:'flex', alignItems:'center', gap:16,
          borderBottom:'1px solid #1a3028', background:'rgba(8,11,10,.8)', backdropFilter:'blur(10px)' }}>
          <button className="btn btn-secondary" style={{ padding:'6px 14px', fontSize:11 }}
            onClick={() => setView('map')}>← Map</button>
          <div style={{ flex:1 }}>
            <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:11, color:chapter.color }}>
              CHAPTER {chapter.id}: {chapter.title.toUpperCase()}
            </div>
            <div style={{ marginTop:4 }}>
              <div style={{ height:4, background:'rgba(255,255,255,.1)', borderRadius:2, overflow:'hidden' }}>
                <div style={{ height:'100%', background:chapter.color, width:pct+'%', transition:'width .4s' }}/>
              </div>
            </div>
          </div>
          <div style={{ fontSize:11, color:'#87918C' }}>Step {step+1}/{steps.length}</div>
        </div>

        <div style={{ maxWidth:720, margin:'0 auto', padding:24 }}>
          {/* Cat guide */}
          <div style={{ marginBottom:24 }}>
            <CatGuide message={step===0 ? content.catMsg : null} expression={step===0?'happy':'idle'} />
          </div>

          {/* Step content */}
          {cur.type === 'info' && (
            <div className="glass" style={{ padding:24, marginBottom:20 }}>
              <div className="sec-title">{cur.title}</div>
              <div style={{ fontSize:14, color:'#c8e0ff', lineHeight:1.8 }}
                   dangerouslySetInnerHTML={{ __html: cur.content }}/>
              <button className="btn btn-primary" style={{ marginTop:20 }} onClick={nextStep}>
                Continue →
              </button>
            </div>
          )}

          {cur.type === 'puzzle' && (
            <div className="glass" style={{ padding:24, marginBottom:20 }}>
              <div className="sec-title">🧩 {cur.title}</div>
              <div style={{ fontSize:15, color:'#F5F7F6', marginBottom:20, lineHeight:1.6 }}>{cur.question}</div>
              <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                {cur.options.map((opt, i) => {
                  let bg='rgba(16,23,20,.8)', border='#1a3028', color='#c8e0ff'
                  if (answered !== null) {
                    if (i === cur.correct) { bg='rgba(0,217,154,.15)'; border='#00D99A'; color='#00D99A' }
                    else if (i === selected && i !== cur.correct) { bg='rgba(255,68,85,.15)'; border='#ff4455'; color='#ff4455' }
                  }
                  return (
                    <button key={i} onClick={() => answer(i)}
                      style={{ background:bg, border:`1px solid ${border}`, borderRadius:8, padding:'12px 16px',
                        color, cursor:answered!==null?'default':'pointer', textAlign:'left', fontSize:13,
                        transition:'all .2s' }}>
                      <span style={{ fontFamily:'Orbitron,sans-serif', fontSize:10, marginRight:10, opacity:.6 }}>
                        {['A','B','C','D'][i]}.
                      </span>
                      {opt}
                    </button>
                  )
                })}
              </div>
              {answered !== null && (
                <div style={{ marginTop:16, padding:'12px 16px', borderRadius:8,
                  background: answered ? 'rgba(0,217,154,.1)' : 'rgba(255,68,85,.1)',
                  border:`1px solid ${answered?'#00D99A':'#ff4455'}` }}>
                  <div style={{ fontSize:12, color: answered?'#00D99A':'#ff4455', marginBottom:4 }}>
                    {answered ? '✅ Correct! +25 XP' : '❌ Not quite.'}
                  </div>
                  <div style={{ fontSize:12, color:'#87918C', lineHeight:1.5 }}
                       dangerouslySetInnerHTML={{ __html: cur.exp }}/>
                  <button className="btn btn-primary" style={{ marginTop:12 }} onClick={nextStep}>
                    {step < steps.length-1 ? 'Next →' : 'Complete Chapter 🏆'}
                  </button>
                </div>
              )}
            </div>
          )}

          {cur.type === 'simulation' && (
            <div className="glass" style={{ padding:24, marginBottom:20 }}>
              <div className="sec-title">⚡ {cur.title}</div>
              <p style={{ color:'#87918C', marginBottom:20, fontSize:13 }}>{cur.desc}</p>
              <div style={{ display:'grid', gridTemplateColumns:'1fr auto 1fr', gap:16, alignItems:'center', marginBottom:20 }}>
                <div style={{ background:'rgba(255,68,85,.1)', border:'1px solid rgba(255,68,85,.3)', borderRadius:10, padding:16, textAlign:'center' }}>
                  <div style={{ fontSize:11, color:'#ff4455', marginBottom:8, fontFamily:'Orbitron,sans-serif' }}>PUBLIC</div>
                  <div style={{ fontSize:14, color:'#F5F7F6' }}>{cur.from}</div>
                </div>
                <div style={{ fontSize:24, color:'#00D99A' }}>→</div>
                <div style={{ background:'rgba(0,217,154,.1)', border:'1px solid rgba(0,217,154,.3)', borderRadius:10, padding:16, textAlign:'center' }}>
                  <div style={{ fontSize:11, color:'#00D99A', marginBottom:8, fontFamily:'Orbitron,sans-serif' }}>PRIVATE</div>
                  <div style={{ fontSize:14, color:'#F5F7F6' }}>{cur.to}</div>
                </div>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:20 }}>
                <div>
                  <div style={{ fontSize:11, color:'#ff4455', marginBottom:8, fontFamily:'Orbitron,sans-serif' }}>👁️ What's Public</div>
                  {cur.publicInfo.map((i,idx) => <div key={idx} style={{ fontSize:12, color:'#87918C', padding:'4px 0', borderBottom:'1px solid rgba(255,255,255,.04)' }}>• {i}</div>)}
                </div>
                <div>
                  <div style={{ fontSize:11, color:'#00D99A', marginBottom:8, fontFamily:'Orbitron,sans-serif' }}>🔒 What's Private</div>
                  {cur.privateInfo.map((i,idx) => <div key={idx} style={{ fontSize:12, color:'#87918C', padding:'4px 0', borderBottom:'1px solid rgba(255,255,255,.04)' }}>• {i}</div>)}
                </div>
              </div>
              <button className="btn btn-primary" onClick={nextStep}>Continue →</button>
            </div>
          )}
        </div>
      </div>
    )
  }

  // Map view
  return (
    <div style={{ minHeight:'100vh', position:'relative', zIndex:1 }}>
      <div style={{ padding:'12px 24px', display:'flex', alignItems:'center', gap:16,
        borderBottom:'1px solid #1a3028', background:'rgba(8,11,10,.8)' }}>
        <button className="btn btn-secondary" style={{ padding:'6px 14px', fontSize:11 }}
          onClick={() => goTo('menu')}>← Menu</button>
        <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:14, color:'#00D99A' }}>STORY MODE</div>
      </div>
      <div style={{ maxWidth:800, margin:'0 auto', padding:24 }}>
        <CatGuide message='"Six chapters. Six missions. Each one teaches you a piece of the Fluton privacy ecosystem. Start with Chapter 1 and unlock the rest."' expression="happy" />
        <div style={{ marginTop:24, display:'flex', flexDirection:'column', gap:14 }}>
          {CHAPTERS.map(ch => {
            const done   = save.chapters[ch.id]
            const locked = ch.id > 1 && !save.chapters[ch.id-1]
            return (
              <div key={ch.id} className="glass" style={{
                padding:'20px 24px', cursor:locked?'not-allowed':'pointer',
                opacity:locked?.5:1, transition:'all .25s',
                borderColor: done ? `${ch.color}44` : '#1a3028',
                boxShadow: done ? `0 0 16px ${ch.color}22` : 'none',
              }} onClick={() => openChapter(ch)}>
                <div style={{ display:'flex', alignItems:'center', gap:16 }}>
                  <span style={{ fontSize:32 }}>{ch.icon}</span>
                  <div style={{ flex:1 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:4 }}>
                      <span style={{ fontFamily:'Orbitron,sans-serif', fontSize:11, color:'#87918C' }}>Chapter {ch.id}</span>
                      {done && <span className="badge badge-live">✅ COMPLETE</span>}
                      {locked && <span className="badge badge-planned">🔒 LOCKED</span>}
                    </div>
                    <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:16, color:ch.color, marginBottom:4 }}>{ch.title}</div>
                    <div style={{ fontSize:12, color:'#87918C' }}>{ch.subtitle}</div>
                  </div>
                  <div style={{ textAlign:'right' }}>
                    <div style={{ fontFamily:'Orbitron,sans-serif', fontSize:14, color:ch.color }}>+{ch.xpReward}</div>
                    <div style={{ fontSize:10, color:'#87918C' }}>XP</div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
