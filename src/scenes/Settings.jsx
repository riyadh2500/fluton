import React, { useState } from 'react'
import { resetSave, exportSave, importSave } from '../systems/save.js'
import CatGuide from '../components/CatGuide.jsx'

export default function Settings({ save, setSave, goTo, showToast }) {
  const [confirmReset, setConfirmReset] = useState(false)

  function doReset() {
    const fresh = resetSave()
    setSave(fresh)
    setConfirmReset(false)
    showToast('🗑️ Progress reset')
    goTo('menu')
  }

  function doImport() {
    const input = document.createElement('input')
    input.type = 'file'; input.accept = '.json'
    input.onchange = e => {
      const f = e.target.files[0]
      const r = new FileReader()
      r.onload = ev => {
        if (importSave(ev.target.result)) {
          showToast('✅ Save imported — refresh to apply')
          window.location.reload()
        } else { showToast('❌ Invalid save file') }
      }
      r.readAsText(f)
    }
    input.click()
  }

  return (
    <div style={{ minHeight:'100vh', position:'relative', zIndex:1 }}>
      <div style={{ padding:'12px 24px', display:'flex', alignItems:'center', gap:16,
        borderBottom:'1px solid #1a3028', background:'rgba(8,11,10,.8)' }}>
        <button className="btn btn-secondary" style={{ padding:'6px 14px', fontSize:11 }} onClick={() => goTo('menu')}>← Menu</button>
        <span style={{ fontFamily:'Orbitron,sans-serif', fontSize:14, color:'#00D99A' }}>SETTINGS</span>
      </div>
      <div style={{ maxWidth:560, margin:'0 auto', padding:24 }}>
        <CatGuide message='"Your progress is saved automatically in your browser. Export it to keep a backup."' expression="idle"/>
        <div style={{ marginTop:24, display:'flex', flexDirection:'column', gap:14 }}>

          <div className="glass" style={{ padding:20 }}>
            <div className="sec-title">SAVE DATA</div>
            <div style={{ fontSize:12, color:'#87918C', marginBottom:14 }}>
              Saved automatically in localStorage. No internet required.
            </div>
            <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
              <button className="btn btn-secondary" style={{ flex:1 }} onClick={() => { exportSave(); showToast('📦 Save exported') }}>
                📦 Export Save
              </button>
              <button className="btn btn-secondary" style={{ flex:1 }} onClick={doImport}>
                📂 Import Save
              </button>
            </div>
          </div>

          <div className="glass" style={{ padding:20 }}>
            <div className="sec-title">ABOUT</div>
            <div style={{ fontSize:12, color:'#87918C', lineHeight:1.8 }}>
              <div>Game: <span style={{color:'#F5F7F6'}}>PRIVACY VAULT — THE FLUTON PROTOCOL</span></div>
              <div>Version: <span style={{color:'#F5F7F6'}}>1.0.0</span></div>
              <div>Mode: <span style={{color:'#00D99A'}}>100% Offline</span></div>
              <div>Official site: <span style={{color:'#00d4ff'}}>fluton.io</span></div>
              <div style={{marginTop:8, color:'rgba(135,145,140,.6)', fontSize:11}}>
                This is an educational simulation. Not an official Fluton product.<br/>
                Content based on official Fluton documentation.
              </div>
            </div>
          </div>

          <div className="glass" style={{ padding:20, borderColor:'rgba(255,68,85,.3)' }}>
            <div className="sec-title" style={{ color:'#ff4455' }}>DANGER ZONE</div>
            {!confirmReset ? (
              <button className="btn btn-danger" style={{ width:'100%' }} onClick={() => setConfirmReset(true)}>
                🗑️ Reset All Progress
              </button>
            ) : (
              <div>
                <div style={{ fontSize:13, color:'#ff4455', marginBottom:12 }}>
                  Are you sure? This will delete ALL progress, XP, and achievements.
                </div>
                <div style={{ display:'flex', gap:10 }}>
                  <button className="btn btn-danger" style={{ flex:1 }} onClick={doReset}>Yes, Reset Everything</button>
                  <button className="btn btn-secondary" style={{ flex:1 }} onClick={() => setConfirmReset(false)}>Cancel</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
