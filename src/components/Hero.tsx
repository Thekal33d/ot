import { motion } from 'framer-motion'
import Section from './Section'

export default function Hero() {
  return (
    <header className="relative overflow-hidden border-b-8 border-ink bg-lavender text-ink">
      <Section id="home" className="py-20 md:py-28">
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 120 }}
          className="font-display text-5xl md:text-7xl font-black tracking-tight drop-shadow-xl"
        >
          OT / Otaiki
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mt-4 inline-block rounded-brutal bg-coin-yellow px-4 py-2 text-ink text-lg md:text-xl shadow-soft"
        >
          Codes for fun. Builds with purpose.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6 max-w-2xl text-ink/90 md:text-lg"
        >
          I build things that work. I make ideas real. I create for the web — and for fun.
        </motion.p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#projects" className="magnetic rounded-brutal bg-ink px-5 py-3 text-paper shadow-soft transition hover:translate-y-0.5 hover:shadow-glow">
            View Projects
          </a>
          <a href="#contact" className="magnetic rounded-brutal bg-coin-mint px-5 py-3 text-ink shadow-soft transition hover:translate-y-0.5 hover:shadow-glow">
            Let’s build
          </a>
        </div>
      </Section>
    </header>
  )
}


