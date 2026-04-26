'use client'
import { useState } from 'react'

const teamSizes = ['1–50', '51–200', '201–500', '501–1000', '1000+']
const industries = ['Technology', 'Banking & Finance', 'Healthcare', 'Manufacturing', 'Retail & E-commerce', 'Consulting', 'Education', 'Other']

export default function LeadForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    teamSize: '',
    industry: '',
    message: '',
  })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Valid email required'
    if (!form.company.trim()) newErrors.company = 'Company name is required'
    if (!form.teamSize) newErrors.teamSize = 'Please select team size'
    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setStatus('loading')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, submittedAt: new Date().toISOString() }),
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('success')
      setForm({ name: '', email: '', company: '', phone: '', teamSize: '', industry: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      className="section-pad relative overflow-hidden"
      style={{ background: '#0b1630' }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 0%, rgba(43,114,255,0.1) 0%, transparent 60%)',
        }}
      />

      <div className="container-wide relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
              style={{ background: 'rgba(43,114,255,0.1)', border: '1px solid rgba(43,114,255,0.25)', color: '#7aaeff' }}
            >
              Get Started
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Ready to Upskill
              <br />
              <span className="gradient-text">Your Enterprise?</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              Fill in your details and our enterprise consultant will reach out within 24 hours with a custom learning plan.
            </p>
          </div>

          <div
            className="rounded-3xl overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <div className="grid md:grid-cols-5">
              {/* Left info panel */}
              <div
                className="md:col-span-2 p-8 md:p-10 flex flex-col justify-between"
                style={{ background: 'linear-gradient(135deg, rgba(43,114,255,0.15), rgba(43,114,255,0.05))' }}
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-white mb-2">What to expect</h3>
                  <p className="text-slate-400 text-sm mb-8">
                    A personalized consultation to align our platform with your goals.
                  </p>

                  {[
                    { icon: '📅', title: '24-hour response', desc: 'Our team responds within one business day' },
                    { icon: '🎯', title: 'Custom proposal', desc: 'A tailored program design for your team' },
                    { icon: '💬', title: 'Free 30-min call', desc: 'Deep dive with an enterprise learning consultant' },
                    { icon: '📊', title: 'ROI projection', desc: 'Projected outcomes and implementation timeline' },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-3 mb-5">
                      <div className="text-xl shrink-0 mt-0.5">{item.icon}</div>
                      <div>
                        <div className="text-white text-sm font-semibold">{item.title}</div>
                        <div className="text-slate-400 text-xs mt-0.5">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className="rounded-xl p-4"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  <div className="text-xs text-slate-400 mb-2">Trusted by</div>
                  <div className="font-display font-bold text-2xl text-white">500+</div>
                  <div className="text-slate-400 text-xs">Enterprise organizations across India & beyond</div>
                </div>
              </div>

              {/* Right form */}
              <div className="md:col-span-3 p-8 md:p-10">
                {status === 'success' ? (
                  <div className="flex flex-col items-center justify-center h-full text-center py-8">
                    <div className="text-5xl mb-4">🎉</div>
                    <h3 className="font-display text-2xl font-bold text-white mb-2">You&apos;re on the list!</h3>
                    <p className="text-slate-400 text-sm max-w-xs">
                      Our enterprise consultant will reach out within 24 hours. Keep an eye on your inbox!
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name *</label>
                        <input
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Priya Sharma"
                          className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-500 outline-none transition-all"
                          style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: `1px solid ${errors.name ? '#ef4444' : 'rgba(255,255,255,0.1)'}`,
                          }}
                          onFocus={(e) => (e.target.style.borderColor = '#2b72ff')}
                          onBlur={(e) => (e.target.style.borderColor = errors.name ? '#ef4444' : 'rgba(255,255,255,0.1)')}
                        />
                        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">Work Email *</label>
                        <input
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="priya@company.com"
                          className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-500 outline-none transition-all"
                          style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: `1px solid ${errors.email ? '#ef4444' : 'rgba(255,255,255,0.1)'}`,
                          }}
                          onFocus={(e) => (e.target.style.borderColor = '#2b72ff')}
                          onBlur={(e) => (e.target.style.borderColor = errors.email ? '#ef4444' : 'rgba(255,255,255,0.1)')}
                        />
                        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">Company Name *</label>
                        <input
                          name="company"
                          value={form.company}
                          onChange={handleChange}
                          placeholder="Acme Corp"
                          className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-500 outline-none transition-all"
                          style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: `1px solid ${errors.company ? '#ef4444' : 'rgba(255,255,255,0.1)'}`,
                          }}
                          onFocus={(e) => (e.target.style.borderColor = '#2b72ff')}
                          onBlur={(e) => (e.target.style.borderColor = errors.company ? '#ef4444' : 'rgba(255,255,255,0.1)')}
                        />
                        {errors.company && <p className="text-red-400 text-xs mt-1">{errors.company}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">Phone Number</label>
                        <input
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-500 outline-none transition-all"
                          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                          onFocus={(e) => (e.target.style.borderColor = '#2b72ff')}
                          onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">Team Size *</label>
                        <select
                          name="teamSize"
                          value={form.teamSize}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all appearance-none"
                          style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: `1px solid ${errors.teamSize ? '#ef4444' : 'rgba(255,255,255,0.1)'}`,
                          }}
                        >
                          <option value="" style={{ background: '#0b1630' }}>Select team size</option>
                          {teamSizes.map((s) => <option key={s} value={s} style={{ background: '#0b1630' }}>{s}</option>)}
                        </select>
                        {errors.teamSize && <p className="text-red-400 text-xs mt-1">{errors.teamSize}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5">Industry</label>
                        <select
                          name="industry"
                          value={form.industry}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all appearance-none"
                          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                        >
                          <option value="" style={{ background: '#0b1630' }}>Select industry</option>
                          {industries.map((s) => <option key={s} value={s} style={{ background: '#0b1630' }}>{s}</option>)}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">Tell us about your learning goals</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={3}
                        placeholder="e.g., We want to upskill 200 engineers in ML/AI over the next 6 months..."
                        className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-500 outline-none resize-none transition-all"
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                        onFocus={(e) => (e.target.style.borderColor = '#2b72ff')}
                        onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                      />
                    </div>

                    {status === 'error' && (
                      <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full btn-primary justify-center text-base"
                      style={status === 'loading' ? { opacity: 0.7 } : {}}
                    >
                      {status === 'loading' ? (
                        <>
                          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4" strokeDashoffset="10"/>
                          </svg>
                          Submitting...
                        </>
                      ) : (
                        <>
                          Book My Free Consultation
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </>
                      )}
                    </button>

                    <p className="text-slate-500 text-xs text-center">
                      By submitting, you agree to our Privacy Policy. No spam, ever.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
