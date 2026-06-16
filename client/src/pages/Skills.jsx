import React, { useEffect, useMemo, useState } from 'react'
import { getSkills } from '../api'

const fallbackSkills = [
  { id: 1, skill_name: 'HTML', level: 80, category: 'Technical Skills' },
  { id: 2, skill_name: 'CSS', level: 75, category: 'Technical Skills' },
  { id: 3, skill_name: 'JavaScript', level: 65, category: 'Technical Skills' },
  { id: 4, skill_name: 'Git & GitHub', level: 70, category: 'Technical Skills' },
  { id: 5, skill_name: 'SQL', level: 60, category: 'Technical Skills' },
  { id: 6, skill_name: 'Networking', level: 68, category: 'Networking' },
  { id: 7, skill_name: 'Computer Maintenance', level: 72, category: 'Hardware Skills' },
  { id: 8, skill_name: 'Windows Installation', level: 66, category: 'Hardware Skills' },
  { id: 9, skill_name: 'Ethernet Cable Config (T568A/T568B)', level: 55, category: 'Hardware Skills' },
  { id: 10, skill_name: 'Teamwork', level: 78, category: 'Soft Skills' },
  { id: 11, skill_name: 'Problem Solving', level: 74, category: 'Soft Skills' },
  { id: 12, skill_name: 'Communication', level: 70, category: 'Soft Skills' }
]

function ProgressRow({ name, level }) {
  return (
    <div className="progress">
      <div style={{ width: 160 }} className="small">{name}</div>
      <div className="bar" aria-label={`${name} proficiency`}>
        <div className="fill" style={{ width: `${Math.max(0, Math.min(100, level))}%` }} />
      </div>
      <div className="small" style={{ width: 42 }}>{level}%</div>
    </div>
  )
}

export default function Skills() {
  const [skills, setSkills] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    let alive = true
    getSkills()
      .then((rows) => {
        if (!alive) return
        setSkills(rows)
      })
      .catch(() => {
        if (!alive) return
        setError('Could not load skills from the API. Showing sample skills.')
        setSkills(fallbackSkills)
      })
    return () => {
      alive = false
    }
  }, [])

  const grouped = useMemo(() => {
    const map = new Map()
    for (const s of skills) {
      const category = s.category || 'Other'
      if (!map.has(category)) map.set(category, [])
      map.get(category).push(s)
    }
    return Array.from(map.entries())
  }, [skills])

  return (
    <section className="section">
      <h2 style={{ margin: '0 0 10px' }}>Skills</h2>
      {error ? <div className="card" style={{ marginBottom: 14 }}>{error}</div> : null}

      {grouped.map(([category, items]) => (
        <div className="card" key={category} style={{ marginBottom: 14 }}>
          <h3 style={{ margin: '0 0 10px' }}>{category}</h3>
          {items.map((s) => (
            <ProgressRow key={s.id} name={s.skill_name} level={s.level ?? 60} />
          ))}
        </div>
      ))}
    </section>
  )
}

