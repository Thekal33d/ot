import { motion } from 'framer-motion'
import Section from './Section'

export default function Philosophy() {
  return (
    <Section id="philosophy" className="py-24">
      <motion.blockquote
        initial={{ scale: 0.98, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 120 }}
        className="rounded-brutal border-8 border-ink bg-coin-mint p-8 text-ink shadow-soft"
      >
        <p className="font-display text-4xl md:text-6xl font-black leading-tight">“I don’t wait for things to happen. I make them happen.”</p>
      </motion.blockquote>
    </Section>
  )
}


