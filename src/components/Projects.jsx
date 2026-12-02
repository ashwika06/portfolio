import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading.jsx'

const projects = [
  {
    name: 'Naviraa Studio',
    desc: 'Built a full-stack website for a Bengaluru podcast and video studio with slot-based booking, an admin dashboard, and an AI chat assistant.',
    tags: ['Next.js', 'React', 'Supabase', 'PostgreSQL', 'Vercel'],
  },
  {
    name: 'MacroTracker',
    desc: 'Architected a full-stack macro tracking app with RESTful APIs, secure authentication, an offline-first Guest Mode, and Chart.js analytics dashboards.',
    tags: ['Node.js', 'Express', 'MongoDB Atlas', 'Chart.js'],
  },
  {
    name: 'Scientific Pranayama Tracker',
    desc: 'A Progressive Web Application featuring breathing session timers and visual progress tracking.',
    tags: ['PWA', 'Node.js', 'MongoDB Atlas', 'JWT', 'Netlify'],
  },
  {
    name: 'Cinevia',
    desc: 'Designed a responsive full-stack movie matching app with multi-screen workflows and cloud deployment pipelines.',
    tags: ['React', 'Node.js', 'Express', 'Vercel', 'Render'],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 px-6 max-w-6xl mx-auto">
      <SectionHeading eyebrow="03 — Work" title="Featured Projects" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8 }}
            className="cursor-pointer glass-strong rounded-3xl p-7 flex flex-col shadow-glass group"
          >
            <div className="h-1 w-10 rounded-full bg-gradient-to-r from-flare to-gold mb-6 group-hover:w-16 transition-all duration-300" />
            <h3 className="font-display text-2xl text-mist mb-3">{p.name}</h3>
            <p className="text-sm text-mist/70 leading-relaxed flex-1 font-['Syne']">{p.desc}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-mono uppercase tracking-wide bg-mist/5 border border-mist/10 rounded-full px-2.5 py-1 text-flare/90"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}