'use client'
import { useEffect, useRef, useState } from 'react'

const testimonials = [
  {
    quote: 'Accredian Enterprise transformed how we think about talent development. Within 6 months, our data engineering team\'s velocity improved by 40%. The ROI is undeniable.',
    name: 'Priya Sharma',
    title: 'Chief Learning Officer',
    company: 'FinTech Corp',
    companySize: '2,400 employees',
    avatar: 'PS',
    rating: 5,
    metric: '+40% team velocity',
  },
  {
    quote: 'The combination of IIT-quality curriculum and live mentorship is unlike anything else in the market. Our engineers are now capable of leading ML projects independently.',
    name: 'Rajesh Kumar',
    title: 'Head of Engineering',
    company: 'TechScale Solutions',
    companySize: '800 employees',
    avatar: 'RK',
    rating: 5,
    metric: '100% completion rate',
  },
  {
    quote: 'We onboarded 300 managers across three geographies simultaneously. The enterprise dashboard made tracking trivially easy. Completion rates hit 96% — unprecedented for us.',
    name: 'Anita Desai',
    title: 'CHRO',
    company: 'Global Logistics Inc.',
    companySize: '12,000 employees',
    avatar: 'AD',
    rating: 5,
    metric: '96% completion rate',
  },
  {
    quote: 'Custom curriculum + IIM credentialing was the winning formula for our senior leadership program. Every participant reported it as transformational.',
    name: 'Vivek Menon',
    title: 'VP Talent & OD',
    company: 'Pharma Innovations Ltd.',
    companySize: '5,500 employees',
    avatar: 'VM',
    rating: 5,
    metric: '98% satisfaction score',
  },
]

const avatarColors = ['#1251f5', '#9b59b6', '#27ae60', '#e67e22']

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const sectionRef = useRef(null)

  useEffect(() => {
    const interval = setInterval(() => setActive((prev) => (prev + 1) % testimonials.length), 5000)
    return () => clearInterval(interval)
  }, [])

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
      id="testimonials"
      className="section-pad"
      ref={sectionRef}
      style={{
        background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(43,114,255,0.06) 0%, transparent 70%), #060d1f',
      }}
    >
      <div className="container-wide">
        <div className="animate-on-scroll text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
            style={{ background: 'rgba(43,114,255,0.1)', border: '1px solid rgba(43,114,255,0.25)', color: '#7aaeff' }}
          >
            Customer Stories
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Hear From the L&D Leaders Who
            <br />
            <span className="gradient-text">Transformed Their Teams</span>
          </h2>
        </div>

        {/* Large featured testimonial */}
        <div className="animate-on-scroll mb-6">
          <div
            className="relative rounded-3xl p-8 md:p-12 overflow-hidden"
            style={{
              background: 'rgba(43,114,255,0.06)',
              border: '1px solid rgba(43,114,255,0.2)',
            }}
          >
            {/* Quote mark */}
            <div
              className="absolute top-8 right-8 font-display text-[120px] leading-none font-bold pointer-events-none"
              style={{ color: 'rgba(43,114,255,0.08)' }}
            >
              &ldquo;
            </div>

            <div className="relative">
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#f5c842">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                ))}
              </div>

              <blockquote
                className="font-display text-xl md:text-2xl text-white leading-relaxed mb-8 max-w-3xl"
                key={active}
                style={{ animation: 'fadeIn 0.5s ease-out' }}
              >
                &ldquo;{testimonials[active].quote}&rdquo;
              </blockquote>

              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm"
                    style={{ background: avatarColors[active] }}
                  >
                    {testimonials[active].avatar}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{testimonials[active].name}</div>
                    <div className="text-slate-400 text-sm">{testimonials[active].title} · {testimonials[active].company}</div>
                  </div>
                </div>
                <div
                  className="px-4 py-2 rounded-full text-sm font-semibold"
                  style={{ background: 'rgba(245,200,66,0.1)', color: '#f5c842', border: '1px solid rgba(245,200,66,0.25)' }}
                >
                  ✦ {testimonials[active].metric}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dots + mini cards */}
        <div className="animate-on-scroll grid grid-cols-2 md:grid-cols-4 gap-3">
          {testimonials.map((t, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="text-left rounded-xl p-4 transition-all duration-300"
              style={{
                background: active === i ? 'rgba(43,114,255,0.12)' : 'rgba(255,255,255,0.03)',
                border: `1px solid ${active === i ? 'rgba(43,114,255,0.4)' : 'rgba(255,255,255,0.06)'}`,
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: avatarColors[i] }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white text-xs font-semibold">{t.name}</div>
                  <div className="text-slate-500 text-xs">{t.company}</div>
                </div>
              </div>
              <div
                className="text-xs font-medium"
                style={{ color: active === i ? '#7aaeff' : '#6b85a0' }}
              >
                {t.metric}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
