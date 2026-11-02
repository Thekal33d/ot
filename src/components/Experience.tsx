import { DATA } from '../data'

export default function Experience() {
  return (
    <section id="xp">
      <div className="section-head">
        <span className="idx">// 03</span>
        <span className="title">WORK LOG</span>
        <span className="meta">{DATA.experience.length} ROLES · 2023→NOW</span>
      </div>
      <div className="xp-list">
        {DATA.experience.map((e, i) => (
          <div className="xp-row" key={i}>
            <div className="date"><b>{e.from}</b><span>→ {e.to}</span></div>
            <div className="role">
              <span className="title">{e.title}</span>
              <span className="desc">{e.desc}</span>
            </div>
            <div className="org"><small>{e.tag}</small>{e.org}</div>
            <div className="xp-arrow">→</div>
          </div>
        ))}
      </div>
    </section>
  )
}
