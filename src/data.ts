export interface StatItem { k: string; v: string; u: string }
export interface Identity { handle: string; name: string; role: string; location: string; tz: string; status: string; statement: string; stats: StatItem[] }
export interface Link { label: string; val: string; ic: string }
export interface SkillItem { name: string; yrs: number; level: number }
export interface SkillGroup { group: string; items: SkillItem[] }
export interface ExperienceItem { from: string; to: string; title: string; org: string; tag: string; desc: string }
export interface Project { name: string; tag: string; desc: string; stack: string[]; stats: [string, string][]; status: 'live' | 'beta'; wide?: boolean }
export interface Award { yr: string; name: string; by: string }
export interface SpeakingItem { yr: string; name: string; by: string }
export interface EducationItem { h: string; s: string; p: string }
export interface CourseItem { h: string; s: string }
export interface OrgItem { h: string; s: string }

export const DATA = {
  identity: {
    handle: "otaiki",
    name: "OT / Otaiki",
    role: "Design Engineer × Web3 Programmer",
    location: "Minna, Nigeria",
    tz: "UTC+1 / WAT",
    status: "AVAILABLE FOR WORK",
    statement: "I build production dApps, ship competitive hackathon wins, and teach blockchain engineering across Nigeria. Frontend craft on top of deep protocol work — Solidity, Cairo — deployed to Ethereum, Starknet, Celo, Base, Somnia.",
    stats: [
      { k: "ONLYDUST RANK", v: "67", u: "/ GLOBAL" },
      { k: "OSS PROJECTS", v: "2", u: "ACTIVE" },
      { k: "HACKATHONS", v: "11", u: "WINS" },
      { k: "YEARS SHIPPING", v: "4", u: "+" },
    ],
  } satisfies Identity,
  links: [
    { label: "EMAIL",    val: "otaikisadiq2804@gmail.com", ic: "@" },
    { label: "TWITTER",  val: "@otaikisadiq",   ic: "x" },
    { label: "GITHUB",   val: "Otaiki1",         ic: "</>" },
    { label: "LINKEDIN", val: "abdulsamad-sadiq",ic: "in" },
    { label: "MEDIUM",   val: "@OT41K1",         ic: "¶" },
    { label: "HASHNODE", val: "ot41k1.hashnode.dev", ic: "#" },
  ] satisfies Link[],
  skills: [
    { group: "LANGUAGES", items: [
      { name: "Solidity",   yrs: 4, level: 95 },
      { name: "TypeScript", yrs: 5, level: 92 },
      { name: "Cairo",      yrs: 2, level: 78 },
      { name: "JavaScript", yrs: 6, level: 96 },
      { name: "Python",     yrs: 3, level: 70 },
    ]},
    { group: "FRONTEND", items: [
      { name: "React",      yrs: 5, level: 95 },
      { name: "Next.js",    yrs: 4, level: 90 },
      { name: "Tailwind",   yrs: 4, level: 92 },
      { name: "wagmi/viem", yrs: 3, level: 88 },
      { name: "Ethers.js",  yrs: 4, level: 85 },
    ]},
    { group: "WEB3 / CHAINS", items: [
      { name: "EVM",          yrs: 4, level: 95 },
      { name: "Starknet",     yrs: 2, level: 80 },
      { name: "Celo",         yrs: 3, level: 78 },
      { name: "Base",         yrs: 2, level: 82 },
      { name: "IPFS / Graph", yrs: 3, level: 75 },
    ]},
    { group: "BACKEND & TOOLING", items: [
      { name: "Node.js / Express",  yrs: 5, level: 88 },
      { name: "FastAPI",            yrs: 2, level: 70 },
      { name: "PostgreSQL",         yrs: 4, level: 80 },
      { name: "Foundry / Hardhat",  yrs: 3, level: 90 },
      { name: "Github Actions",     yrs: 3, level: 78 },
    ]},
  ] satisfies SkillGroup[],
  experience: [
    { from: "04/2025", to: "Present", title: "Blockchain Bootcamp Lead Instructor", org: "CoLab", tag: "TEACHING / LEAD", desc: "Designing curriculum and leading instruction for the next cohort of West-African blockchain engineers." },
    { from: "09/2024", to: "Present", title: "Core Blockchain Frontend Developer", org: "Tweetle", tag: "PRODUCT / WEB3", desc: "Architecting the wallet, on-chain interactions, and game-economy frontend for a social on-chain word game." },
    { from: "01/2024", to: "11/2024", title: "Web3 Frontend / Smart Contract Core Dev", org: "Looop", tag: "FULL STACK", desc: "Designed contracts and shipped end-to-end UX for a creator-economy protocol — payouts, royalties, embedded wallets." },
    { from: "05/2023", to: "Present", title: "Open Source Web3 Developer", org: "Multiple Protocols", tag: "OSS", desc: "Top contributor on OnlyDust (#67 global). Maintainer on two active Web3 repos." },
    { from: "02/2023", to: "Present", title: "Blockchain Tutor", org: "BlockheaderWeb3", tag: "EDUCATION", desc: "1:1 and cohort-based mentorship — Solidity, Cairo, frontend ↔ contract integration patterns." },
  ] satisfies ExperienceItem[],
  projects: [
    { name: "BitDrum", tag: "DECENTRALIZED BTC PRICE PREDICTION MARKET", desc: "Real-time prediction market on Bitcoin price action. Somnia EVM — keeper-fed oracle, vault-backed liquidity, automated settlement.", stack: ["Somnia EVM","Solidity","Next.js","Node.js"], stats: [["VAULTS","Active"],["USERS","Live"]], status: "live", wide: true },
    { name: "Blokaz", tag: "ON-CHAIN BLOCK PUZZLE GAME", desc: "Competitive on-chain puzzle game on Celo. Weekly stablecoin leaderboard. MiniPay + Web3Auth integration.", stack: ["Celo","Solidity","React"], stats: [["NETWORK","Celo Mainnet"]], status: "live" },
    { name: "Uzoza", tag: "AI-POWERED FACIAL AESTHETICS ANALYSIS", desc: "Computer-vision scoring with a Next.js + Base wallet front. Gemini 2.5 Flash, 7-dimension scoring, ERC-721 NFT minting.", stack: ["Base","Next.js","Gemini API"], stats: [["PHASE","3 Complete"]], status: "beta" },
    { name: "Tweetle", tag: "DECENTRALIZED ON-CHAIN WORD GAME", desc: "Social on-chain Wordle with token rewards. Telegram Mini App + mainnet wallet integration.", stack: ["React","Solidity","wagmi","Telegram"], stats: [["STATUS","Mainnet"]], status: "live" },
    { name: "Token Wordle", tag: "PUZZLE GAME REWARDING STAKABLE TOKENS", desc: "Stake-to-play wordle clone with ERC-20 emissions and weekly prize pools.", stack: ["Celo","Solidity"], stats: [["PRIZE","$3K"]], status: "live" },
    { name: "Soul-send", tag: "MASA-BACKED CRYPTO PAYMENT W/ ANONYMITY", desc: "Send crypto to human-readable Masa Soulnames. Won Masa × Celo Hackathon Prize Pool.", stack: ["Masa","Solidity"], stats: [], status: "live" },
    { name: "Deffio", tag: "DECENTRALIZED LOTTERY CREATION SYSTEM", desc: "Composable lottery contracts powered by Chainlink VRF for verifiable randomness.", stack: ["Solidity","Chainlink VRF"], stats: [], status: "live" },
    { name: "NFT Marketplace", tag: "MINT & TRADE NFTS WITH IPFS STORAGE", desc: "Open-edition mints, IPFS pinning, secondary trades — clean, gas-tight.", stack: ["IPFS","Solidity","React"], stats: [], status: "live" },
  ] satisfies Project[],
  awards: [
    { yr: "11/2025", name: "ETHGlobal — Best Use of Symbiotic Relay SDK (5th) + EVVM Chain (3rd)", by: "ETHGlobal" },
    { yr: "09/2023", name: "Grand Prize — ConsenSys NAVH Hackathon (400+ participants)", by: "ConsenSys" },
    { yr: "03/2023", name: "Runner-up — JP Morgan × Onyx Digital Identity Hackathon", by: "JP Morgan × Onyx" },
    { yr: "06/2023", name: "Chainlink Spring — Top-Quality Prize", by: "Chainlink" },
    { yr: "06/2023", name: "Masa × Celo — Prize Pool Winner", by: "Masa Finance × Celo" },
    { yr: "10/2022", name: "Winner — CoLab × DFS Kaduna (Bill & Melinda Gates Foundation)", by: "DFS Kaduna" },
    { yr: "09/2022", name: "Winner — Africa's Talking (Renewable Energy Track)", by: "Africa's Talking" },
    { yr: "07/2022", name: "1st Place — BlockheaderWeb3 × Filecoin Hackathon", by: "Filecoin × BlockheaderWeb3" },
  ] satisfies Award[],
  speaking: [
    { yr: "2024", name: "Devcon Thailand Recap — Satellite Events", by: "Bangkok, TH" },
  ] satisfies SpeakingItem[],
  education: [
    { h: "B.Tech, Telecommunication Engineering", s: "Federal University of Technology Minna — Second Class Upper", p: "Welfare director; facilitated trainings and workshops. Taught Python to members of the department." },
  ] satisfies EducationItem[],
  courses: [
    { h: "Smart Contract Auditing Bootcamp", s: "Guild Audits · 2024–present" },
    { h: "Data Alchemist Bootcamp",          s: "Covalent · 2023" },
    { h: "Bitcoin Protocol Development",     s: "Qala Africa · 2023" },
    { h: "React.js Essential Training",      s: "LinkedIn · 2022" },
    { h: "JavaScript Algorithms & DS",       s: "freeCodeCamp · 2022" },
    { h: "Blockchain Development School",    s: "BlockheaderWeb3 · 2022" },
  ] satisfies CourseItem[],
  orgs: [
    { h: "Microsoft ADC Students League",   s: "Member · 2023–present" },
    { h: "Filecoin Orbit / Crescendo Nigeria", s: "Volunteer · 2022–present" },
    { h: "BlockheaderWeb3",                 s: "Volunteer & Solidity Tutor · 2022–present" },
  ] satisfies OrgItem[],
};

