import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Button } from '../components/common/Button'
import { SectionShell } from '../components/common/SectionShell'
import { SocialButtons } from '../components/common/SocialButtons'
import { MorphPanel } from '../components/transitions/MorphPanel'
import { MorphText } from '../components/transitions/MorphText'
import { CONTACT_DATA } from '../data/portfolioData'
import { PROFILE } from '../data/profile'

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!name.trim()) next.name = 'Please enter your name.'
    if (!email.trim()) next.email = 'Please enter your email address.'
    else if (!EMAIL_PATTERN.test(email.trim())) next.email = 'Please enter a valid email address.'
    if (!subject.trim()) next.subject = 'Please enter a subject.'
    if (message.trim().length < 10) next.message = 'Please enter a message (at least 10 characters).'
    return next
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage(null)
      return
    }

    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body)}`
    window.location.assign(mailtoUrl)
    setStatusMessage(
      `Your email client has been opened with a pre-filled message to ${PROFILE.email} (no backend email server is configured on this static site).`,
    )
  }

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-(--glass-border) bg-(--glass) px-3.5 py-2.5 text-sm text-fg placeholder:text-muted/65 focus:border-accent focus:outline-none'

  return (
    <SectionShell
      id="contact"
      title={CONTACT_DATA.heading}
      allowScroll
    >
      <p className="mx-auto mt-3 max-w-2xl text-sm text-muted sm:text-base">
      </p>

      <div className="mx-auto mt-5 max-w-3xl text-left">
        {/* Contact & social strip */}
        <MorphText
          order={0}
          className="mb-5 flex flex-col items-center gap-4 py-1"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-fg/90">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2.5 transition-colors hover:text-accent"
            >
              <span className="flex size-9 items-center justify-center rounded-xl border border-(--glass-border) bg-accent-soft text-accent">
                <Mail aria-hidden className="size-4" />
              </span>
              <span>{PROFILE.email}</span>
            </a>

            <span className="inline-flex items-center gap-2.5 text-muted">
              <span className="flex size-9 items-center justify-center rounded-xl border border-(--glass-border) bg-accent-soft text-accent">
                <MapPin aria-hidden className="size-4" />
              </span>
              <span>{PROFILE.location}</span>
            </span>

            <a
              href={`tel:${PROFILE.phone}`}
              className="inline-flex items-center gap-2.5 transition-colors hover:text-accent"
            >
              <span className="flex size-9 items-center justify-center rounded-xl border border-(--glass-border) bg-accent-soft text-accent">
                <Phone aria-hidden className="size-4" />
              </span>
              <span>{PROFILE.phone}</span>
            </a>

            
          </div>

          <div className="shrink-0">
            <SocialButtons />
          </div>
        </MorphText>

        {/* Validated mailto contact form */}
        <MorphPanel index={0}>
          <h2 className="font-display text-2xl font-bold text-fg">Send a Message</h2>
          <p className="mt-1 text-xs text-muted">
            Validates your message and opens your default email app to send directly.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="text-xs font-medium text-fg/90">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className={inputClass}
                />
                {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="text-xs font-medium text-fg/90">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className={inputClass}
                />
                {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="text-xs font-medium text-fg/90">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Internship opportunity / Project inquiry"
                aria-invalid={Boolean(errors.subject)}
                className={inputClass}
              />
              {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="contact-message" className="text-xs font-medium text-fg/90">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                aria-invalid={Boolean(errors.message)}
                className={`${inputClass} resize-none`}
              />
              {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <Button type="submit">
                <Send aria-hidden className="size-4" />
                Send Message
              </Button>
            </div>

            {statusMessage && (
              <p
                role="status"
                className="rounded-xl border border-(--glass-border) bg-accent-soft px-3.5 py-2.5 text-xs leading-relaxed text-fg"
              >
                {statusMessage}
              </p>
            )}
          </form>
        </MorphPanel>
      </div>
    </SectionShell>
  )
}
