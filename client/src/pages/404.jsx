import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section">
      <div className="card" style={{ padding: 18 }}>
        <h2 style={{ marginTop: 0 }}>Page not found</h2>
        <p className="lead">The page you’re looking for doesn’t exist.</p>
        <Link className="btn primary" to="/">Go Home</Link>
      </div>
    </section>
  )
}

