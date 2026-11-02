import { DATA } from '../data'

export default function Contact() {
  return (
    <section id="contact">
      <div className="section-head">
        <span className="idx">// 07</span>
        <span className="title">HANDSHAKE</span>
        <span className="meta">OPEN INBOUND · LOW LATENCY</span>
      </div>
      <div className="footer">
        <div>
          <div className="big">LET'S BUILD<br />SOMETHING <span className="g">INSANE</span>.</div>
          <div className="sub">DMs open. Inbox neat. Momentum guaranteed. Reply within 24h.</div>
          <div className="links-row" style={{marginTop:18}}>
            {DATA.links.map((l) => (
              <a className="link-tile" key={l.label} href={l.label === 'EMAIL' ? `mailto:${l.val}` : '#'}>
                <span className="ic">{l.ic}</span>{l.label}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-meta">
          <span className="ln">© 2026 OTAIKI · ALL RIGHTS RESERVED</span>
          <span className="ln">SIGNED · <b>0xOT…7Z3K</b></span>
          <span className="ln">BUILD <b>26.05.17 · main</b></span>
          <span className="ln">STATUS <b>● ONLINE</b></span>
        </div>
      </div>
    </section>
  )
}
