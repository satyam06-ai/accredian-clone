'use client'
import { useEffect, useRef, useState } from 'react'

const stats = [
  { end: 500, suffix: '+', label: 'Enterprise Partners', desc: 'Organizations across India and 15 countries' },
  { end: 94, suffix: '%', label: 'Completion Rate', desc: 'Industry-leading, driven by cohort learning' },
  { end: 10000, suffix: '+', label: 'Learners Trained', desc: 'Across functions — tech, product, leadership' },
  { end: 500, suffix: '+', label: 'Expert Mentors', desc: 'Industry practitioners across all domains' },
  { end: 40, suffix: '%', label: 'Avg Salary Hike', desc: 'Reported by alumni post-program completion' },
  { end: 96, suffix: '%', label: 'Satisfaction Score', desc: 'Based on post-program learner surveys' },
]

function Counter({ end, suffix, active }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) return
    let start = 0
    const duration = 2000
    const increment = end / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [active, end])

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

export default function Stats() {
  const [active, setActive] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setActive(true) },
      { threshold: 0.3 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="section-pad"
      style={{
        background: 'linear-gradient(180deg, #060d1f 0%, #0b1630 100%)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      <div className="container-wide">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
            Numbers That Speak for Themselves
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Our results aren&apos;t promises — they&apos;re outcomes measured and verified across 500+ enterprise partnerships.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="card-glass rounded-2xl p-6 md:p-8 text-center"
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              <div className="font-display font-bold text-3xl md:text-4xl gradient-text mb-2">
                <Counter end={stat.end} suffix={stat.suffix} active={active} />
              </div>
              <div className="text-white font-semibold text-sm md:text-base mb-1">{stat.label}</div>
              <div className="text-slate-500 text-xs leading-relaxed">{stat.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
