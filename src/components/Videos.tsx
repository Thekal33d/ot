import Section from './Section'

const videos = [
  {
    title: 'Educational Video 1',
    href: 'https://youtu.be/Zxli-4IawRo?si=-mdvidkOfNyOC8Pu',
    hint: 'Web3 / dev education'
  },
  {
    title: 'Educational Video 2',
    href: 'https://youtu.be/5VwSemUxniQ?si=5EKgQQrBPPmpcOEv',
    hint: 'Smart contracts / frontend integration'
  }
]

export default function Videos() {
  return (
    <Section id="videos" className="py-16 md:py-24">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-3xl md:text-4xl font-black uppercase tracking-wider">Videos</h2>
        <a
          href="https://www.youtube.com/channel/UCC4mz5f8gUX-T6-PjrzPPaA"
          target="_blank"
          rel="noreferrer"
          className="border-4 border-purple bg-purple px-3 py-2 text-paper font-black text-xs uppercase tracking-widest shadow-soft transition hover:bg-purple-mid hover:border-purple-mid"
        >
          YouTube Channel →
        </a>
      </div>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {videos.map((v) => (
          <a
            key={v.href}
            href={v.href}
            target="_blank"
            rel="noreferrer"
            className="group block rounded-brutal border-4 border-ink bg-paper p-5 text-ink shadow-soft hover:-translate-y-1 transition"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-black">{v.title}</h3>
              <span className="rounded-brutal bg-purple-dim px-2 py-1 text-xs font-bold text-ink opacity-0 transition-opacity duration-200 group-hover:opacity-100">{v.hint}</span>
            </div>
            <p className="mt-2 text-ink/60 text-sm opacity-0 max-h-0 overflow-hidden transition-all duration-200 group-hover:opacity-100 group-hover:max-h-16">Watch on YouTube →</p>
          </a>
        ))}
      </div>
    </Section>
  )
}
