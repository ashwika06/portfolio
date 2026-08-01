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
          
          <div className="lg:w-2/3 space-y-6 text-lg sm:text-xl leading-relaxed text-gray-300 font-['Syne']">
            <p>
              I'm still early in my software engineering journey, but I've already discovered that I love building things people can actually interact with. For me, the best way to learn isn't just reading documentation—it's jumping in, breaking things, and figuring out how to fix them. I enjoy the challenge of taking a complex idea and trying to turn it into an interface that just makes sense, even if it takes a lot of trial and error to get there.
            </p>
            <p>
              I'm an Information Technology undergraduate at <span className="text-purple-400 font-medium">Vellore Institute of Technology</span> (proudly keeping up an <span className="text-orange-400 font-medium">8.51 CGPA</span>!). When I'm not studying for lectures or working on class projects, I'm usually experimenting with web development. I spend most of my free time messing around with React, Node.js, and MongoDB, trying to find that perfect balance between how a site looks on the outside and how the data connects on the inside.
            </p>
            <p>
              Every project I take on is an excuse to learn something new. Whether I'm trying to figure out how to track macros offline, building a calculator app to help my classmates track their academic progress, or surviving a sleepless hackathon to deliver a working prototype by morning, I treat every build as a stepping stone. 
            </p>
            <p>
              Right now, my biggest goal is simply to absorb as much as I can. I'm excited to keep growing as a developer, dive into new tools, and eventually collaborate with people who can teach me how to write cleaner, better code. I'm just getting started, and I can't wait to see what I get to build next.
            </p>
          </div>

          <div className="lg:w-1/3 flex flex-col gap-8 lg:border-l lg:border-white/10 lg:pl-12">
            <div>
              <h3 className="text-sm tracking-widest text-gray-500 uppercase mb-2">CGPA</h3>
              <p className="text-xl text-white font-medium font-['Syne']">8.51 / 10.0</p>
            </div>
            <div>
              <h3 className="text-sm tracking-widest text-gray-500 uppercase mb-2">Graduating</h3>
              <p className="text-xl text-white font-medium font-['Syne']">2028</p>
            </div>
            <div>
              <h3 className="text-sm tracking-widest text-gray-500 uppercase mb-2">Based in</h3>
              <p className="text-xl text-white font-medium font-['Syne']">Vellore, India</p>
            </div>
            <div>
              <h3 className="text-sm tracking-widest text-gray-500 uppercase mb-2">Certified in</h3>
              <p className="text-xl text-white font-medium font-['Syne']">Generative AI (IBM)</p>
            </div>
          </div>
          
        </div>
      </motion.div>
    </section>
  )
}