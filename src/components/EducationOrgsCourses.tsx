import Section from './Section'

export default function EducationOrgsCourses() {
  return (
    <Section id="education" className="py-16 md:py-24">
      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-black">Education</h2>
          <div className="mt-4 rounded-brutal border-4 border-ink bg-paper text-ink p-5 shadow-soft">
            <h3 className="font-display text-xl font-black">B.Tech, Telecommunication Engineering</h3>
            <p className="mt-1 text-ink/80">Federal University of Technology, Minna — Second Class Upper</p>
            <ul className="mt-2 list-disc pl-5 text-sm">
              <li>Welfare director, facilitated trainings and workshops</li>
              <li>Taught Python to members of the department</li>
            </ul>
          </div>
        </div>

        <div>
          <h2 className="font-display text-3xl md:text-4xl font-black">Courses</h2>
          <ul className="mt-4 space-y-3">
            {[
              'Smart Contract Auditing Bootcamp (Guild Audits, 2024–present)',
              'Data Alchemist Bootcamp (Covalent, 2023)',
              'Qala Bitcoin Protocol Development (Qala Africa, 2023)',
              'React.js Essential Training (LinkedIn, 2022)',
              'JavaScript Algorithms and Data Structures (freeCodeCamp, 2022)',
              'Blockchain Development School (BlockheaderWeb3, 2022)'
            ].map((c) => (
              <li key={c} className="rounded-brutal border-4 border-ink bg-paper text-ink p-3 shadow-soft">{c}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-3xl md:text-4xl font-black">Organizations</h2>
          <ul className="mt-4 space-y-3">
            {[
              'Microsoft ADC Students League — Member (2023–present)',
              'Filecoin Orbit / Ethereum Nigeria — Volunteer (2022–present)',
              'BlockheaderWeb3 — Volunteer & Solidity tutor (2022–present)'
            ].map((o) => (
              <li key={o} className="rounded-brutal border-4 border-ink bg-paper text-ink p-3 shadow-soft">{o}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}


