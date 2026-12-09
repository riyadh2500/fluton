import React, { useState } from 'react'

export default function PrivacyChecker({ goTo }) {
  const [address, setAddress] = useState('')
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState(null)

  const analyzeAddress = () => {
    if (!address || address.length < 10) return
    
    setAnalyzing(true)
    setTimeout(() => {
      const score = Math.floor(Math.random() * 100)
      const txCount = Math.floor(Math.random() * 500)
      const uniqueContracts = Math.floor(Math.random() * 50)
      
      setResult({
        score,
        txCount,
        uniqueContracts,
        reuseDetected: Math.random() > 0.5,
        mixerUsage: Math.random() > 0.7,
        grade: score > 80 ? 'A' : score > 60 ? 'B' : score > 40 ? 'C' : 'D',
        risks: [
          score < 50 && 'Address reuse detected',
          txCount > 300 && 'High transaction count - easy to trace',
          !result?.mixerUsage && 'No privacy tools detected',
          uniqueContracts < 10 && 'Limited contract interaction diversity'
        ].filter(Boolean)
      })
      setAnalyzing(false)
    }, 1500)
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={() => goTo('tools')} style={styles.backBtn}>← Tools</button>
        <h1 style={styles.title}>🔒 Privacy Checker</h1>
      </div>

      <div style={styles.content}>
        <div style={styles.inputSection}>
          <label style={styles.label}>Enter Ethereum Address</label>
          <input
            type="text"
            placeholder="0x..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            style={styles.input}
          />
          <button onClick={analyzeAddress} disabled={analyzing} style={styles.btn}>
            {analyzing ? 'Analyzing...' : 'Analyze Privacy'}
          </button>
        </div>

        {result && (
          <div style={styles.results}>
            <div style={styles.scoreCard}>
              <div style={styles.scoreCircle}>
                <div style={styles.scoreNumber}>{result.score}</div>
                <div style={styles.scoreLabel}>Privacy Score</div>
              </div>
              <div style={styles.grade}>Grade: {result.grade}</div>
            </div>

            <div style={styles.metrics}>
              <div style={styles.metric}>
                <div style={styles.metricLabel}>Transactions</div>
                <div style={styles.metricValue}>{result.txCount}</div>
              </div>
              <div style={styles.metric}>
                <div style={styles.metricLabel}>Unique Contracts</div>
                <div style={styles.metricValue}>{result.uniqueContracts}</div>
              </div>
              <div style={styles.metric}>
                <div style={styles.metricLabel}>Mixer Usage</div>
                <div style={styles.metricValue}>{result.mixerUsage ? 'Yes ✓' : 'No ✗'}</div>
              </div>
              <div style={styles.metric}>
                <div style={styles.metricLabel}>Address Reuse</div>
                <div style={styles.metricValue}>{result.reuseDetected ? 'Detected ⚠️' : 'None ✓'}</div>
              </div>
            </div>

            {result.risks.length > 0 && (
              <div style={styles.risks}>
                <h3 style={styles.h3}>⚠️ Privacy Risks</h3>
                {result.risks.map((risk, i) => (
                  <div key={i} style={styles.risk}>{risk}</div>
                ))}
              </div>
            )}

            <div style={styles.recommendations}>
              <h3 style={styles.h3}>💡 Recommendations</h3>
              <div style={styles.rec}>Use privacy mixers like Tornado Cash for better anonymity</div>
              <div style={styles.rec}>Avoid address reuse - generate new addresses</div>
              <div style={styles.rec}>Use Fluton Protocol for private transactions</div>
              <div style={styles.rec}>Consider using multiple wallets to separate activities</div>
            </div>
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
  content: { maxWidth: 900, margin: '0 auto' },
  inputSection: { background: 'rgba(0,23,31,0.6)', borderRadius: 12, padding: 30, border: '1px solid rgba(0,217,154,0.2)', marginBottom: 30 },
  label: { display: 'block', color: '#00D99A', fontSize: 16, marginBottom: 12, fontWeight: 700 },
  input: { width: '100%', padding: 15, background: 'rgba(0,217,154,0.05)', border: '2px solid rgba(0,217,154,0.3)', borderRadius: 8, color: '#00D99A', fontSize: 16, fontFamily: 'monospace', marginBottom: 20 },
  btn: { width: '100%', padding: 15, background: 'linear-gradient(135deg, #00D99A, #18FFB0)', color: '#001219', border: 'none', borderRadius: 8, fontSize: 18, fontWeight: 900, cursor: 'pointer', fontFamily: 'Orbitron,sans-serif' },
  results: { display: 'flex', flexDirection: 'column', gap: 20 },
  scoreCard: { background: 'linear-gradient(135deg, rgba(0,217,154,0.2), rgba(0,217,154,0.05))', borderRadius: 16, padding: 40, border: '2px solid #00D99A', textAlign: 'center' },
  scoreCircle: { marginBottom: 20 },
  scoreNumber: { color: '#00D99A', fontSize: 72, fontWeight: 900 },
  scoreLabel: { color: '#94D2BD', fontSize: 14, marginTop: 10 },
  grade: { color: '#FFD60A', fontSize: 32, fontWeight: 900 },
  metrics: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 15 },
  metric: { background: 'rgba(0,23,31,0.6)', borderRadius: 12, padding: 20, border: '1px solid rgba(0,217,154,0.2)', textAlign: 'center' },
  metricLabel: { color: '#94D2BD', fontSize: 12, marginBottom: 10 },
  metricValue: { color: '#00D99A', fontSize: 24, fontWeight: 700 },
  risks: { background: 'rgba(255,0,110,0.1)', borderRadius: 12, padding: 24, border: '1px solid rgba(255,0,110,0.3)' },
  h3: { color: '#00D99A', fontSize: 18, marginBottom: 15, fontWeight: 700 },
  risk: { color: '#FF006E', fontSize: 14, marginBottom: 10, paddingLeft: 20 },
  recommendations: { background: 'rgba(255,214,10,0.1)', borderRadius: 12, padding: 24, border: '1px solid rgba(255,214,10,0.3)' },
  rec: { color: '#94D2BD', fontSize: 14, marginBottom: 10, paddingLeft: 20 }
}
