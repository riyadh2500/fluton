import React, { useState, useEffect } from 'react'

const EXPRESSIONS = {
  idle:     { filter:'drop-shadow(0 0 16px rgba(0,217,154,.4))' },
  happy:    { filter:'drop-shadow(0 0 24px rgba(0,255,136,.7))' },
  thinking: { filter:'drop-shadow(0 0 16px rgba(255,221,0,.5))' },
  warning:  { filter:'drop-shadow(0 0 20px rgba(255,68,85,.6))' },
  excited:  { filter:'drop-shadow(0 0 28px rgba(0,212,255,.8))' },
}

export default function CatGuide({ message, expression='idle', size=120, showBubble=true }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => { setVisible(false); const t=setTimeout(()=>setVisible(true),100); return()=>clearTimeout(t) }, [message])

  return (
    <div style={{ display:'flex', alignItems:'flex-start', gap:16 }}>
      <div style={{ position:'relative', flexShrink:0 }}>
        <div style={{
          position:'absolute', inset:-12,
          background:'radial-gradient(circle, rgba(0,217,154,.15), transparent 70%)',
          borderRadius:'50%', animation:'pulse 3s ease-in-out infinite',
        }}/>
        <img
          src="./assets/images/fluton-cat.png"
          alt="Fluton Cat"
          style={{ width:size, height:size, objectFit:'contain', position:'relative', zIndex:2, ...EXPRESSIONS[expression], animation:'float 4s ease-in-out infinite' }}
        />
      </div>
      {showBubble && message && (
        <div style={{
          background:'rgba(16,23,20,.9)', border:'1px solid rgba(0,217,154,.4)',
          borderRadius:12, padding:'12px 16px', flex:1, position:'relative',
          opacity: visible?1:0, transform: visible?'none':'translateX(-10px)',
          transition:'all .3s ease',
        }}>
          <div style={{ fontSize:9, letterSpacing:3, color:'rgba(0,217,154,.7)', marginBottom:6, fontFamily:'Orbitron,sans-serif' }}>
            // FLUTON CAT
          </div>
          <div style={{ fontSize:13, color:'#F5F7F6', lineHeight:1.6 }}
               dangerouslySetInnerHTML={{ __html: message }} />
          {/* bubble tail */}
          <div style={{
            position:'absolute', left:-9, top:20,
            borderTop:'8px solid transparent', borderBottom:'8px solid transparent',
            borderRight:'9px solid rgba(0,217,154,.4)',
          }}/>
        </div>
      )}
    </div>
  )
}
