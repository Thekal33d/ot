import { DATA } from '../data'

export default function EducationOrgsCourses() {
  return (
    <section id="colophon">
      <div className="section-head">
        <span className="idx">// 06</span>
        <span className="title">EDU · COURSES · ORGS</span>
        <span className="meta">CONTINUING TRAINING</span>
      </div>
      <div className="colophon">
        <div>
          <div className="col-head">▸ EDUCATION</div>
          {DATA.education.map((e, i) => (
            <div className="col-item" key={i}>
              <h5>{e.h}</h5><small>{e.s}</small><p>{e.p}</p>
            </div>
          ))}
          <div className="col-head" style={{marginTop:22}}>▸ SPEAKING</div>
          {DATA.speaking.map((s, i) => (
            <div className="col-item" key={i}>
              <h5>{s.name}</h5><small>{s.by} · {s.yr}</small>
            </div>
          ))}
        </div>
        <div>
          <div className="col-head">▸ COURSES</div>
          {DATA.courses.map((c, i) => (
            <div className="col-item" key={i}><h5>{c.h}</h5><small>{c.s}</small></div>
          ))}
        </div>
        <div>
          <div className="col-head">▸ ORGANIZATIONS</div>
          {DATA.orgs.map((o, i) => (
            <div className="col-item" key={i}><h5>{o.h}</h5><small>{o.s}</small></div>
          ))}
        </div>
      </div>
    </section>
  )
}
