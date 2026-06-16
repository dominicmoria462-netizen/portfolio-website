import React from 'react'

export default function About() {
  return (
    <section className="section">
      <h2 style={{ margin: '0 0 10px' }}>About Me</h2>
      <div className="card" style={{ padding: 18 }}>
        <p className="lead" style={{ marginTop: 0 }}>
          I’m an ICT student who enjoys building practical software and solving technical problems.
        </p>

        <h3 style={{ margin: '16px 0 6px' }}>Education</h3>
        <p>
          College name: <strong>Your College</strong>
          <br />
          Course: <strong>ICT / Software Engineering</strong>
          <br />
          Expected graduation: <strong>2026</strong>
        </p>

        <h3 style={{ margin: '16px 0 6px' }}>Career Goals</h3>
        <p>
          Grow into a full-stack developer who also understands networking and infrastructure basics.
        </p>

        <h3 style={{ margin: '16px 0 6px' }}>Areas of Interest</h3>
        <div className="kv">
          <span className="badge">Software Development</span>
          <span className="badge">Networking</span>
          <span className="badge">Database Management</span>
          <span className="badge">Technical Support</span>
        </div>
      </div>
    </section>
  )
}

