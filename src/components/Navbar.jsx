import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#journey', label: 'Journey' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="cursor-pointer font-display text-lg text-mist">
          Ashwika<span className="text-flare">.</span>
        </a>
        <div
          className={`hidden sm:flex items-center gap-1 rounded-full px-2 py-2 transition-all duration-300 ${
            scrolled ? 'glass' : ''
          }`}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="cursor-pointer px-4 py-1.5 text-sm text-mist/70 hover:text-flare transition-colors rounded-full"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  )
}
