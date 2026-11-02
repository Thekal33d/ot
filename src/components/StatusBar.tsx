import { useState, useEffect } from 'react'

export default function StatusBar() {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  const hh = String(time.getUTCHours() + 1).padStart(2, "0")
  const mm = String(time.getMinutes()).padStart(2, "0")
  const ss = String(time.getSeconds()).padStart(2, "0")
  return (
    <div className="statusbar">
      <div className="left">
        <span className="pulse"></span>
        <span><span className="sb-k">SYS</span> <span className="sb-v">OTFOLIO.v4</span></span>
        <span><span className="sb-k">LOC</span> MINNA·NG</span>
        <span><span className="sb-k">NET</span> <span className="sb-v">ONLINE</span></span>
      </div>
      <div className="center">{hh}:{mm}:{ss} <span className="sb-dot">·</span> WAT</div>
      <div className="right">
        <span><span className="sb-k">CPU</span> 12%</span>
        <span><span className="sb-k">MEM</span> 248M</span>
        <span><span className="sb-k">UPTIME</span> 4y132d</span>
        <span><span className="sb-k">BUILD</span> <span className="sb-v">26.05.17</span></span>
      </div>
    </div>
  )
}
