import React from 'react'

export default function Education() {
  return (
    <section className="section">
      <h2 style={{ margin: '0 0 10px' }}>Education</h2>
      <div className="card" style={{ padding: 18 }}>
        <h3 style={{ marginTop: 0 }}>College Name</h3>
        <p className="lead" style={{ marginTop: 0 }}>
          Course: ICT / Software Engineering
          <br />
          Expected graduation: 2026
        </p>

        <h4 style={{ margin: '10px 0 8px' }}>Relevant Certifications</h4>
        <div className="kv">
          <span className="badge">Certificate 1</span>
          <span className="badge">Certificate 2</span>
          <span className="badge">Certificate 3</span>
        </div>
      </div>
    </section>
  )
}

