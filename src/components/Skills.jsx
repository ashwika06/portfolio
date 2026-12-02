import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading.jsx'

const groups = [
  { title: 'Languages', items: ['Python', 'JavaScript (ES6+)', 'SQL'] },
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'Bootstrap', 'React.js', 'Next.js'] },
  { title: 'Backend', items: ['Node.js', 'Express.js'] },
  { title: 'Databases', items: ['MongoDB Atlas', 'MySQL', 'Supabase (PostgreSQL)', 'SQL*Plus'] },
  {
    title: 'Cloud & Tools',
    items: ['Netlify', 'Vercel', 'Render', 'Git', 'GitHub', 'VS Code', 'Postman', 'Figma', 'Chrome DevTools'],
  },
  {
    title: 'Core Concepts',
    items: ['Data Structures & Algorithms', 'DBMS', 'REST APIs', 'JWT Authentication', 'Responsive Web Design'],
  },
]

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6 max-w-6xl mx-auto">
      <SectionHeading eyebrow="02 — Toolkit" title="Skills & Technologies" />
      <motion.div
        variants={gridVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {groups.map((g) => (
          <motion.div
            key={g.title}
            variants={cardVariants}
            whileHover={{ y: -6, borderColor: 'rgba(255,138,61,0.4)' }}
            className="cursor-pointer glass rounded-2xl p-6 transition-colors"
          >
            <h3 className="font-display text-lg text-flare mb-4">{g.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((it) => (
                <li
                  key={it}
                  className="text-xs sm:text-sm bg-mist/5 border border-mist/10 rounded-full px-3 py-1.5 text-mist/80 font-['Syne']"
                >
                  {it}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}