export const ASCII_PORTRAIT = `
        ░░░░░░░░░░░░░░░░░░░░
      ░░▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒░░
    ░░▒▒▓▓▓▓▓▓██████▓▓▓▓▓▓▒▒▒▒░░
   ░░▒▒▓▓██▓▓░░░░░░░░░░▓▓██▓▓▒▒░░
  ░░▒▒██▓▓░░  ░░░░░░░░  ░░▓▓██▒▒░░
  ░░▓▓██░░  ░░░░░░░░░░░░  ░░██▓▓░░
  ░░██▓▓░░░░  ▓▓▓░░  ░▓▓▓ ░░▓▓██░░
  ░░██░░░░░░  ░░░░░░░░░░░░░░░░██░░
  ░░██░░░░░░░░  ▒▒░░░░▒▒  ░░░░██░░
   ░░██░░░░  ░░░░▓▓▓▓░░░░  ░░██░░
    ░░██░░░░░░░░▓▓▓▓▓▓░░░░░░██░░
     ░░██░░░░░░░░▓▓▓▓░░░░░░██░░
      ░░██▒▒░░░░░░░░░░░░▒▒██░░
        ░░████▒▒▒▒▒▒▒▒████░░
          ░░██████████████░░
        ░░████████████████░░
       ░░██████  ▓▓▓▓  ██████░░
       ▒▒████   ▓▓▓▓▓▓   ████▒▒
       ▓▓██    ▓▓▓▓▓▓▓▓    ██▓▓
       ██     ▓▓▓▓▓▓▓▓▓▓     ██`;
