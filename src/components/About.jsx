import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading.jsx'

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6 max-w-5xl mx-auto">
      <SectionHeading eyebrow="01 — About" title="Engineering the whole experience." />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="glass rounded-3xl p-8 sm:p-12 shadow-glass"
      >
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* Main Narrative Column */}
          <div className="lg:w-2/3 space-y-6 text-lg sm:text-xl leading-relaxed text-gray-300 font-light">
            <p>
              I build applications that prioritize the user experience just as much as the underlying architecture. From creating an offline-first macro tracker to designing progressive web apps for wellness, I love the challenge of taking a complex problem and turning it into a seamless, intuitive interface. For me, it's not just about writing code that compiles; it's about building solutions that people actually want to interact with.
            </p>
            <p>
              I'm currently an Information Technology undergraduate at <span className="text-purple-400 font-medium">Vellore Institute of Technology</span>, maintaining an <span className="text-orange-400 font-medium">8.51 CGPA</span>. When I'm not in lectures, I'm usually deep in modern full-stack development. I naturally gravitate towards the intersection of frontend design and backend logic—whether that means integrating a sleek React interface with a robust Node.js backend, or managing smooth cloud deployments under the pressure of a fast-paced hackathon.
            </p>
            <p>
              Ultimately, I keep coming back to software engineering because it allows me to build tangible, impactful solutions. Whether it's architecting a complex movie-matching platform or developing tools to help university students track their academic progress, the goal is always the same: engineering systems that feel as good to use as they are structured underneath.
            </p>
          </div>

          {/* Side Stats Column */}
          <div className="lg:w-1/3 flex flex-col gap-8 lg:border-l lg:border-white/10 lg:pl-12">
            <div>
              <h3 className="text-sm tracking-widest text-gray-500 uppercase mb-2">CGPA</h3>
              <p className="text-xl text-white font-medium">8.51 / 10.0</p>
            </div>
            <div>
              <h3 className="text-sm tracking-widest text-gray-500 uppercase mb-2">Graduating</h3>
              <p className="text-xl text-white font-medium">2028</p>
            </div>
            <div>
              <h3 className="text-sm tracking-widest text-gray-500 uppercase mb-2">Based in</h3>
              <p className="text-xl text-white font-medium">Vellore, India</p>
            </div>
            <div>
              <h3 className="text-sm tracking-widest text-gray-500 uppercase mb-2">Certified in</h3>
              <p className="text-xl text-white font-medium">Generative AI (IBM)</p>
            </div>
          </div>
          
        </div>
      </motion.div>
    </section>
  )
}