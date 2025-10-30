import Section from './Section'

type Item = { when: string; role: string; org: string; bullets: string[] }

const experience: Item[] = [
  {
    when: '04/2025',
    role: 'Blockchain Bootcamp Lead Instructor',
    org: 'CoLab',
    bullets: [
      'Spearheaded hands-on bootcamp covering Ethereum, smart contracts, and blockchain architecture',
      'Designed modular curriculum for progressive learning',
      'Mentored projects and facilitated workshops for real‑world readiness'
    ]
  },
  {
    when: '01/2025 – present',
    role: 'Core Blockchain Frontend Developer',
    org: 'Tweetle',
    bullets: [
      'Built and shipped decentralized Wordle game to mainnet',
      'Led frontend architecture and integrated on‑chain gameplay',
      'Developed Telegram Mini App; managed wallet and rewards'
    ]
  },
  {
    when: '05/2024 – 11/2024',
    role: 'Web3 Frontend/Smart Contract Core Developer',
    org: 'Looop',
    bullets: [
      'Architected app flow and led contract integrations',
      'Implemented secure wallet connection and transaction flows',
      'Delivered key mobile pages and optimized web3 data interactions'
    ]
  },
  {
    when: '01/2024 – present',
    role: 'Open Source Web3 Developer',
    org: 'Multiple Projects',
    bullets: [
      'Ranked top 0.1% (67th) contributor on OnlyDust',
      'Maintaining two OSS projects; shipped wallet integration, escrow, protocol registration',
      'Authored docs and led bug‑bash initiatives to improve stability'
    ]
  },
  {
    when: '02/2023 – present',
    role: 'Blockchain Tutor',
    org: 'BlockHeaderWeb3',
    bullets: [
      'Taught blockchain fundamentals and Solidity basics',
      'Guided students to ship practical projects'
    ]
  }
]

export default function Experience() {
  return (
    <Section id="experience" className="py-16 md:py-24">
      <h2 className="font-display text-3xl md:text-4xl font-black">Experience</h2>
      <div className="mt-8 grid gap-6">
        {experience.map((e) => (
          <article key={e.role} className="group rounded-brutal border-4 border-ink bg-paper text-ink p-5 shadow-soft">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-display text-2xl font-black">{e.role}</h3>
              <span className="rounded-brutal bg-coin-yellow px-2 py-1 text-sm">{e.when}</span>
            </div>
            <p className="mt-1 text-ink/80">{e.org}</p>
            <ul className="mt-3 list-disc pl-5 space-y-1 opacity-0 max-h-0 overflow-hidden transition-all duration-200 group-hover:opacity-100 group-hover:max-h-64">
              {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}


