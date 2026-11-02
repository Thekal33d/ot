import { DATA } from '../data'
const PROJ_ASCII = `▓▒░ ░▒▓ ▓▒░ ░▒▓ ▓▒░\n░▒▓ ▓▒░ ░▒▓ ▓▒░ ░▒▓`

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-head">
        <span className="idx">// 04</span>
        <span className="title">DEPLOYED PROJECTS</span>
        <span className="meta">{DATA.projects.length} SHIPPED · LIVE ON-CHAIN</span>
      </div>
      <div className="proj-grid">
        {DATA.projects.map((p, i) => (
          <div className={`proj${p.wide ? " wide" : ""}`} key={p.name}>
            <div className="proj-top">
              <div className="proj-tag">
                <span className="live">{p.status === "live" ? "LIVE" : "BETA"}</span>
                <span style={{margin:"0 8px",color:"var(--ink-low)"}}>·</span>
                {p.tag}
              </div>
              <span className="proj-arrow">↗</span>
            </div>
            <div className="proj-title">{p.name}</div>
            <div className="proj-desc">{p.desc}</div>
            <pre className="proj-ascii">{`[ ${String(i+1).padStart(2,"0")} / ${String(DATA.projects.length).padStart(2,"0")} ]   ${PROJ_ASCII}`}</pre>
            <div className="proj-meta">
              <div className="proj-stack">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
              {p.stats.length > 0 && (
                <div className="proj-stats">
                  {p.stats.map(([k,v]) => <span key={k}>{k} <b>{v}</b></span>)}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
