import React, { useState, useEffect } from 'react'

const TX_TYPES = {
  transfer: { label: 'Simple Transfer', baseGas: 21000, desc: 'ETH or token transfer' },
  swap: { label: 'Token Swap', baseGas: 150000, desc: 'Uniswap/DEX swap' },
  nft: { label: 'NFT Mint', baseGas: 100000, desc: 'Mint an NFT' },
  contract: { label: 'Contract Deploy', baseGas: 500000, desc: 'Deploy smart contract' },
  privacy: { label: 'Privacy TX', baseGas: 300000, desc: 'Private transaction (Fluton)' }
}

const GAS_SPEEDS = {
  slow: { label: 'Slow', multiplier: 0.8, time: '10-15 min' },
  standard: { label: 'Standard', multiplier: 1.0, time: '3-5 min' },
  fast: { label: 'Fast', multiplier: 1.2, time: '< 2 min' },
  instant: { label: 'Instant', multiplier: 1.5, time: '< 30 sec' }
}

export default function GasFeeCalculator({ goTo }) {
  const [txType, setTxType] = useState('transfer')
  const [gasSpeed, setGasSpeed] = useState('standard')
  const [baseGasPrice, setBaseGasPrice] = useState(50)
  const [ethPrice, setEthPrice] = useState(3500)
  const [estimatedGas, setEstimatedGas] = useState(21000)

  useEffect(() => {
    const interval = setInterval(() => {
      setBaseGasPrice(prev => {
        const change = (Math.random() - 0.5) * 10
        return Math.max(10, Math.min(200, prev + change))
      })
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    setEstimatedGas(TX_TYPES[txType].baseGas)
  }, [txType])

  const calculateCost = () => {
    const gasPrice = baseGasPrice * GAS_SPEEDS[gasSpeed].multiplier
    const totalGas = estimatedGas
    const costInETH = (gasPrice * totalGas) / 1e9
    const costInUSD = costInETH * ethPrice
    
    return {
      gasPrice: gasPrice.toFixed(2),
      totalGas,
      costInETH: costInETH.toFixed(6),
      costInUSD: costInUSD.toFixed(2)
    }
  }

  const cost = calculateCost()

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={() => goTo('tools')} style={styles.backBtn}>← Tools</button>
        <h1 style={styles.title}>⛽ Gas Fee Calculator</h1>
        <div style={styles.live}><span style={styles.dot} />Live</div>
      </div>

      <div style={styles.grid}>
        <div style={styles.left}>
          <div style={styles.card}>
            <h3 style={styles.h3}>Transaction Type</h3>
            {Object.entries(TX_TYPES).map(([key, type]) => (
              <button key={key} onClick={() => setTxType(key)}
                style={{...styles.txBtn, ...(txType === key ? styles.txBtnActive : {})}}>
                <div style={styles.txLabel}>{type.label}</div>
                <div style={styles.txDesc}>{type.desc}</div>
                <div style={styles.txGas}>{type.baseGas.toLocaleString()} gas</div>
              </button>
            ))}
          </div>

          <div style={styles.card}>
            <h3 style={styles.h3}>Speed Priority</h3>
            <div style={styles.speedGrid}>
              {Object.entries(GAS_SPEEDS).map(([key, speed]) => (
                <button key={key} onClick={() => setGasSpeed(key)}
                  style={{...styles.speedBtn, ...(gasSpeed === key ? styles.speedBtnActive : {})}}>
                  <div style={styles.speedLabel}>{speed.label}</div>
                  <div style={styles.speedTime}>{speed.time}</div>
                </button>
              ))}
            </div>
          </div>

          <div style={styles.card}>
            <h3 style={styles.h3}>Settings</h3>
            <label style={styles.label}>Base Gas: {baseGasPrice.toFixed(1)} Gwei</label>
            <input type="range" min="10" max="200" value={baseGasPrice}
              onChange={(e) => setBaseGasPrice(parseFloat(e.target.value))} style={styles.slider} />
            
            <label style={styles.label}>ETH Price: ${ethPrice}</label>
            <input type="range" min="1000" max="6000" step="100" value={ethPrice}
              onChange={(e) => setEthPrice(parseInt(e.target.value))} style={styles.slider} />
            
            <label style={styles.label}>Gas Limit: {estimatedGas.toLocaleString()}</label>
            <input type="number" value={estimatedGas}
              onChange={(e) => setEstimatedGas(parseInt(e.target.value) || 21000)} style={styles.input} />
          </div>
        </div>

        <div style={styles.right}>
          <div style={styles.result}>
            <h2 style={styles.h2}>💰 Estimated Cost</h2>
            <div style={styles.bigETH}>{cost.costInETH} ETH</div>
            <div style={styles.bigUSD}>${cost.costInUSD} USD</div>
            <div style={styles.breakdown}>
              <div style={styles.row}>
                <span>Gas Price</span><span>{cost.gasPrice} Gwei</span>
              </div>
              <div style={styles.row}>
                <span>Gas Limit</span><span>{cost.totalGas.toLocaleString()}</span>
              </div>
              <div style={styles.row}>
                <span>Speed</span><span>{GAS_SPEEDS[gasSpeed].label}</span>
              </div>
              <div style={styles.row}>
                <span>Time</span><span>{GAS_SPEEDS[gasSpeed].time}</span>
              </div>
            </div>
          </div>

          <div style={styles.comparison}>
            <h3 style={styles.h3}>Compare Speeds</h3>
            {Object.entries(GAS_SPEEDS).map(([key, speed]) => {
              const spGas = baseGasPrice * speed.multiplier
              const spCost = ((spGas * estimatedGas) / 1e9) * ethPrice
              return (
                <div key={key} style={{...styles.compRow, ...(gasSpeed === key ? styles.compRowActive : {})}}>
                  <div><strong>{speed.label}</strong><div style={styles.small}>{speed.time}</div></div>
                  <div style={styles.compCost}>${spCost.toFixed(2)}</div>
                </div>
              )
            })}
          </div>

          <div style={styles.tip}>
            <div style={styles.tipIcon}>💡</div>
            <div style={styles.tipText}>
              <strong>Tip:</strong> Gas prices are lower on weekends and late nights (UTC).
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: { minHeight: '100vh', background: 'linear-gradient(135deg, #001219, #005F73)', padding: 20, fontFamily: 'Orbitron,sans-serif' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 30, padding: 20, background: 'rgba(0,23,31,0.8)', borderRadius: 12, border: '1px solid rgba(0,217,154,0.3)' },
  backBtn: { background: 'transparent', color: '#00D99A', border: '2px solid #00D99A', padding: '10px 20px', borderRadius: 8, cursor: 'pointer', fontFamily: 'Orbitron,sans-serif', fontSize: 14, fontWeight: 700 },
  title: { color: '#00D99A', fontSize: 32, margin: 0 },
  live: { display: 'flex', alignItems: 'center', gap: 8, color: '#94D2BD', fontSize: 12 },
  dot: { width: 8, height: 8, borderRadius: '50%', background: '#00D99A', boxShadow: '0 0 10px #00D99A' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 400px', gap: 30, maxWidth: 1400, margin: '0 auto' },
  left: { display: 'flex', flexDirection: 'column', gap: 24 },
  right: { display: 'flex', flexDirection: 'column', gap: 20 },
  card: { background: 'rgba(0,23,31,0.6)', borderRadius: 12, padding: 24, border: '1px solid rgba(0,217,154,0.2)' },
  h3: { color: '#00D99A', fontSize: 16, marginBottom: 16, fontWeight: 700 },
  txBtn: { display: 'block', width: '100%', textAlign: 'left', background: 'rgba(0,217,154,0.05)', border: '2px solid rgba(0,217,154,0.3)', borderRadius: 10, padding: 16, marginBottom: 10, cursor: 'pointer' },
  txBtnActive: { background: 'rgba(0,217,154,0.2)', border: '2px solid #00D99A', boxShadow: '0 0 20px rgba(0,217,154,0.3)' },
  txLabel: { color: '#00D99A', fontSize: 14, fontWeight: 700, marginBottom: 4 },
  txDesc: { color: '#94D2BD', fontSize: 11, marginBottom: 8 },
  txGas: { color: '#87918C', fontSize: 10 },
  speedGrid: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 },
  speedBtn: { background: 'rgba(0,217,154,0.05)', border: '2px solid rgba(0,217,154,0.3)', borderRadius: 8, padding: '12px 8px', cursor: 'pointer', textAlign: 'center' },
  speedBtnActive: { background: 'rgba(0,217,154,0.2)', border: '2px solid #00D99A' },
  speedLabel: { color: '#00D99A', fontSize: 13, fontWeight: 700, marginBottom: 4 },
  speedTime: { color: '#94D2BD', fontSize: 10 },
  label: { display: 'block', color: '#94D2BD', fontSize: 14, marginBottom: 8, marginTop: 16 },
  slider: { width: '100%', height: 6, borderRadius: 3, outline: 'none', background: 'rgba(0,217,154,0.2)' },
  input: { width: '100%', padding: 12, background: 'rgba(0,217,154,0.05)', border: '2px solid rgba(0,217,154,0.3)', borderRadius: 8, color: '#00D99A', fontSize: 14, fontFamily: 'Orbitron,sans-serif', marginTop: 8 },
  result: { background: 'linear-gradient(135deg, rgba(0,217,154,0.2), rgba(0,217,154,0.05))', borderRadius: 16, padding: 30, border: '2px solid #00D99A', boxShadow: '0 0 30px rgba(0,217,154,0.3)' },
  h2: { color: '#00D99A', fontSize: 18, marginBottom: 20, fontWeight: 700 },
  bigETH: { color: '#00D99A', fontSize: 36, fontWeight: 900, textAlign: 'center', marginBottom: 8 },
  bigUSD: { color: '#FFD60A', fontSize: 24, fontWeight: 700, textAlign: 'center', marginBottom: 30 },
  breakdown: { display: 'flex', flexDirection: 'column', gap: 12 },
  row: { display: 'flex', justifyContent: 'space-between', padding: 12, background: 'rgba(0,0,0,0.3)', borderRadius: 8, color: '#94D2BD', fontSize: 13 },
  comparison: { background: 'rgba(0,23,31,0.6)', borderRadius: 12, padding: 20, border: '1px solid rgba(0,217,154,0.2)' },
  compRow: { display: 'flex', justifyContent: 'space-between', padding: 12, borderRadius: 8, marginBottom: 8, background: 'rgba(0,217,154,0.05)', border: '1px solid rgba(0,217,154,0.2)', color: '#00D99A', fontSize: 13 },
  compRowActive: { background: 'rgba(0,217,154,0.15)', border: '1px solid #00D99A' },
  small: { color: '#94D2BD', fontSize: 11, fontWeight: 400 },
  compCost: { color: '#FFD60A', fontSize: 15, fontWeight: 700 },
  tip: { display: 'flex', gap: 12, background: 'rgba(255,214,10,0.1)', borderRadius: 12, padding: 20, border: '1px solid rgba(255,214,10,0.3)' },
  tipIcon: { fontSize: 24 },
  tipText: { color: '#94D2BD', fontSize: 12, lineHeight: 1.6 }
}
