import { motion } from 'framer-motion'
import Section from './Section'

const data = [
  { title: 'Tweetle', desc: 'Blockchain Wordle shipped to mainnet + Telegram Mini App', stack: 'Solidity, React, Wagmi, Hardhat, Telegram', role: 'Core Frontend + Contracts' },
  { title: 'Token Wordle', desc: 'Puzzle game rewarding players with stakable tokens', stack: 'React, Solidity, Ethers, Hardhat, Chainlink', role: 'Full‑stack Dev' },
  { title: 'Soul‑send', desc: 'Cures crypto payment anxiety using Masa Soulnames', stack: 'React, Solidity, Ethers, Masa SDK, Hardhat', role: 'Smart Contracts + Frontend' },
  { title: 'Deffle', desc: 'Decentralized lottery creation system', stack: 'Solidity, Ethers, React, Tailwind, Chainlink, Next.js', role: 'Contracts + Frontend' },
  { title: 'NFT Marketplace', desc: 'Mint and trade NFTs with IPFS storage', stack: 'Solidity, IPFS, React, Ethers, Bootstrap', role: 'Contracts + Integration' }
]

export default function Projects() {
  return (
    <Section id="projects" className="py-16 md:py-24">
      <h2 className="font-display text-3xl md:text-4xl font-black">Projects</h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {data.map((p) => (
          <motion.article key={p.title} whileHover={{ y: -6 }} className="group relative overflow-hidden rounded-brutal border-4 border-ink bg-paper text-ink p-5 shadow-soft">
            <h3 className="font-display text-2xl font-black">{p.title}</h3>
            <p className="mt-2 text-ink/80 opacity-0 max-h-0 overflow-hidden transition-all duration-200 group-hover:opacity-100 group-hover:max-h-40">{p.desc}</p>
            <div className="mt-4 text-sm flex flex-wrap gap-2 opacity-0 max-h-0 overflow-hidden transition-all duration-200 group-hover:opacity-100 group-hover:max-h-24">
              <span className="rounded-brutal bg-coin-yellow px-2 py-1">{p.role}</span>
              <span className="rounded-brutal bg-lavender px-2 py-1">{p.stack}</span>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}


