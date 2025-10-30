import { motion } from 'framer-motion'
import Section from './Section'

export default function Skills() {
  const items = ['React', 'NestJS', 'Solidity', 'Web3', 'UI/UX', 'Teaching', 'Community', 'TypeScript']
  return (
    <Section id="skills" className="py-16 md:py-24">
      <h2 className="font-display text-3xl md:text-4xl font-black">Core Skills</h2>
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
        {items.map((skill) => (
          <motion.div key={skill} whileHover={{ y: -4, rotate: -1 }} className="group rounded-brutal border-4 border-ink bg-lavender p-4 text-ink shadow-soft">
            <div className="text-xl font-extrabold">{skill}</div>
            <div className="mt-2 h-2 w-full bg-ink/20">
              <div className="h-2 bg-coin-mint group-hover:bg-coin-yellow transition-all w-3/4" />
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}


