import React, { useState } from 'react'

export default function MEVProtection({ goTo }) {
  const [amount, setAmount] = useState(1000)
  const [slippage, setSlippage] = useState(0.5)

  const mevRisk = amount > 10000 ? 'High' : amount > 5000 ? 'Medium' : 'Low'
  const protectionCost = (amount * 0.001).toFixed(2)
  const maxLoss = (amount * slippage / 100).toFixed(2)

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={() => goTo('tools')} style={styles.backBtn}>← Tools</button>
        <h1 style={styles.title}>🛡️ MEV Protection Calculator</h1>
      </div>

      <div style={styles.content}>
        <div style={styles.card}>
          <h3 style={styles.h3}>Transaction Settings</h3>
          <label style={styles.label}>Amount ($): {amount}</label>
          <input type="range" min="100" max="50000" value={amount} 
            onChange={(e) => setAmount(parseInt(e.target.value))} style={styles.slider} />
          
          <label style={styles.label}>Slippage (%): {slippage}</label>
          <input type="range" min="0.1" max="5" step="0.1" value={slippage}
            onChange={(e) => setSlippage(parseFloat(e.target.value))} style={styles.slider} />
        </div>

        <div style={styles.results}>
          <div style={styles.riskCard}>
            <div style={styles.riskLabel}>MEV Risk Level</div>
            <div style={{...styles.riskValue, color: mevRisk === 'High' ? '#FF006E' : mevRisk === 'Medium' ? '#FFD60A' : '#00D99A'}}>
              {mevRisk}
            </div>
          </div>

          <div style={styles.metric}>
            <div style={styles.metricLabel}>Protection Cost</div>
            <div style={styles.metricValue}>${protectionCost}</div>
          </div>

          <div style={styles.metric}>
            <div style={styles.metricLabel}>Max Slippage Loss</div>
            <div style={styles.metricValue}>${maxLoss}</div>
          </div>

          <div style={styles.tip}>
            💡 Use Fluton Protocol's MEV protection to prevent front-running attacks
          </div>
        </div>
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
  label: { display: 'block', color: '#94D2BD', fontSize: 14, marginTop: 15, marginBottom: 10 },
  slider: { width: '100%', height: 6, borderRadius: 3, outline: 'none', background: 'rgba(0,217,154,0.2)' },
  results: { display: 'flex', flexDirection: 'column', gap: 15 },
  riskCard: { background: 'linear-gradient(135deg, rgba(0,217,154,0.2), rgba(0,217,154,0.05))', borderRadius: 12, padding: 30, border: '2px solid #00D99A', textAlign: 'center' },
  riskLabel: { color: '#94D2BD', fontSize: 14, marginBottom: 10 },
  riskValue: { fontSize: 48, fontWeight: 900 },
  metric: { background: 'rgba(0,23,31,0.6)', borderRadius: 12, padding: 20, border: '1px solid rgba(0,217,154,0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  metricLabel: { color: '#94D2BD', fontSize: 14 },
  metricValue: { color: '#00D99A', fontSize: 24, fontWeight: 700 },
  tip: { color: '#FFD60A', fontSize: 14, fontWeight: 700, textAlign: 'center', padding: 15, background: 'rgba(255,214,10,0.1)', borderRadius: 8 }
}
