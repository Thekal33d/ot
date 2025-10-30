import Section from './Section'

const awards = [
  { when: '09/2023', title: 'Grand Prize Bounty – ConsenSys NAVH', details: 'Built “Verbal,” a language learning DApp with AI + blockchain' },
  { when: '03/11/2023', title: 'Runner Up – Digital Identity Hackathon (JP Morgan & Onyz)', details: 'Led ideation and Magic SDK integration' },
  { when: '06/2023', title: 'Chainlink Spring – Top‑Quality Prize', details: 'Created “tokenWordle” with staking + rewards' },
  { when: '06/2023', title: 'Masa x Celo – Prize Pool Winner', details: 'Built “Soul‑send” using Masa Soulnames' },
  { when: '10/2022', title: 'Winner – CoLab & DFS Kaduna', details: '“Kudina” thrift collection for rural women' },
  { when: '09/2022', title: 'Winner – Africa’s Talking (Renewable Energy)', details: 'IGEFS USSD system for green energy discovery' },
  { when: '07/2022', title: 'Winner – Blockheader Web3 & Filecoin', details: 'Multi‑DApp: ticketing, land registry, IPFS uploads' }
]

const speaking = [
  { where: 'Devcon Thailand Recap – Satellite Events (2024)', role: 'Co‑Organizer & Speaker', notes: 'Sessions on scaling, L2s, AA, and tooling across two states' }
]

export default function AwardsSpeaking() {
  return (
    <Section id="awards" className="py-16 md:py-24">
      <h2 className="font-display text-3xl md:text-4xl font-black">Awards</h2>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {awards.map((a) => (
          <div key={a.title} className="group rounded-brutal border-4 border-ink bg-paper text-ink p-5 shadow-soft">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-xl font-black">{a.title}</h3>
              <span className="rounded-brutal bg-coin-yellow px-2 py-1 text-sm">{a.when}</span>
            </div>
            <p className="mt-2 text-ink/80 opacity-0 max-h-0 overflow-hidden transition-all duration-200 group-hover:opacity-100 group-hover:max-h-24">{a.details}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-12 font-display text-3xl md:text-4xl font-black">Speaking</h2>
      <div className="mt-6 grid gap-6">
        {speaking.map((s) => (
          <div key={s.where} className="group rounded-brutal border-4 border-ink bg-paper text-ink p-5 shadow-soft">
            <h3 className="font-display text-xl font-black">{s.where}</h3>
            <p className="mt-2 text-ink/80 opacity-0 max-h-0 overflow-hidden transition-all duration-200 group-hover:opacity-100 group-hover:max-h-24">{s.role} — {s.notes}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}


