import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading.jsx'

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6 max-w-4xl mx-auto">
      <SectionHeading eyebrow="01 — About" title="A little about me" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="glass rounded-3xl p-8 sm:p-12 shadow-glass"
      >
        <p className="text-lg sm:text-xl leading-relaxed text-mist/85 font-light">
          I'm an Information Technology undergraduate at{' '}
          <span className="text-flare font-medium">Vellore Institute of Technology</span>,
          part of the 2024–2028 batch, currently holding a{' '}
          <span className="text-gold font-medium">CGPA of 8.51</span>. My academic path has
          been paired with a hands-on love for building things on the web — from crafting
          intuitive interfaces to architecting the systems that power them.
        </p>
        <p className="mt-6 text-lg sm:text-xl leading-relaxed text-mist/85 font-light">
          I spend most of my time deep in modern full-stack development, working across{' '}
          <span className="text-flare font-medium">Node.js</span>,{' '}
          <span className="text-flare font-medium">Express</span>, and{' '}
          <span className="text-flare font-medium">MongoDB</span> to turn ideas into
          applications that feel as good to use as they are engineered underneath.
        </p>
      </motion.div>
    </section>
  )
}
