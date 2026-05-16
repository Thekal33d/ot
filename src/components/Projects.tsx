import { motion } from 'framer-motion'
import Section from './Section'

const data = [
  {
    title: 'Blokaz',
    tagline: 'Competitive on-chain block puzzle game',
    desc: 'Players place tetromino-style pieces on a 9×9 grid, clear rows and columns to score, and compete for weekly stablecoin prizes (USDC/USDT/USDm). Every game session is verified and recorded on-chain. Features Classic Mode with epoch-based leaderboard, Tournament Mode with automated prize distribution, MiniPay integration, and Web3Auth social login.',
    stack: 'Solidity, Celo, React, Next.js, wagmi, viem, Web3Auth, Tailwind CSS',
    role: 'Sole Design Engineer',
    status: 'Live on Celo Mainnet',
  },
  {
    title: 'BitDrum',
    tagline: 'Decentralised BTC price direction market',
    desc: 'Users stake native STT on whether BTC/USD will finish higher or lower in 1-min or 5-min windows. Protocol-owned vault matches every user stake; settlement is automated and permissionless. Built solo: smart contracts, Node.js keeper, PostgreSQL indexer, Express/WebSocket gateway, FastAPI AI signal agent, and full Next.js frontend.',
    stack: 'Solidity, Somnia EVM, Next.js, TypeScript, Node.js, viem, PostgreSQL, Express, WebSocket, FastAPI, OpenAI API, Tailwind CSS',
    role: 'Sole Design Engineer',
    status: 'Somnia Shannon Testnet',
  },
  {
    title: 'Uzoza',
    tagline: 'AI-powered facial aesthetics analysis',
    desc: 'Users upload a portrait; Gemini 2.5 Vision AI scores it across 7 dimensions (symmetry, golden ratio, bone structure, harmony, skin quality, dimorphism, averageness) returning a global percentile ranking. Users can mint their score as a permanent ERC-721 NFT on Base L2. Tiered access with Stripe subscriptions.',
    stack: 'Next.js 16, TypeScript, Gemini API (2.5 Flash), Supabase, Stripe, Base L2, Solidity (ERC-721), wagmi, viem, RainbowKit, Tailwind CSS 4',
    role: 'Sole Design Engineer',
    status: 'Phase 3 Complete · Base L2',
  },
  {
    title: 'Tweetle',
    tagline: 'Decentralised on-chain word game',
    desc: 'Built and shipped Tweetle to mainnet as core frontend engineer during the Telegram Accelerator Programme. Architected the complete frontend, built the Telegram Mini App, integrated all smart contract gameplay logic, API services, and wallet/token reward systems end-to-end.',
    stack: 'React, Solidity, wagmi, Telegram Mini App SDK',
    role: 'Core Frontend Engineer',
    status: 'Live on Mainnet',
  },
  {
    title: 'Token Wordle',
    tagline: 'Puzzle game rewarding players with stakable tokens',
    desc: 'Puzzle game rewarding players with stakable tokens. Won Top-Quality Prize at Chainlink Spring 2023 Hackathon.',
    stack: 'React, Solidity, Ethers, Hardhat, Chainlink',
    role: 'Full‑stack Dev',
    status: '',
  },
  {
    title: 'Soul‑send',
    tagline: 'Cures crypto payment anxiety using Masa Soulnames',
    desc: 'Cures crypto payment anxiety by letting users send funds to human-readable Masa Soulnames instead of raw addresses. Won Masa × Celo Hackathon Prize Pool.',
    stack: 'React, Solidity, Ethers, Masa SDK, Hardhat',
    role: 'Smart Contracts + Frontend',
    status: '',
  },
  {
    title: 'Deffle',
    tagline: 'Decentralized lottery creation system',
    desc: 'Decentralized lottery creation system powered by Chainlink VRF for verifiable randomness.',
    stack: 'Solidity, Ethers, React, Tailwind, Chainlink, Next.js',
    role: 'Contracts + Frontend',
    status: '',
  },
  {
    title: 'NFT Marketplace',
    tagline: 'Mint and trade NFTs with IPFS storage',
    desc: 'Full-featured NFT marketplace with IPFS-backed storage, minting, listing, and trading.',
    stack: 'Solidity, IPFS, React, Ethers, Bootstrap',
    role: 'Contracts + Integration',
    status: '',
  },
]

export default function Projects() {
  return (
    <Section id="projects" className="py-16 md:py-24">
      <h2 className="font-display text-3xl md:text-4xl font-black">Projects</h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {data.map((p) => (
          <motion.article key={p.title} whileHover={{ y: -6 }} className="group relative overflow-hidden rounded-brutal border-4 border-ink bg-paper text-ink p-5 shadow-soft">
            <h3 className="font-display text-2xl font-black">{p.title}</h3>
            <p className="text-sm text-ink/60 font-semibold mt-0.5">{p.tagline}</p>
            {p.status && <span className="mt-2 inline-block rounded-brutal bg-coin-mint/30 border-2 border-ink px-2 py-0.5 text-xs font-bold">{p.status}</span>}
            <p className="mt-2 text-ink/80 opacity-0 max-h-0 overflow-hidden transition-all duration-200 group-hover:opacity-100 group-hover:max-h-48">{p.desc}</p>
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


