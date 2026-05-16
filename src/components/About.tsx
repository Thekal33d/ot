import { motion } from "framer-motion";
import Section from "./Section";
import logo from "../assets/logo.jpeg";
export default function About() {
    return (
        <Section id="about" className="py-16 md:py-24">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <div
                        className="h-40 w-40 rounded-brutal bg-ink shadow-soft overflow-hidden"
                        aria-hidden
                    >
                        <img
                            src={logo}
                            alt="OT / Otaiki"
                            className="h-full w-full object-cover"
                        />
                    </div>
                </motion.div>
                <motion.div
                    className="md:col-span-2"
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <h2 className="font-display text-3xl md:text-4xl font-black">
                        About OT
                    </h2>
                    <p className="mt-4 text-paper/90 leading-relaxed">
                        Full-stack Web3 engineer with a track record of shipping
                        production dApps, winning competitive hackathons, and
                        leading blockchain education programmes across Nigeria.
                        Core strengths span smart contract engineering (Solidity,
                        Cairo), frontend architecture (React/Next.js), and deep
                        protocol integration across EVM, Starknet, Celo, Somnia,
                        and Base.
                    </p>
                    <p className="mt-4 text-paper/90 leading-relaxed">
                        I build complete products — from contract design to
                        pixel-level UI — and have independently designed and
                        deployed competitive on-chain games, prediction markets,
                        and AI-powered platforms from zero to mainnet.
                    </p>
                    <p className="mt-4 text-paper/90 leading-relaxed font-semibold">
                        Top 0.1% contributor on OnlyDust — ranked 67th globally
                        across thousands of Web3 open source developers.
                        Maintains two active Web3 open source projects.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3 text-sm">
                        <a
                            className="rounded-brutal bg-coin-yellow text-ink px-3 py-2 shadow-soft"
                            href="mailto:otaikisadiq2804@gmail.com"
                        >
                            otaikisadiq2804@gmail.com
                        </a>
                        <a
                            className="rounded-brutal bg-lavender text-ink px-3 py-2 shadow-soft"
                            href="https://x.com/otaikisadiq"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Twitter / X
                        </a>
                        <a
                            className="rounded-brutal bg-lavender text-ink px-3 py-2 shadow-soft"
                            href="https://linkedin.com/in/abdulsamad-sadiq"
                            target="_blank"
                            rel="noreferrer"
                        >
                            LinkedIn
                        </a>
                        <a
                            className="rounded-brutal bg-lavender text-ink px-3 py-2 shadow-soft"
                            href="https://github.com/Otaiki1"
                            target="_blank"
                            rel="noreferrer"
                        >
                            GitHub
                        </a>
                        <a
                            className="rounded-brutal bg-lavender text-ink px-3 py-2 shadow-soft"
                            href="https://medium.com/@OT41K1"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Medium
                        </a>
                        <a
                            className="rounded-brutal bg-lavender text-ink px-3 py-2 shadow-soft"
                            href="https://ot41k1.hashnode.dev"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Hashnode
                        </a>
                    </div>
                </motion.div>
            </div>
        </Section>
    );
}
