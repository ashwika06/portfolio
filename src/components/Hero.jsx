import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiArrowDown } from 'react-icons/fi'
import SocialPill from './SocialPill.jsx'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14, delayChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center"
    >
      <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
        <motion.p
          variants={item}
          className="mb-5 font-mono text-xs tracking-[0.35em] uppercase text-gold/80"
        >
          Welcome to my corner of the web
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display text-[15vw] sm:text-7xl md:text-8xl leading-[0.95] font-medium text-mist"
        >
          Ashwika G
        </motion.h1>

        <motion.p variants={item} className="mt-6 text-base sm:text-lg text-mist/75 font-medium">
          B.Tech IT Student at Vellore Institute of Technology
          <span className="mx-2 text-flare">·</span>
          Building Full-Stack Web Applications
        </motion.p>

        <motion.p
          variants={item}
          className="mt-5 max-w-xl mx-auto text-sm sm:text-base italic font-display text-mist/60"
        >
          "Designing smooth, user-centric web applications and engineering the future, one
          elegant solution at a time."
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href="#projects"
            whileHover={{ y: -3, boxShadow: '0 12px 30px rgba(255,138,61,0.25)' }}
            whileTap={{ scale: 0.96 }}
            className="cursor-pointer glass-strong rounded-full px-7 py-3 text-sm font-semibold tracking-wide text-mist"
          >
            Explore Projects
          </motion.a>
          <motion.a
            href="/Ashwika_G_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3, boxShadow: '0 12px 30px rgba(246,196,83,0.2)' }}
            whileTap={{ scale: 0.96 }}
            className="cursor-pointer glass rounded-full px-7 py-3 text-sm font-semibold tracking-wide text-mist/90"
          >
            Resume
          </motion.a>
        </motion.div>

        <motion.div variants={item} className="mt-9 flex items-center justify-center gap-4">
          <SocialPill href="https://github.com/ashwika06" icon={FiGithub} label="GitHub" />
          <SocialPill
            href="https://www.linkedin.com/in/ashwika-garla/"
            icon={FiLinkedin}
            label="LinkedIn"
          />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-9 flex flex-col items-center gap-2 text-mist/40"
      >
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <FiArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  )
}
