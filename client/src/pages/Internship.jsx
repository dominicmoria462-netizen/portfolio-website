import React from 'react'

export default function Internship() {
  return (
    <section className="section">
      <h2 style={{ margin: '0 0 10px' }}>Internship / Industrial Attachment</h2>
      <div className="card" style={{ padding: 18 }}>
        <h3 style={{ marginTop: 0 }}>Organization Name</h3>
        <div className="small" style={{ marginBottom: 12 }}>Duration: January 2025 – June 2025</div>

        <h4 style={{ margin: '10px 0 8px' }}>Responsibilities</h4>
        <ul style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.7 }}>
          <li>Windows installation</li>
          <li>Network setup</li>
          <li>Hardware troubleshooting</li>
          <li>Device inventory management</li>
        </ul>
      </div>
    </section>
  )
}

