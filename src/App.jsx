import React, { useState, useEffect } from 'react'
import { loadSave, writeSave } from './systems/save.js'
import MainMenu          from './scenes/MainMenu.jsx'
import StoryMode         from './scenes/StoryMode.jsx'
import QuizArena         from './scenes/QuizArena.jsx'
import MiniGames         from './scenes/MiniGames.jsx'
import KnowledgeCenter   from './scenes/KnowledgeCenter.jsx'
import EcosystemExplorer from './scenes/EcosystemExplorer.jsx'
import Achievements      from './scenes/Achievements.jsx'
import Settings          from './scenes/Settings.jsx'
import Dashboard         from './scenes/Dashboard.jsx'
import ToolsHub          from './scenes/ToolsHub.jsx'
import WalletAnalyzer    from './tools/WalletAnalyzer.jsx'

import Particles         from './components/Particles.jsx'
import Toast             from './components/Toast.jsx'

export default function App() {
  const [scene,       setScene]       = useState('menu')
  const [save,        setSave]        = useState(() => loadSave())
  const [toast,       setToast]       = useState(null)
  const [sceneParams, setSceneParams] = useState({})

  useEffect(() => { writeSave(save) }, [save])

  function goTo(s, params = {}) { setScene(s); setSceneParams(params) }

  function showToast(msg, duration = 3000) {
    setToast(msg)
    setTimeout(() => setToast(null), duration)
  }

  const ctx = { save, setSave, goTo, showToast, sceneParams }

  // Tools run without overlay
  const isTools = ['tools','walletanalyzer'].includes(scene)

  return (
    <div style={{ minHeight: '100vh', position: 'relative', background: '#080B0A' }}>
      {!isTools && <><div className="grid-bg" /><Particles /><div className="scanline" /></>}

      {scene === 'menu'          && <MainMenu      {...ctx} />}
      {scene === 'story'         && <StoryMode     {...ctx} />}
      {scene === 'quiz'          && <QuizArena     {...ctx} />}
      {scene === 'minigames'     && <MiniGames     {...ctx} />}
      {scene === 'knowledge'     && <KnowledgeCenter {...ctx} />}
      {scene === 'ecosystem'     && <EcosystemExplorer {...ctx} />}
      {scene === 'achievements'  && <Achievements  {...ctx} />}
      {scene === 'settings'      && <Settings      {...ctx} />}
      {scene === 'dashboard'     && <Dashboard     {...ctx} />}
      {scene === 'tools'          && <ToolsHub      {...ctx} />}
      {scene === 'walletanalyzer' && <WalletAnalyzer {...ctx} />}

      {!isTools && <Toast msg={toast} />}
      {isTools  && toast && (
        <div style={{ position:'fixed', bottom:20, left:'50%', transform:'translateX(-50%)',
          background:'rgba(0,217,154,.9)', color:'#000', padding:'10px 20px', borderRadius:8,
          fontFamily:'Orbitron,sans-serif', fontSize:12, zIndex:9999, fontWeight:700 }}>
          {toast}
        </div>
      )}
    </div>
  )
}
