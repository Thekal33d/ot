import Section from './Section'

export default function Contact() {
  return (
    <footer id="contact" className="border-t-8 border-ink bg-slate-void text-paper">
      <Section id="contact-inner" className="py-16">
        <h2 className="font-display text-3xl md:text-4xl font-black">Let’s build something insane.</h2>
        <p className="mt-2 text-paper/80">DMs open. Inbox ready. Momentum guaranteed.</p>
        <nav className="mt-6 flex flex-wrap gap-4">
          <a className="rounded-brutal bg-ink px-4 py-2 shadow-soft hover:translate-y-0.5" href="https://x.com/otaikisadiq" target="_blank" rel="noreferrer">Twitter / X</a>
          <a className="rounded-brutal bg-ink px-4 py-2 shadow-soft hover:translate-y-0.5" href="https://github.com/Otaiki1" target="_blank" rel="noreferrer">GitHub</a>
          <a className="rounded-brutal bg-ink px-4 py-2 shadow-soft hover:translate-y-0.5" href="https://linkedin.com/in/abdulsamad-sadiq" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="rounded-brutal bg-ink px-4 py-2 shadow-soft hover:translate-y-0.5" href="https://medium.com/@OT41K1" target="_blank" rel="noreferrer">Medium</a>
          <a className="rounded-brutal bg-ink px-4 py-2 shadow-soft hover:translate-y-0.5" href="https://ot41k1.hashnode.dev" target="_blank" rel="noreferrer">Hashnode</a>
          <a className="rounded-brutal bg-coin-yellow text-ink px-4 py-2 shadow-soft hover:translate-y-0.5" href="mailto:otaikisadiq2804@gmail.com">Email</a>
        </nav>
        <p className="mt-10 text-xs text-paper/60">© {new Date().getFullYear()} OT / Otaiki</p>
      </Section>
    </footer>
  )
}


