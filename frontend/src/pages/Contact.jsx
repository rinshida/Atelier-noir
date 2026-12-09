import { useState } from 'react'
import Seo from '../components/Seo'
import { seo } from '../data/seo'
import Button from '../components/Button'
import ImageSlot from '../components/ImageSlot'
import { apiPost } from '../utils/api'
import { site } from '../data/site'

const empty = { name: '', email: '', phone: '', subject: '', message: '', website: '' } // "website" is the hidden honeypot field
const inputClass = 'mt-2 w-full border border-border bg-transparent px-4 py-3 text-ink transition-colors focus:border-burgundy focus:outline-none aria-[invalid=true]:border-burgundy'

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [error, setError] = useState(null)

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))
  const fieldError = (name) => error?.details?.[name]?.[0]

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    setError(null)
    try {
      await apiPost('/contact', values)
      setValues(empty)
      setStatus('success')
    } catch (err) {
      setError(err)
      setStatus('error')
      // Send keyboard and screen-reader users to the first field that needs fixing
      const first = Object.keys(err.details || {})[0]
      if (first) requestAnimationFrame(() => document.querySelector(`[name="${first}"]`)?.focus())
    }
  }

  // One labelled input. Server-side messages for the field appear under it and are linked for screen readers.
  // This is a plain function (called as {field(...)}), NOT a component: a component defined inside another
  // component is re-created on every keystroke, which would make the input lose focus.
  const field = (name, label, { type = 'text', optional, ...rest } = {}) => (
    <label className="block text-sm">
      {label}{optional && <span className="text-muted"> (optional)</span>}
      <input
        name={name} type={type} value={values[name]} onChange={onChange} className={inputClass}
        aria-invalid={fieldError(name) ? 'true' : undefined} aria-describedby={fieldError(name) ? `${name}-error` : undefined} {...rest}
      />
      {fieldError(name) && <span id={`${name}-error`} className="mt-1 block text-burgundy">{fieldError(name)}</span>}
    </label>
  )

  return (
    <>
      <Seo {...seo.contact} />
      <section className="container-x section-y pt-40 md:pt-48">
        <h1 className="h-display">Contact</h1>
        <div className="mt-16 grid gap-16 md:grid-cols-12">
          <div className="md:col-span-7">
            {status === 'success' ? (
              <div role="status" className="border border-border p-8">
                <h2 className="font-display text-3xl font-light">Thank you.</h2>
                <p className="text-lead mt-3">Your message has been sent. We will get back to you soon.</p>
                <Button type="button" variant="outline" className="mt-6" onClick={() => setStatus('idle')}>Send another message</Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-6" aria-label="Contact form" noValidate>
                <div className="grid gap-6 sm:grid-cols-2">
                  {field('name', 'Name', { required: true, autoComplete: 'name' })}
                  {field('email', 'Email', { type: 'email', required: true, autoComplete: 'email' })}
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  {field('phone', 'Phone', { type: 'tel', optional: true, autoComplete: 'tel' })}
                  {field('subject', 'Subject', { required: true })}
                </div>
                <label className="block text-sm">
                  Message
                  <textarea
                    name="message" rows="6" required value={values.message} onChange={onChange} className={inputClass}
                    aria-invalid={fieldError('message') ? 'true' : undefined} aria-describedby={fieldError('message') ? 'message-error' : undefined}
                  />
                  {fieldError('message') && <span id="message-error" className="mt-1 block text-burgundy">{fieldError('message')}</span>}
                </label>

                {/* Honeypot: hidden from people and screen readers. Bots fill it in, and the server then ignores the message. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} /></label>
                </div>

                <Button type="submit" disabled={status === 'sending'} className="disabled:opacity-60">
                  {status === 'sending' ? 'Sending...' : 'Send message'}
                </Button>
                {status === 'error' && <p role="alert" className="text-burgundy">{error?.message}</p>}
              </form>
            )}
          </div>

          <aside className="md:col-span-4 md:col-start-9">
            <h2 className="font-display text-3xl font-light">Studio</h2>
            <address className="mt-4 space-y-2 not-italic text-muted">
              <p>{site.address}</p>
              <p><a className="hover:text-burgundy" href={`mailto:${site.email}`}>{site.email}</a></p>
              <p><a className="hover:text-burgundy" href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></p>
              <p>{site.hours}</p>
            </address>
            {site.socials.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-5 text-sm">
                {site.socials.map((s) => <li key={s.label}><a className="text-burgundy hover:text-ink" href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
              </ul>
            )}
            <ImageSlot alt="Map showing the Kozhikode studio area" label="Kozhikode studio map placeholder" ratio="aspect-[4/3]" className="mt-10" />
          </aside>
        </div>
      </section>
    </>
  )
}
