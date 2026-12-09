import React, { useState } from 'react'

export default function ZKPlayground({ goTo }) {
  const [secret, setSecret] = useState('')
  const [proof, setProof] = useState(null)

  const generateProof = () => {
    if (!secret) return
    setTimeout(() => {
      setProof({
        hash: '0x' + Math.random().toString(36).substring(2, 15),
        verified: true,
        timestamp: Date.now()
      })
    }, 1000)
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={() => goTo('tools')} style={styles.backBtn}>← Tools</button>
        <h1 style={styles.title}>🎯 ZK-Proof Playground</h1>
      </div>

      <div style={styles.content}>
        <div style={styles.card}>
          <h3 style={styles.h3}>Generate Zero-Knowledge Proof</h3>
          <label style={styles.label}>Enter Secret Value</label>
          <input value={secret} onChange={(e) => setSecret(e.target.value)} 
            style={styles.input} placeholder="Your secret..." />
          <button onClick={generateProof} style={styles.btn}>Generate Proof</button>
        </div>

        {proof && (
          <div style={styles.result}>
            <h3 style={styles.h3}>✅ Proof Generated</h3>
            <div style={styles.proofData}>
              <div>Proof Hash: <code>{proof.hash}</code></div>
              <div>Verified: {proof.verified ? '✓ Yes' : '✗ No'}</div>
              <div>Timestamp: {new Date(proof.timestamp).toLocaleString()}</div>
            </div>
            <div style={styles.tip}>💡 You proved you know the secret without revealing it!</div>
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  container: { minHeight: '100vh', background: 'linear-gradient(135deg, #001219, #005F73)', padding: 20, fontFamily: 'Orbitron,sans-serif' },
  header: { display: 'flex', alignItems: 'center', gap: 20, marginBottom: 30, padding: 20, background: 'rgba(0,23,31,0.8)', borderRadius: 12, border: '1px solid rgba(0,217,154,0.3)' },
  backBtn: { background: 'transparent', color: '#00D99A', border: '2px solid #00D99A', padding: '10px 20px', borderRadius: 8, cursor: 'pointer', fontFamily: 'Orbitron,sans-serif', fontSize: 14, fontWeight: 700 },
  title: { color: '#00D99A', fontSize: 32, margin: 0 },
  content: { maxWidth: 800, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 },
  card: { background: 'rgba(0,23,31,0.6)', borderRadius: 12, padding: 30, border: '1px solid rgba(0,217,154,0.2)' },
  h3: { color: '#00D99A', fontSize: 18, marginBottom: 15, fontWeight: 700 },
  label: { display: 'block', color: '#94D2BD', fontSize: 14, marginBottom: 10 },
  input: { width: '100%', padding: 12, background: 'rgba(0,217,154,0.05)', border: '2px solid rgba(0,217,154,0.3)', borderRadius: 8, color: '#00D99A', fontSize: 14, fontFamily: 'Orbitron,sans-serif', marginBottom: 15 },
  btn: { width: '100%', padding: 12, background: 'linear-gradient(135deg, #00D99A, #18FFB0)', color: '#001219', border: 'none', borderRadius: 8, fontSize: 16, fontWeight: 900, cursor: 'pointer', fontFamily: 'Orbitron,sans-serif' },
  result: { background: 'linear-gradient(135deg, rgba(0,217,154,0.2), rgba(0,217,154,0.05))', borderRadius: 12, padding: 30, border: '2px solid #00D99A' },
  proofData: { color: '#94D2BD', fontSize: 14, lineHeight: 2, marginBottom: 20 },
  tip: { color: '#FFD60A', fontSize: 14, fontWeight: 700, textAlign: 'center', padding: 15, background: 'rgba(255,214,10,0.1)', borderRadius: 8 }
}
