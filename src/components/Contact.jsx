import { useState } from 'react'
import { Mail, Phone, Send } from 'lucide-react'
import { Linkedin } from './BrandIcons'
import { profile } from '../data/portfolioData'
import Reveal from './Reveal'

const empty = { name: '', email: '', subject: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Please enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Please add a short subject.'
  if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
  return e
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

const inputClass =
  'w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm outline-none transition placeholder:text-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/10 aria-[invalid=true]:border-red-400'

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const onChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors((er) => ({ ...er, [e.target.name]: undefined }))
  }

  // No backend: validated messages open the visitor's email app, addressed to the email in the resume.
  const onSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return
    const body = `${values.message}\n\n— ${values.name} (${values.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
    setValues(empty)
  }

  const details = [
    { Icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { Icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, '')}` },
    profile.linkedin && { Icon: Linkedin, label: 'LinkedIn', href: profile.linkedin, external: true },
  ].filter(Boolean)

  return (
    <section id="contact" className="section border-t border-line bg-surface">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="section-title">Have a Project in Mind? Let&apos;s Build Something Great.</h2>
          <p className="mt-4 max-w-md text-muted">
            Open to remote roles, international clients and collaborations. Send a message and I&apos;ll get back to you.
          </p>
          <ul className="mt-8 space-y-3">
            {details.map(({ Icon, label, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex items-center gap-3 text-sm font-medium transition hover:text-accent"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="card space-y-4 p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Name" error={errors.name}>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  onChange={onChange}
                  className={inputClass}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
              </Field>
              <Field id="email" label="Email" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={onChange}
                  className={inputClass}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
              </Field>
            </div>
            <Field id="subject" label="Subject" error={errors.subject}>
              <input
                id="subject"
                name="subject"
                value={values.subject}
                onChange={onChange}
                className={inputClass}
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? 'subject-error' : undefined}
              />
            </Field>
            <Field id="message" label="Message" error={errors.message}>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={values.message}
                onChange={onChange}
                className={inputClass}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
            </Field>
            <button type="submit" className="btn-primary w-full sm:w-auto">
              Let&apos;s Connect <Send size={15} aria-hidden="true" />
            </button>
            {sent && (
              <p role="status" className="text-sm text-emerald-600">
                Thanks! Your email app should open with the message ready to send.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
