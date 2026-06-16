import React from 'react'
import { Link } from 'react-router-dom'

const workCards = [
  {
    title: 'Projects',
    description: 'Full-stack systems (React + Express + MySQL) with real CRUD features.',
    cta: 'View projects',
    href: '/projects'
  },
  {
    title: 'Networking & Setup',
    description: 'Network configuration, Ethernet cabling concepts, and practical troubleshooting.',
    cta: 'See internship',
    href: '/internship'
  },
  {
    title: 'Technical Skills',
    description: 'Software development, database management, and technical support fundamentals.',
    cta: 'Browse skills',
    href: '/skills'
  }
]

export default function Home() {
  return (
    <section className="section">
      <section className="section hero" style={{ margin: 0 }}>
        <div>
          <h1 className="h1">Hi, I'm Dominic Moria</h1>
          <p className="lead">ICT student & aspiring software developer focused on software development, networking, and real-world tech solutions.</p>
          <div className="btnrow">
            <Link className="btn primary" to="/projects">View Projects</Link>
            <Link className="btn" to="/contact">Contact Me</Link>
          </div>
          <div className="kv" style={{ marginTop: 14 }}>
            <span className="badge">Frontend</span>
            <span className="badge">Backend</span>
            <span className="badge">Networking</span>
            <span className="badge">Database</span>
          </div>
        </div>

        <div className="card" style={{ padding: 18 }}>
          <div style={{ fontWeight: 800, marginBottom: 6 }}>Professional Photo</div>
          <div style={{ color: 'var(--muted)', marginBottom: 14, lineHeight: 1.4 }}>
            Add your profile image here (e.g., <code>images/profile.jpg</code>).
          </div>
          <div
            style={{
              width: '100%',
              aspectRatio: '1 / 1',
              borderRadius: 16,
              border: '1px dashed var(--border)',
              background: 'rgba(255,255,255,.02)'
            }}
          />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 8 }}>
        <h2 style={{ margin: '0 0 10px' }}>My Work</h2>
        <div className="cardGrid">
          {workCards.map((c) => (
            <div key={c.title} className="card">
              <h3 style={{ marginBottom: 8 }}>{c.title}</h3>
              <p style={{ marginBottom: 12 }}>{c.description}</p>
              <Link className="btn" to={c.href} style={{ textDecoration: 'none' }}>
                {c.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </section>
  )
}


