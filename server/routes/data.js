import express from 'express'
const router = express.Router()

const projects = [
  { id: 1, title: 'E-Commerce App', description: 'A full stack shopping app', tech: ['React', 'Node', 'MongoDB'], link: '#' },
  { id: 2, title: 'Portfolio Site', description: 'Personal portfolio built with React', tech: ['React', 'Tailwind'], link: '#' },
  { id: 3, title: 'Blog Platform', description: 'A markdown-based blog engine', tech: ['Next.js', 'PostgreSQL'], link: '#' },
]

const skills = ['React', 'Node.js', 'JavaScript', 'Tailwind CSS', 'MongoDB', 'PostgreSQL', 'Git']

router.get('/projects', (req, res) => res.json(projects))
router.get('/skills', (req, res) => res.json(skills))

export default router
