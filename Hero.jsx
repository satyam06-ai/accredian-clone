'use client'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const items = heroRef.current?.querySelectorAll('.hero-item')
    items?.forEach((item, i) => {
      item.style.animationDelay = `${i * 0.12}s`
      item.classList.add('animate-fade-up')
    })
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20"
      style={{
        background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(43,114,255,0.15) 0%, transparent 60%), #060d1f',
      }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Glow orbs */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(43,114,255,0.08) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="container-wide relative z-10 py-20 md:py-28">
        {/* Badge */}
        <div className="hero-item opacity-0 flex justify-center mb-8">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
            style={{
              background: 'rgba(43,114,255,0.12)',
              border: '1px solid rgba(43,114,255,0.3)',
              color: '#7aaeff',
            }}
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            India&apos;s Most Trusted Enterprise Learning Platform
          </div>
        </div>

        {/* Headline */}
        <h1 className="hero-item opacity-0 font-display text-center leading-[1.05] mb-6">
          <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white">
            Upskill Your
          </span>
          <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold gradient-text mt-1">
            Workforce at Scale
          </span>
        </h1>

        {/* Subtext */}
        <p
          className="hero-item opacity-0 text-center text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: '#8fa3c0' }}
        >
          Partner with <strong className="text-slate-200">IITs, IIMs</strong>, and global universities to upskill your enterprise teams
          with curated programs, live mentorship, and real-time analytics that deliver measurable ROI.
        </p>

        {/* CTA Buttons */}
        <div className="hero-item opacity-0 flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a href="#contact" className="btn-primary text-base">
            Start Upskilling Today
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#how-it-works" className="btn-outline text-base">
            See How It Works
          </a>
        </div>

        {/* Trust logos */}
        <div className="hero-item opacity-0">
          <p className="text-center text-xs uppercase tracking-widest mb-5" style={{ color: '#4a6080' }}>
            Trusted by 500+ enterprises — co-designed with
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
            {['IIT Guwahati', 'IIM Lucknow', 'IIM Visakhapatnam', 'IIM Trichy', 'XLRI', 'SP Jain'].map((inst) => (
              <div
                key={inst}
                className="px-4 py-2 rounded-lg text-sm font-semibold"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#8fa3c0',
                }}
              >
                {inst}
              </div>
            ))}
          </div>
        </div>

        {/* Stats bar */}
        <div
          className="hero-item opacity-0 mt-16 grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          {[
            { value: '500+', label: 'Enterprise Partners' },
            { value: '94%', label: 'Completion Rate' },
            { value: '10K+', label: 'Learners Trained' },
            { value: '500+', label: 'Expert Mentors' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center py-6 px-4"
              style={{ background: 'rgba(11,22,48,0.8)' }}
            >
              <span className="font-display font-bold text-2xl md:text-3xl gradient-text">{stat.value}</span>
              <span className="text-xs md:text-sm mt-1 text-center" style={{ color: '#6b85a0' }}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs text-slate-400">Scroll to explore</span>
        <div className="w-5 h-8 rounded-full border border-slate-600 flex items-start justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-slate-400 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
