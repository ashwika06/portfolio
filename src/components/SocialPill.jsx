import { motion } from 'framer-motion'

export default function SocialPill({ href, icon: Icon, label }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial="rest"
      whileHover="hover"
      animate="rest"
      className="cursor-pointer group flex items-center h-12 rounded-full glass overflow-hidden"
      style={{ paddingLeft: 14, paddingRight: 14 }}
      variants={{
        rest: { width: 48 },
        hover: { width: label === 'LinkedIn' ? 150 : 140 },
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
    >
      <span className="flex items-center justify-center shrink-0 text-mist/90 group-hover:text-flare transition-colors" style={{ width: 20, height: 20 }}>
        <Icon size={20} />
      </span>
      <motion.span
        variants={{
          rest: { opacity: 0, x: -6 },
          hover: { opacity: 1, x: 0 },
        }}
        transition={{ duration: 0.2 }}
        className="ml-2 whitespace-nowrap text-sm font-medium text-mist/90"
      >
        {label}
      </motion.span>
    </motion.a>
  )
}
