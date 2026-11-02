import { DATA } from '../data'
const total = DATA.skills.reduce((a, g) => a + g.items.length, 0)

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-head">
        <span className="idx">// 02</span>
        <span className="title">CORE STACK</span>
        <span className="meta">{total} TECHNOLOGIES</span>
      </div>
      <div className="skill-grid">
        {DATA.skills.map((g) => (
          <div className="skill-block" key={g.group}>
            <div className="skill-head">
              <span className="name">▸ {g.group}</span>
              <span className="count">{g.items.length} ITEMS</span>
            </div>
            <div className="skill-rows">
              {g.items.map((s) => (
                <div className="skill-row" key={s.name}>
                  <span className="label">{s.name}</span>
                  <span className="bar"><span className="bar-fill" style={{ width: `${s.level}%` }}></span></span>
                  <span className="meta">{s.level}% · {s.yrs}y</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
