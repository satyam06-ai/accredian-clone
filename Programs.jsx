'use client'
import { useEffect, useRef, useState } from 'react'

const categories = ['All', 'Data Science & AI', 'Product Management', 'Leadership', 'Business Analytics', 'Technology']

const programs = [
  {
    title: 'Executive Program in Data Science & AI',
    institution: 'IIT Guwahati',
    duration: '11 Months',
    mode: 'Live Online',
    category: 'Data Science & AI',
    badge: 'Most Popular',
    badgeColor: '#f5c842',
    skills: ['Python', 'Machine Learning', 'Deep Learning', 'MLOps'],
    outcomes: '40% avg salary hike',
  },
  {
    title: 'Advanced Program in Business Analytics',
    institution: 'IIM Visakhapatnam',
    duration: '6 Months',
    mode: 'Live Online',
    category: 'Business Analytics',
    badge: 'Top Rated',
    badgeColor: '#2b72ff',
    skills: ['SQL', 'Tableau', 'Power BI', 'Statistics'],
    outcomes: '35% avg salary hike',
  },
  {
    title: 'CXO Leadership Program',
    institution: 'IIM Lucknow',
    duration: '12 Months',
    mode: 'Blended',
    category: 'Leadership',
    badge: 'Executive',
    badgeColor: '#9b59b6',
    skills: ['Strategy', 'Finance', 'OKRs', 'Board Communication'],
    outcomes: '50% avg promotion rate',
  },
  {
    title: 'Professional Certificate in Product Management',
    institution: 'SP Jain',
    duration: '6 Months',
    mode: 'Live Online',
    category: 'Product Management',
    badge: 'New',
    badgeColor: '#27ae60',
    skills: ['Roadmapping', 'Agile', 'User Research', 'Metrics'],
    outcomes: '38% avg salary hike',
  },
  {
    title: 'AI & Machine Learning for Managers',
    institution: 'IIT Guwahati',
    duration: '4 Months',
    mode: 'Self-Paced',
    category: 'Data Science & AI',
    badge: null,
    skills: ['AI Strategy', 'ML Basics', 'GenAI', 'Use Cases'],
    outcomes: '30+ real-world projects',
  },
  {
    title: 'Senior Management Programme',
    institution: 'XLRI',
    duration: '12 Months',
    mode: 'Blended',
    category: 'Leadership',
    badge: 'Premium',
    badgeColor: '#e67e22',
    skills: ['Leadership', 'HR', 'Finance', 'Operations'],
    outcomes: '60% avg salary hike',
  },
]

export default function Programs() {
  const [activeCategory, setActiveCategory] = useState('All')
  const sectionRef = useRef(null)

  const filtered = programs.filter(
    (p) => activeCategory === 'All' || p.category === activeCategory
  )

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="programs"
      className="section-pad"
      ref={sectionRef}
      style={{ background: 'linear-gradient(180deg, #060d1f 0%, #0b1630 50%, #060d1f 100%)' }}
    >
      <div className="container-wide">
        <div className="animate-on-scroll text-center mb-12">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
            style={{ background: 'rgba(245,200,66,0.1)', border: '1px solid rgba(245,200,66,0.25)', color: '#f5c842' }}
          >
            Program Library
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Programs Co-Designed With
            <br />
            <span className="gradient-text-gold">India&apos;s Best Institutions</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Every program on our platform carries the credential of a top-tier institution. No fluff. No self-certification.
          </p>
        </div>

        {/* Category Filter */}
        <div className="animate-on-scroll flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={
                activeCategory === cat
                  ? { background: '#2b72ff', color: 'white', boxShadow: '0 4px 15px rgba(43,114,255,0.4)' }
                  : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#8fa3c0' }
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Program Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((program, i) => (
            <div
              key={program.title}
              className="animate-on-scroll card-glass rounded-2xl overflow-hidden flex flex-col"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              {/* Top bar */}
              <div
                className="h-1"
                style={{ background: program.badgeColor ? `linear-gradient(90deg, ${program.badgeColor}, transparent)` : 'rgba(43,114,255,0.4)' }}
              />
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div
                    className="text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{ background: 'rgba(255,255,255,0.06)', color: '#8fa3c0' }}
                  >
                    {program.institution}
                  </div>
                  {program.badge && (
                    <div
                      className="text-xs font-semibold px-2.5 py-1 rounded-full shrink-0"
                      style={{
                        background: `${program.badgeColor}20`,
                        color: program.badgeColor,
                        border: `1px solid ${program.badgeColor}40`,
                      }}
                    >
                      {program.badge}
                    </div>
                  )}
                </div>

                <h3 className="text-white font-semibold text-base leading-snug mb-4">{program.title}</h3>

                <div className="flex gap-4 mb-4">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
                    </svg>
                    {program.duration}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M15 10l5 5-5 5M20 15H4M9 19l-5-5 5-5"/>
                    </svg>
                    {program.mode}
                  </div>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {program.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-2 py-1 rounded"
                      style={{ background: 'rgba(43,114,255,0.08)', color: '#7aaeff', border: '1px solid rgba(43,114,255,0.15)' }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-4 border-t flex items-center justify-between" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                  <span className="text-xs font-medium" style={{ color: '#f5c842' }}>✦ {program.outcomes}</span>
                  <button className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors">
                    Learn More →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="animate-on-scroll text-center mt-10">
          <a href="#contact" className="btn-outline">
            View All Programs
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
