import { motion } from 'framer-motion'
import Section from './Section'

const groups = [
  { label: 'Languages', items: ['Solidity', 'Cairo', 'TypeScript', 'JavaScript', 'Python'] },
  { label: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'wagmi', 'viem', 'RainbowKit', 'EthersJS'] },
  { label: 'Backend', items: ['Node.js', 'Express', 'FastAPI', 'PostgreSQL', 'Supabase', 'WebSocket'] },
  { label: 'Web3 / Chains', items: ['EVM', 'Celo', 'Base', 'Somnia', 'Starknet', 'IPFS', 'The Graph', 'Chainlink', 'MiniPay'] },
  { label: 'Tooling', items: ['Hardhat', 'Foundry', 'Sharp', 'Git', 'GitHub Actions'] },
  { label: 'Other', items: ['Smart Contract Auditing', 'Blockchain Analytics', 'Bitcoin Protocol Dev', 'Teaching', 'Community'] },
]

export default function Skills() {
  return (
    <Section id="skills" className="py-16 md:py-24">
      <h2 className="font-display text-3xl md:text-4xl font-black">Core Skills</h2>
      <div className="mt-8 space-y-6">
        {groups.map((group) => (
          <div key={group.label}>
            <p className="font-display font-black text-sm uppercase tracking-widest text-paper/50 mb-3">{group.label}</p>
            <div className="flex flex-wrap gap-3">
              {group.items.map((skill) => (
                <motion.div key={skill} whileHover={{ y: -4, rotate: -1 }} className="group rounded-brutal border-4 border-ink bg-lavender px-4 py-3 text-ink shadow-soft cursor-default">
                  <div className="text-base font-extrabold">{skill}</div>
                  <div className="mt-1.5 h-1.5 w-full bg-ink/20">
                    <div className="h-1.5 bg-coin-mint group-hover:bg-coin-yellow transition-all w-3/4" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}


