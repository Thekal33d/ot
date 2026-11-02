import Terminal from './Terminal'
import { DATA } from '../data'

export default function Hero() {
  const d = DATA.identity
  return (
    <section id="top">
      <div className="hero">
        <div className="hero-grid">
          <div className="hero-title-block">
            <div className="hero-coord">
              <span>LAT <b>09.6139°</b></span>
              <span>·</span>
              <span>LON <b>06.5569°</b></span>
              <span>·</span>
              <span>NODE <b>OTAIKI-01</b></span>
            </div>
            <h1>
              DESIGN<span className="slash">/</span>ENGINEER<br />
              <span className="lo">BUILDS·ON·CHAIN.</span>
            </h1>
            <p className="hero-sub">
              I'm <b>Otaiki</b> — a holistic Web3 engineer shipping <i>production dApps</i>, winning <i>hackathons</i>, and teaching blockchain engineering across Nigeria.
              Strengths: smart-contract engineering (Solidity, Cairo) ↔ frontend craft (React, Next.js) ↔ deep protocol integration across <i>EVM, Starknet, Celo, Base</i>.
            </p>
            <div className="hero-stats">
              {d.stats.map((s) => (
                <div className="cell" key={s.k}>
                  <span className="k">{s.k}</span>
                  <span className="v">{s.v}<span className="u">{s.u}</span></span>
                </div>
              ))}
            </div>
            <div className="hero-cta-row">
              <a className="hero-cta primary" href="#projects">VIEW PROJECTS <span className="arrow">→</span></a>
              <a className="hero-cta ghost" href="#contact">LET'S BUILD <span className="arrow">↗</span></a>
            </div>
          </div>
          <Terminal />
        </div>
      </div>
    </section>
  )
}
