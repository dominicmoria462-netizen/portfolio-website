import React from 'react'

export default function Resume() {
  return (
    <section className="section">
      <h2 style={{ margin: '0 0 10px' }}>Resume / CV</h2>
      <div className="card" style={{ padding: 18 }}>
        <p className="lead" style={{ marginTop: 0 }}>
          Add your CV file under <code>/assets/Dominic_Moria_CV.pdf</code>.
        </p>
        <div className="btnrow">
          <a className="btn primary" href="/assets/Dominic_Moria_CV.pdf" download>
            Download CV
          </a>
          <a className="btn" href="/assets/Dominic_Moria_CV.pdf" target="_blank" rel="noreferrer">
            View Online
          </a>
        </div>
      </div>
    </section>
  )
}

