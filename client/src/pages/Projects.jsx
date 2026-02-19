import { useEffect, useState } from 'react'
import axios from 'axios'

function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    axios.get('http://localhost:8000/api/data/projects')
      .then(res => {
        setProjects(res.data)
        setLoading(false)
      })
      .catch(() => {
        setError('Failed to load projects. Make sure the server is running.')
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen bg-gray-950 text-white py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12">My Projects</h1>

        {loading && (
          <p className="text-center text-gray-400 text-lg">Loading projects...</p>
        )}

        {error && (
          <p className="text-center text-red-400 text-lg">{error}</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => (
            <div
              key={project.id}
              className="bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-indigo-500/20 hover:-translate-y-1 transition-all duration-300"
            >
              <h2 className="text-xl font-bold mb-2 text-indigo-400">{project.title}</h2>
              <p className="text-gray-400 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map(t => (
                  <span
                    key={t}
                    className="bg-indigo-600/30 text-indigo-300 px-3 py-1 rounded-full text-xs"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                className="text-indigo-400 hover:text-indigo-300 font-medium text-sm transition"
              >
                View Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Projects
