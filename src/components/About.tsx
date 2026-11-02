import { DATA, ASCII_PORTRAIT } from '../data'

export default function About() {
  const d = DATA.identity
  return (
    <section id="about">
      <div className="section-head">
        <span className="idx">// 01</span>
        <span className="title">IDENTITY</span>
        <span className="meta">{`OTAIKI · ${d.tz}`}</span>
      </div>
      <div className="profile">
        <div className="portrait">
          <div className="portrait-frame">
            <span className="corners"><span></span><span></span><span></span><span></span></span>
            <pre>{ASCII_PORTRAIT}</pre>
            <span className="scan"></span>
          </div>
          <div className="portrait-id">
            <div>ID<b>OT-7Z3K-001</b></div>
            <div>CLASS<b>ENG-IV</b></div>
            <div>NET<b>EVM·STK·CELO</b></div>
            <div>STATUS<b style={{color:"var(--green)"}}>● ACTIVE</b></div>
          </div>
        </div>
        <div className="about-body">
          <div className="about-line"><span className="k">CALLSIGN</span><span className="v lg">OT / Otaiki</span></div>
          <div className="about-line"><span className="k">ROLE</span><span className="v">{d.role}</span></div>
          <div className="about-line"><span className="k">LOCATION</span><span className="v">{d.location} <span className="g">·</span> {d.tz}</span></div>
          <div className="about-line"><span className="k">MISSION</span><span className="v">Codes for fun. Builds with purpose. Designs that don't blink first.</span></div>
          <div className="about-line"><span className="k">BIO</span><span className="v">{d.statement}</span></div>
          <div className="about-line"><span className="k">OSS</span><span className="v">Top OnlyDust contributor (<span className="g">#67 global</span> · thousands of Web3 OSS devs). Maintains two active Web3 repos.</span></div>
          <div className="links-row">
            {DATA.links.map((l) => (
              <a className="link-tile" key={l.label} href={l.label === 'EMAIL' ? `mailto:${l.val}` : '#'}>
                <span className="ic">{l.ic}</span>{l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
