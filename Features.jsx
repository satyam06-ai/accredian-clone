'use client'
import { useEffect, useRef } from 'react'

const features = [
  {
    icon: '🎓',
    title: 'University-Grade Programs',
    desc: 'Access a library of programs co-created with IITs, IIMs, and global universities. Every course is rigorously structured for real-world applicability.',
    tag: 'Academics',
  },
  {
    icon: '📊',
    title: 'Real-Time Analytics Dashboard',
    desc: 'Track completion rates, scores, engagement metrics, and ROI through a live command center — everything L&D teams need in one place.',
    tag: 'Analytics',
  },
  {
    icon: '🧑‍💼',
    title: 'Live Expert Mentorship',
    desc: '1:1 live sessions with 500+ industry practitioners across AI/ML, Data Science, Product, and Leadership. Your team learns from the best.',
    tag: 'Mentorship',
  },
  {
    icon: '👥',
    title: 'Cohort-Based Learning',
    desc: 'Structured cohorts foster collaboration, accountability, and peer learning — driving completion rates above 94% across all programs.',
    tag: 'Collaboration',
  },
  {
    icon: '⚙️',
    title: 'Custom Curriculum Design',
    desc: 'Tailor curriculum entirely to your organization\'s specific tech stack, skill gaps, industry context, and strategic goals.',
    tag: 'Customization',
  },
  {
    icon: '🏆',
    title: 'Recognized Certifications',
    desc: 'Every program carries credentials from top-tier institutions. Earn certifications that boost employee retention and career growth.',
    tag: 'Credentials',
  },
  {
    icon: '🤖',
    title: 'AI-Driven Learning Paths',
    desc: 'Personalized, AI-driven paths that automatically adjust to each learner\'s pace, baseline knowledge, and learning style.',
    tag: 'AI-Powered',
  },
  {
    icon: '🌏',
    title: 'Global Scale & Timezone Support',
    desc: 'Seamlessly upskill distributed teams across different timezones. Our platform is built for global enterprises from day one.',
    tag: 'Global',
  },
]

export default function Features() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="features" className="section-pad" ref={sectionRef} style={{ background: '#060d1f' }}>
      <div className="container-wide">
        {/* Header */}
        <div className="animate-on-scroll text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
            style={{ background: 'rgba(43,114,255,0.1)', border: '1px solid rgba(43,114,255,0.25)', color: '#7aaeff' }}
          >
            Platform Features
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            The Complete Operating System
            <br />
            <span className="gradient-text">for Enterprise Learning</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            From curriculum design to analytics — everything your L&D team needs, designed for scale and measurable outcomes.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="animate-on-scroll card-glass rounded-2xl p-6 border-gradient"
              style={{ transitionDelay: `${i * 0.06}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                  style={{ background: 'rgba(43,114,255,0.12)', border: '1px solid rgba(43,114,255,0.2)' }}
                >
                  {feature.icon}
                </div>
                <span
                  className="text-xs font-semibold px-2 py-1 rounded-full"
                  style={{ background: 'rgba(43,114,255,0.08)', color: '#7aaeff', border: '1px solid rgba(43,114,255,0.15)' }}
                >
                  {feature.tag}
                </span>
              </div>
              <h3 className="text-white font-semibold text-base mb-2 leading-snug">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
