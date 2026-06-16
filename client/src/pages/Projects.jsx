import React, { useEffect, useState } from 'react'
import { getProjects } from '../api'

const fallbackProjects = [
  {
    id: 1,
    title: 'Moducare Management System',
    description: 'Manage patient data, appointments, and reporting.',
    technologies: 'React, Node/Express, MySQL'
  },
  {
    id: 2,
    title: 'Hospital ICT Setup Project',
    description: 'Networking and hardware configuration for hospital environment.',
    technologies: 'Networking, Windows, Cabling'
  },
  {
    id: 3,
    title: 'Network Configuration Project',
    description: 'Design and configure VLANs, routing, and access control.',
    technologies: 'Networking'
  },
  {
    id: 4,
    title: 'Student Management System',
    description: 'CRUD for students, courses, and records.',
    technologies: 'Node/Express, SQL'
  }
]

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    let alive = true
    getProjects()
      .then((rows) => {
        if (!alive) return
        setProjects(rows)
      })
      .catch(() => {
        if (!alive) return
        setError('Could not load projects from the API. Showing sample projects.')
        setProjects(fallbackProjects)
      })

    return () => {
      alive = false
    }
  }, [])

  return (
    <section className="section">
      <h2 style={{ margin: '0 0 10px' }}>Projects</h2>
      {error ? <div className="card" style={{ marginBottom: 14 }}>{error}</div> : null}

      <div className="cardGrid">
        {projects.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.title}</h3>
            {p.image_url ? (
              <div
                style={{
                  width: '100%',
                  aspectRatio: '16 / 9',
                  borderRadius: 12,
                  border: '1px solid var(--border)',
                  background: 'rgba(255,255,255,.02)',
                  marginBottom: 10,
                  overflow: 'hidden'
                }}
              >
                <img src={p.image_url} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ) : (
              <div
                style={{
                  width: '100%',
                  aspectRatio: '16 / 9',
                  borderRadius: 12,
                  border: '1px dashed var(--border)',
                  background: 'rgba(255,255,255,.02)',
                  marginBottom: 10
                }}
              />
            )}

            <p>{p.description}</p>

            {p.technologies ? (
              <div className="kv" style={{ marginTop: 10 }}>
                {String(p.technologies)
                  .split(',')
                  .map((t) => t.trim())
                  .filter(Boolean)
                  .slice(0, 6)
                  .map((t) => (
                    <span key={t} className="badge">{t}</span>
                  ))}
              </div>
            ) : null}

            <div className="btnrow" style={{ marginTop: 12 }}>
              {p.github_link ? (
                <a className="btn" href={p.github_link} target="_blank" rel="noreferrer">GitHub</a>
              ) : null}
              {p.live_link ? (
                <a className="btn" href={p.live_link} target="_blank" rel="noreferrer">Live Demo</a>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

