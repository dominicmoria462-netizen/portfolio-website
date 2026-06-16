import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json'
  }
})

export async function getProjects() {
  const { data } = await api.get('/api/projects')
  return data
}

export async function getSkills() {
  const { data } = await api.get('/api/skills')
  return data
}

export async function submitContact({ name, email, subject, message }) {
  const { data } = await api.post('/api/contact', {
    name,
    email,
    subject,
    message
  })
  return data
}

