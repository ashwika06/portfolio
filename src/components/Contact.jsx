import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading.jsx'

const EMAIL = 'ashwikagarla06@gmail.com'
// Free key from https://web3forms.com, set as VITE_WEB3FORMS_KEY in .env.local and on Vercel.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (WEB3FORMS_KEY) {
      setStatus('sending')
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `Portfolio inquiry from ${form.name || 'a visitor'}`,
            from_name: 'Portfolio contact form',
            name: form.name,
            email: form.email,
            replyto: form.email,
            message: form.message,
          }),
        })
        const data = await res.json()
        if (!data.success) throw new Error(data.message)
        setStatus('sent')
        setForm({ name: '', email: '', message: '' })
      } catch {
        setStatus('error')
      }
      return
    }
    // No key configured: fall back to opening the visitor's mail app.
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`
    )
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }

  const fields = [
    { name: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
  ]

  return (
    <section id="contact" className="relative py-28 px-6 max-w-2xl mx-auto">
      <SectionHeading eyebrow="05 — Contact" title="Let's build something" align="center" />
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="glass-strong rounded-3xl p-8 sm:p-10 shadow-glass flex flex-col gap-5"
      >
        {fields.map((f) => (
          <div key={f.name} className="flex flex-col gap-2">
            <label htmlFor={f.name} className="text-xs font-mono uppercase tracking-wide text-mist/50">
              {f.label}
            </label>
            <input
              id={f.name}
              name={f.name}
              type={f.type}
              required
              value={form[f.name]}
              onChange={handleChange}
              placeholder={f.placeholder}
              className="cursor-pointer bg-mist/5 border border-mist/15 rounded-xl px-4 py-3 text-sm text-mist placeholder:text-mist/30 outline-none focus:border-flare/60 transition-colors"
            />
          </div>
        ))}
        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="text-xs font-mono uppercase tracking-wide text-mist/50">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={form.message}
            onChange={handleChange}
            placeholder="What's on your mind?"
            className="cursor-pointer bg-mist/5 border border-mist/15 rounded-xl px-4 py-3 text-sm text-mist placeholder:text-mist/30 outline-none focus:border-flare/60 transition-colors resize-none"
          />
        </div>
        <motion.button
          type="submit"
          disabled={status === 'sending'}
          whileHover={{ y: -3, boxShadow: '0 12px 30px rgba(255,138,61,0.25)' }}
          whileTap={{ scale: 0.97 }}
          className="cursor-pointer mt-2 glass rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide text-mist self-start"
        >
          {status === 'sending'
            ? 'Sending…'
            : status === 'sent'
              ? 'Message sent ✓'
              : status === 'error'
                ? 'Failed, try again'
                : 'Send Message'}
        </motion.button>
      </motion.form>
    </section>
  )
}
