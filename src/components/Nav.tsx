export default function Nav() {
  const focusTerm = (e: React.MouseEvent) => {
    e.preventDefault()
    const el = document.querySelector<HTMLInputElement>(".term-input")
    if (el) { el.focus(); window.scrollTo({ top: 0, behavior: "smooth" }) }
  }
  return (
    <nav className="nav">
      <div className="brand">
        <span className="bracket">{'<'}</span>OTAIKI<span className="bracket">{'/>'}</span>
      </div>
      <div className="nav-links">
        <a href="#about">ABOUT</a>
        <a href="#skills">STACK</a>
        <a href="#xp">XP</a>
        <a href="#projects">PROJECTS</a>
        <a href="#awards">AWARDS</a>
        <a href="#contact">CONTACT</a>
      </div>
      <a className="nav-cta" href="#contact" onClick={focusTerm}>HIRE ME →</a>
    </nav>
  )
}
