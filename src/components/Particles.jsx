import React, { useEffect, useRef } from 'react'

export default function Particles() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    if (!c) return
    for (let i = 0; i < 35; i++) {
      const p = document.createElement('div')
      p.className = 'particle'
      const size = 1 + Math.random() * 3
      const colors = ['#00D99A','#18FFB0','#9945ff','#00d4ff']
      p.style.cssText = `
        left:${Math.random()*100}vw;
        width:${size}px;height:${size}px;
        background:${colors[Math.floor(Math.random()*colors.length)]};
        animation-duration:${8+Math.random()*14}s;
        animation-delay:${Math.random()*15}s;
      `
      c.appendChild(p)
    }
  }, [])
  return <div className="particles-wrap" ref={ref} />
}
