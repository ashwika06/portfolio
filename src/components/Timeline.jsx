import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading.jsx'

const events = [
  {
    year: '2022',
    tag: 'Education',
    title: 'Class X — BGS National Public School',
    desc: 'Scored 79.5%.',
  },
  {
    year: '2024',
    tag: 'Education',
    title: 'Class XII — Accord Senior Secondary School',
    desc: 'Scored 83.2%.',
  },
  {
    year: '2024 – Present',
    tag: 'Education',
    title: 'B.Tech Information Technology, VIT Vellore',
    desc: 'Currently pursuing IT with an 8.51 CGPA, expected graduation 2028.',
  },
  {
    year: '2025',
    tag: 'Project',
    title: 'VIT GPA/CGPA Calculator',
    desc: 'Developed a web-based calculator app specifically for university students.',
  },
  {
    year: '2025',
    tag: 'Project',
    title: 'Friendship Network Analyzer',
    desc: 'Built an application to analyze and visualize connection adjacency lists.',
  },
  {
    year: '2025',
    tag: 'Hackathon',
    title: 'MedSync — Hackathon Project',
    desc: 'Led frontend development and deployment integration for an AI-powered medical report analysis platform. CodeCortex Hackathon Finalist, Gravitas 2025.',
  },
  {
    year: '2025',
    tag: 'Certification',
    title: 'Advanced Generative AI Certification',
    desc: 'IBM SkillsBuild.',
  },
  {
    year: '2026',
    tag: 'Hackathon',
    title: 'WINS-AID Hackathon — 2nd Place',
    desc: 'Secured 2nd place at the WINS-AID Hackathon.',
  },
  {
    year: 'Aug 1, 2026',
    tag: 'Project',
    title: 'Cinevia',
    desc: 'Built a responsive movie matching web app with Welcome, Lobby, and Dashboard screens, deployed on Vercel and Render.',
  },
  {
    year: 'Nov 2026',
    tag: 'Project',
    title: 'Naviraa Studio',
    desc: 'Built the website for a Bengaluru podcast and video studio: slot booking, admin dashboard, and an AI chat assistant on Next.js and Supabase.',
  },
]

const tagColor = {
  Education: 'text-gold border-gold/40',
  Project: 'text-flare border-flare/40',
  Hackathon: 'text-ember border-ember/40',
  Certification: 'text-mist border-mist/30',
}

export default function Timeline() {
  return (
    <section id="journey" className="relative py-28 px-6 max-w-4xl mx-auto">
      <SectionHeading eyebrow="04 — Journey" title="Timeline" />
      <div className="relative pl-8 sm:pl-10">
        <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-flare/60 via-mist/15 to-transparent" />
        <div className="flex flex-col gap-10">
          {events.map((e, i) => (
            <motion.div
              key={e.title}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <span className="absolute -left-8 sm:-left-10 top-1.5 h-3.5 w-3.5 rounded-full bg-flare shadow-glow ring-4 ring-void" />
              <div className="glass rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="font-mono text-xs text-mist/50">{e.year}</span>
                  <span
                    className={`text-[10px] font-mono uppercase tracking-wide border rounded-full px-2.5 py-1 ${tagColor[e.tag]}`}
                  >
                    {e.tag}
                  </span>
                </div>
                <h3 className="font-display text-lg text-mist mb-1.5">{e.title}</h3>
                <p className="text-sm text-mist/65 leading-relaxed font-['Syne']">{e.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}