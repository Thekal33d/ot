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
                        I'm a blockchain developer and educator with hands‑on
                        experience shipping dApps to mainnet, leading technical
                        teams, and growing developer communities. My strengths
                        span smart contract engineering, frontend architecture,
                        and protocol integrations—always with a focus on secure,
                        scalable Web3 apps.
                    </p>
                    <p className="mt-4 text-paper/90 leading-relaxed">
                        Beyond development, I run workshops and bootcamps on
                        smart contracts, The Graph, and L2s like Starknet. I’ve
                        spoken at Devcon satellite events, GitHub onboarding
                        meetups, and helped introduce projects like Linera to
                        the Nigerian tech ecosystem. I thrive in open‑source,
                        collaborative spaces and ship with impact.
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
