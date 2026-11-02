import { DATA } from '../data'

export default function AwardsSpeaking() {
  return (
    <section id="awards">
      <div className="section-head">
        <span className="idx">// 05</span>
        <span className="title">HACKATHON LOG</span>
        <span className="meta">{DATA.awards.length} WINS · 2022–2025</span>
      </div>
      <div className="awards-grid">
        {DATA.awards.map((a, i) => (
          <div className="award" key={i}>
            <span className="badge">★</span>
            <div><h4>{a.name}</h4><span className="by">{a.by}</span></div>
            <span className="yr">{a.yr}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
