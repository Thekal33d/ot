import Section from './Section'

const awards = [
  { when: "11/2025", title: "ETHGlobal – Best Use of Symbiotic Relay SDK (5th) + EVVM Chain (3rd)", details: "Dual-prize winner at ETHGlobal: 5th place Best Use of Symbiotic Relay SDK and 3rd place Best Use of EVVM Chain" },
  { when: "09/2023", title: "Grand Prize – ConsenSys NAVH Hackathon", details: "Grand Prize winner among 400+ participants. Built Verbal, a language learning DApp with AI + blockchain" },
  { when: "03/2023", title: "Runner Up – JP Morgan x Onyz Digital Identity Hackathon", details: "Runner Up – Best Use Case & Integration of Magic. Led ideation and Magic SDK integration" },
  { when: "06/2023", title: "Chainlink Spring – Top-Quality Prize", details: "Created tokenWordle with staking + rewards" },
  { when: "06/2023", title: "Masa x Celo – Prize Pool Winner", details: "Built Soul-send using Masa Soulnames" },
  { when: "10/2022", title: "Winner – CoLab & DFS Kaduna (Bill & Melinda Gates Foundation)", details: "Kudina thrift collection for rural women" },
  { when: "09/2022", title: "Winner – Africa's Talking (Renewable Energy Track)", details: "IGEFS USSD system for green energy discovery" },
  { when: "07/2022", title: "1st Place – BlockheaderWeb3 x Filecoin Hackathon", details: "Capstone: Multi-DApp covering ticketing, land registry, and IPFS uploads" },
]

const speaking = [
  { where: "Devcon Thailand Recap – Satellite Events (2024)", role: "Co-Organizer & Speaker", notes: "Sessions on scaling, L2s, AA, and tooling across two states" },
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
