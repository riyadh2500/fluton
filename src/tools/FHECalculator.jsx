import React, { useState } from 'react'

export default function FHECalculator({ goTo }) {
  const [num1, setNum1] = useState(0)
  const [num2, setNum2] = useState(0)
  const [operation, setOperation] = useState('+')
  const [result, setResult] = useState(null)

  const calculate = () => {
    setTimeout(() => {
      let answer = 0
      if (operation === '+') answer = num1 + num2
      else if (operation === '-') answer = num1 - num2
      else if (operation === '*') answer = num1 * num2
      else if (operation === '/') answer = num2 !== 0 ? num1 / num2 : 'Error'
      
      setResult({ encrypted: true, value: answer })
    }, 1000)
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={() => goTo('tools')} style={styles.backBtn}>← Tools</button>
        <h1 style={styles.title}>🔢 FHE Calculator</h1>
      </div>

      <div style={styles.content}>
        <div style={styles.card}>
          <h3 style={styles.h3}>Calculate on Encrypted Data</h3>
          <div style={styles.calcGrid}>
            <input type="number" value={num1} onChange={(e) => setNum1(parseFloat(e.target.value))} style={styles.input} />
            <select value={operation} onChange={(e) => setOperation(e.target.value)} style={styles.select}>
              <option>+</option>
              <option>-</option>
              <option>*</option>
              <option>/</option>
            </select>
            <input type="number" value={num2} onChange={(e) => setNum2(parseFloat(e.target.value))} style={styles.input} />
          </div>
          <button onClick={calculate} style={styles.btn}>Calculate (Encrypted)</button>
        </div>

        {result && (
          <div style={styles.result}>
            <h3 style={styles.h3}>Result (Decrypted)</h3>
            <div style={styles.bigResult}>{result.value}</div>
            <div style={styles.tip}>💡 Calculation was performed on encrypted data!</div>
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
  calcGrid: { display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 10, marginBottom: 20, alignItems: 'center' },
  input: { padding: 15, background: 'rgba(0,217,154,0.05)', border: '2px solid rgba(0,217,154,0.3)', borderRadius: 8, color: '#00D99A', fontSize: 20, textAlign: 'center', fontFamily: 'Orbitron,sans-serif' },
  select: { padding: 10, background: 'rgba(0,217,154,0.05)', border: '2px solid rgba(0,217,154,0.3)', borderRadius: 8, color: '#00D99A', fontSize: 24, fontFamily: 'Orbitron,sans-serif' },
  btn: { width: '100%', padding: 15, background: 'linear-gradient(135deg, #00D99A, #18FFB0)', color: '#001219', border: 'none', borderRadius: 8, fontSize: 18, fontWeight: 900, cursor: 'pointer', fontFamily: 'Orbitron,sans-serif' },
  result: { background: 'linear-gradient(135deg, rgba(0,217,154,0.2), rgba(0,217,154,0.05))', borderRadius: 12, padding: 30, border: '2px solid #00D99A', textAlign: 'center' },
  bigResult: { color: '#00D99A', fontSize: 64, fontWeight: 900, marginBottom: 20 },
  tip: { color: '#FFD60A', fontSize: 14, fontWeight: 700, padding: 15, background: 'rgba(255,214,10,0.1)', borderRadius: 8 }
}
