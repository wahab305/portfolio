import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'

export default function Home() {
  const [scrollY, setScrollY] = useState(0)
  const heroRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="bg-gray-950 text-white overflow-x-hidden">

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">

        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ transform: `translateY(${scrollY * 0.4}px)` }}
        >
          <source
            src="https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_25fps.mp4"
            type="video/mp4"
          />
        </video>

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-gray-950" />

        {/* Animated grid lines */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(99,102,241,0.4) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(99,102,241,0.4) 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }}
        />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-indigo-500/50 bg-indigo-500/10 text-indigo-300 text-sm font-medium tracking-widest uppercase"
            style={{ animation: 'fadeInDown 0.8s ease forwards' }}>
            Available for freelance work
          </div>

          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-none tracking-tight"
            style={{ animation: 'fadeInUp 0.8s ease 0.2s both' }}>
            Hi, I'm{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              Abdul
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed font-light"
            style={{ animation: 'fadeInUp 0.8s ease 0.4s both' }}>
            Full-stack developer crafting beautiful, fast, and scalable web experiences with React & Node.js
          </p>

          <div className="flex flex-wrap gap-4 justify-center"
            style={{ animation: 'fadeInUp 0.8s ease 0.6s both' }}>
            <Link
              to="/projects"
              className="group px-8 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/40"
            >
              View My Work
              <span className="ml-2 group-hover:translate-x-1 inline-block transition-transform">→</span>
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 border border-white/20 hover:border-indigo-400 hover:bg-white/5 rounded-xl text-lg font-semibold transition-all duration-300 hover:scale-105 backdrop-blur-sm"
            >
              Let's Talk
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 text-sm"
          style={{ animation: 'scrollBounce 2s infinite' }}>
          <span className="tracking-widest text-xs uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gray-400 to-transparent" />
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="py-32 px-6 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-indigo-500 to-transparent" />
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-indigo-400 uppercase tracking-widest text-sm font-medium mb-4">About Me</p>
            <h2 className="text-5xl font-bold mb-6 leading-tight">
              Building the web,<br />
              <span className="text-gray-400">one line at a time.</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              I'm a passionate full-stack developer who loves turning complex problems into simple, beautiful solutions. With a focus on performance and user experience, I build products that people love to use.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to open source, or enjoying the outdoors.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { number: '3+', label: 'Years Experience' },
              { number: '20+', label: 'Projects Built' },
              { number: '10+', label: 'Happy Clients' },
              { number: '100%', label: 'Passion' },
            ].map(stat => (
              <div key={stat.label}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-indigo-500/50 transition-all duration-300 group">
                <div className="text-4xl font-black text-indigo-400 mb-2 group-hover:scale-110 transition-transform inline-block">
                  {stat.number}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section className="py-24 px-6 bg-gray-900/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-indigo-400 uppercase tracking-widest text-sm font-medium mb-4">What I work with</p>
            <h2 className="text-5xl font-bold">Tech Stack</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'React', 'Node.js', 'JavaScript', 'Tailwind CSS', 'MongoDB', 'PostgreSQL', 'Git'
            ].map(skill => (
              <div key={skill}
                className="px-6 py-3 bg-gray-800 border border-gray-700 hover:border-indigo-500 hover:bg-indigo-500/10 hover:text-indigo-300 rounded-full font-semibold transition-all duration-300 hover:scale-105 cursor-default">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-32 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/20 via-purple-900/20 to-pink-900/20" />
        <div className="relative max-w-2xl mx-auto">
          <h2 className="text-5xl font-black mb-6">Got a project in mind?</h2>
          <p className="text-gray-400 text-lg mb-10">Let's work together to build something amazing.</p>
          <Link
            to="/contact"
            className="inline-block px-10 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 rounded-xl text-lg font-bold transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/30"
          >
            Start a Conversation
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500 text-sm">
        © 2026 Abdul. Built with React & Node.js
      </footer>

      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes scrollBounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50%       { transform: translateX(-50%) translateY(8px); }
        }
      `}</style>
    </div>
  )
}