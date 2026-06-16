import React, { useState } from 'react'
import { submitContact } from '../api'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState({ kind: '', text: '' })

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus({ kind: '', text: '' })

    try {
      const res = await submitContact(form)
      setStatus({ kind: 'success', text: `Message sent successfully (id: ${res.id}).` })
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      setStatus({ kind: 'error', text: 'Failed to send message. Please check the server and try again.' })
    }
  }

  return (
    <section className="section">
      <h2 style={{ margin: '0 0 10px' }}>Contact</h2>

      <div className="card" style={{ padding: 18 }}>
        <div className="small" style={{ marginBottom: 12 }}>
          Email: <strong>youremail@example.com</strong> · Phone: <strong>+254 7XX XXX XXX</strong> · Location: <strong>County</strong>
          <br />
          LinkedIn: <strong>linkedin.com/in/yourprofile</strong> · GitHub: <strong>github.com/yourusername</strong>
        </div>

        <form onSubmit={onSubmit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={onChange} placeholder="Your name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" required />
          </label>
          <label>
            Subject
            <input name="subject" value={form.subject} onChange={onChange} placeholder="How can I help?" required />
          </label>
          <label>
            Message
            <textarea name="message" value={form.message} onChange={onChange} placeholder="Write your message..." required />
          </label>

          {status.text ? (
            <div
              className="card"
              style={{
                padding: 12,
                marginTop: 2,
                borderColor: status.kind === 'success' ? 'rgba(77,163,255,.45)' : 'rgba(255,0,0,.25)',
                color: status.kind === 'success' ? 'var(--text)' : '#ffb9b9',
                background: status.kind === 'success' ? 'rgba(77,163,255,.10)' : 'rgba(255,0,0,.06)'
              }}
            >
              {status.text}
            </div>
          ) : null}

          <button className="btn primary" type="submit" style={{ marginTop: 2 }}>Send Message</button>
        </form>
      </div>
    </section>
  )
}

