import React, { useState } from 'react'

export default function AddressGenerator({ goTo }) {
  const [generated, setGenerated] = useState(null)

  const generateAddress = () => {
    const address = '0x' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
    const privateKey = '0x' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
    
    setGenerated({ address, privateKey, entropy: Math.floor(Math.random() * 100) })
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={() => goTo('tools')} style={styles.backBtn}>← Tools</button>
        <h1 style={styles.title}>🎲 Address Generator</h1>
      </div>

      <div style={styles.content}>
        <div style={styles.card}>
          <h3 style={styles.h3}>Generate New Address</h3>
          <button onClick={generateAddress} style={styles.btn}>Generate</button>
        </div>

        {generated && (
          <div style={styles.result}>
            <div style={styles.item}>
              <div style={styles.itemLabel}>Address</div>
              <code style={styles.code}>{generated.address}</code>
            </div>
            <div style={styles.item}>
              <div style={styles.itemLabel}>Private Key (Demo)</div>
              <code style={styles.code}>{generated.privateKey}</code>
            </div>
            <div style={styles.item}>
              <div style={styles.itemLabel}>Entropy Score</div>
              <div style={styles.entropy}>{generated.entropy}%</div>
            </div>
            <div style={styles.warning}>⚠️ Never share your private key!</div>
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
  btn: { width: '100%', padding: 15, background: 'linear-gradient(135deg, #00D99A, #18FFB0)', color: '#001219', border: 'none', borderRadius: 8, fontSize: 18, fontWeight: 900, cursor: 'pointer', fontFamily: 'Orbitron,sans-serif' },
  result: { background: 'rgba(0,23,31,0.6)', borderRadius: 12, padding: 30, border: '1px solid rgba(0,217,154,0.2)', display: 'flex', flexDirection: 'column', gap: 20 },
  item: {},
  itemLabel: { color: '#94D2BD', fontSize: 12, marginBottom: 8 },
  code: { display: 'block', color: '#00D99A', fontSize: 14, fontFamily: 'monospace', padding: 12, background: 'rgba(0,217,154,0.05)', borderRadius: 8, wordBreak: 'break-all' },
  entropy: { color: '#FFD60A', fontSize: 32, fontWeight: 900 },
  warning: { color: '#FF006E', fontSize: 14, fontWeight: 700, textAlign: 'center', padding: 15, background: 'rgba(255,0,110,0.1)', borderRadius: 8 }
}
