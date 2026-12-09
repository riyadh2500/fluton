import React, { useState } from 'react'
import CatGuide from '../components/CatGuide.jsx'

const TOOLS = [
  {
    id: 'walletanalyzer',
    title: 'WALLET ANALYZER',
    icon: '💼',
    color: '#00D99A',
    desc: 'Complete wallet analysis tool. Check balances, tokens, transactions, and privacy score. Shield your tokens with Fluton Protocol.',
    features: ['Multi-chain support (Ethereum, Arbitrum)', 'View all tokens & balances', 'Shield management', 'Transaction history', 'Privacy scoring', 'Real-time USD values']
  }
]

export default function ToolsHub({ save, goTo, showToast }) {
  const [hover, setHover] = useState(null)

  return (
    <div style={{ minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      {/* Header */}
      <div style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: 16,
        borderBottom: '1px solid #1a3028', background: 'rgba(8,11,10,.95)', backdropFilter: 'blur(10px)' }}>
        <button className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: 11 }}
          onClick={() => goTo('menu')}>← Menu</button>
        <div style={{ fontFamily: 'Orbitron,sans-serif', fontSize: 16, fontWeight: 900,
          background: 'linear-gradient(135deg, #ff4455, #ff8800)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          🛠️ PRIVACY TOOLS
        </div>
        <div style={{ marginLeft: 'auto', fontSize: 11, color: '#87918C' }}>
          Lv <strong style={{ color: '#00D99A' }}>{save.player.level}</strong> · {save.stats.totalXp.toLocaleString()} XP
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: 24 }}>
        <div style={{ marginBottom: 28 }}>
          <CatGuide
            message="Complete wallet analysis tool! Connect any Ethereum or Arbitrum address to view balances, manage shields, and get privacy insights."
            expression="excited"
            size={100}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
          {TOOLS.map(tool => {
            const isHover = hover === tool.id
            return (
              <div key={tool.id}
                onMouseEnter={() => setHover(tool.id)}
                onMouseLeave={() => setHover(null)}
                onClick={() => goTo(tool.id)}
                style={{
                  background: isHover
                    ? `linear-gradient(135deg, ${tool.color}20, ${tool.color}08)`
                    : 'rgba(16,23,20,.8)',
                  border: `2px solid ${isHover ? tool.color : '#1a3028'}`,
                  borderRadius: 16,
                  padding: 28,
                  cursor: 'pointer',
                  transition: 'all .3s',
                  transform: isHover ? 'translateY(-8px)' : 'none',
                  boxShadow: isHover ? `0 12px 40px ${tool.color}40` : 'none',
                }}
              >
                {/* Icon & Title */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                  <div style={{ 
                    width: 70, 
                    height: 70, 
                    background: `${tool.color}22`,
                    border: `2px solid ${tool.color}`, 
                    borderRadius: 14,
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    fontSize: 32, 
                    flexShrink: 0,
                    boxShadow: isHover ? `0 0 20px ${tool.color}60` : 'none'
                  }}>
                    {tool.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ 
                      fontFamily: 'Orbitron,sans-serif', 
                      fontSize: 15, 
                      fontWeight: 900,
                      color: tool.color, 
                      letterSpacing: 1,
                      marginBottom: 4
                    }}>
                      {tool.title}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p style={{ 
                  fontSize: 13, 
                  color: '#87918C', 
                  lineHeight: 1.7, 
                  marginBottom: 20 
                }}>
                  {tool.desc}
                </p>

                {/* Features */}
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: 8,
                  marginBottom: 20
                }}>
                  {tool.features.map((feature, i) => (
                    <div key={i} style={{ 
                      fontSize: 12, 
                      color: '#c8e0ff',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8
                    }}>
                      <span style={{ 
                        color: tool.color,
                        fontSize: 10
                      }}>●</span>
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Launch Button */}
                <div style={{
                  background: isHover 
                    ? `linear-gradient(135deg, ${tool.color}, ${tool.color}cc)` 
                    : `${tool.color}44`,
                  color: isHover ? '#000' : tool.color,
                  fontFamily: 'Orbitron,sans-serif', 
                  fontSize: 13, 
                  fontWeight: 900,
                  padding: '12px 24px', 
                  borderRadius: 10, 
                  textAlign: 'center',
                  letterSpacing: 1,
                  boxShadow: isHover ? `0 4px 16px ${tool.color}66` : 'none',
                  transition: 'all .2s',
                }}>
                  LAUNCH TOOL →
                </div>
              </div>
            )
          })}
        </div>

        {/* Info Footer */}
        <div style={{ 
          marginTop: 40, 
          padding: 20, 
          background: 'rgba(0,217,154,.04)',
          border: '1px solid rgba(0,217,154,.15)', 
          borderRadius: 12, 
          textAlign: 'center' 
        }}>
          <div style={{ fontSize: 12, color: '#87918C', lineHeight: 1.8 }}>
            <strong style={{ color: '#00D99A' }}>Educational Tools</strong> · All calculations are estimates for learning purposes · 
            Not financial advice · Use at your own risk
          </div>
        </div>
      </div>
    </div>
  )
}
