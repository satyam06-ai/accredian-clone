'use client'
import { useEffect, useRef } from 'react'

const steps = [
  {
    number: '01',
    title: 'Discovery & Skill Gap Analysis',
    desc: 'Our enterprise consultants partner with your L&D and HR teams to map skill gaps, business goals, team size, and learning objectives. We build a complete capability blueprint.',
    icon: '🔍',
    points: ['1:1 consulting sessions', 'Skill gap assessment', 'Business goal alignment', 'ROI framework setup'],
  },
  {
    number: '02',
    title: 'Custom Curriculum Design',
    desc: 'We co-design a program tailored to your organization — selecting courses from our university library, adding custom modules, and aligning with your industry and tech stack.',
    icon: '✏️',
    points: ['University program selection', 'Custom module creation', 'Cohort design', 'Timeline planning'],
  },
  {
    number: '03',
    title: 'Deployment & Live Mentorship',
    desc: 'Programs go live with dedicated support. Your learners get access to live classes, expert mentors, and collaborative cohorts. You track everything in real time.',
    icon: '🚀',
    points: ['Live cohort kickoff', 'Expert mentor matching', '24/7 platform access', 'Real-time progress dashboard'],
  },
]

export default function HowItWorks() {
  const sectionRef = useRef(null)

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
    <section id="how-it-works" className="section-pad" ref={sectionRef} style={{ background: '#060d1f' }}>
      <div className="container-wide">
        <div className="animate-on-scroll text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
            style={{ background: 'rgba(43,114,255,0.1)', border: '1px solid rgba(43,114,255,0.25)', color: '#7aaeff' }}
          >
            Our Process
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            From Kickoff to Impact
            <br />
            <span className="gradient-text">in 3 Simple Steps</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            A structured, consultant-led approach that ensures your investment translates to measurable workforce capability.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Connector line */}
          <div
            className="hidden md:block absolute top-16 left-1/3 right-1/3 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(43,114,255,0.4), transparent)' }}
          />

          {steps.map((step, i) => (
            <div
              key={step.number}
              className="animate-on-scroll relative"
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div
                className="card-glass rounded-2xl p-7 h-full flex flex-col"
                style={{ background: i === 1 ? 'rgba(43,114,255,0.06)' : undefined }}
              >
                {/* Step number + icon */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0"
                    style={{
                      background: i === 1 ? 'rgba(43,114,255,0.2)' : 'rgba(255,255,255,0.05)',
                      border: `1px solid ${i === 1 ? 'rgba(43,114,255,0.4)' : 'rgba(255,255,255,0.08)'}`,
                    }}
                  >
                    {step.icon}
                  </div>
                  <div
                    className="font-display font-bold text-4xl"
                    style={{ color: i === 1 ? '#2b72ff' : 'rgba(255,255,255,0.1)' }}
                  >
                    {step.number}
                  </div>
                </div>

                <h3 className="text-white font-bold text-lg mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{step.desc}</p>

                <ul className="mt-auto space-y-2">
                  {step.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-sm text-slate-300">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="7" cy="7" r="7" fill="rgba(43,114,255,0.2)"/>
                        <path d="M4 7l2 2 4-4" stroke="#2b72ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="animate-on-scroll text-center mt-14">
          <a href="#contact" className="btn-primary text-base">
            Start Your Consultation
          </a>
          <p className="mt-3 text-xs text-slate-500">Free 30-minute discovery call · No commitment required</p>
        </div>
      </div>
    </section>
  )
}
