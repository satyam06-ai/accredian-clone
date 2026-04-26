export default function Footer() {
  const currentYear = new Date().getFullYear()

  const links = {
    Solutions: ['Enterprise Learning', 'Custom Programs', 'Analytics Dashboard', 'Mentorship Network', 'Global Delivery'],
    Programs: ['Data Science & AI', 'Product Management', 'Leadership', 'Business Analytics', 'Technology'],
    Company: ['About Us', 'Careers', 'Blog', 'Press', 'Contact'],
    Support: ['Help Center', 'Documentation', 'Privacy Policy', 'Terms of Service', 'Cookie Policy'],
  }

  return (
    <footer style={{ background: '#060d1f', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="container-wide py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                style={{ background: 'linear-gradient(135deg, #2b72ff, #1251f5)' }}
              >
                A
              </div>
              <span className="font-display font-bold text-lg text-white">
                Accredian <span style={{ color: '#2b72ff' }}>Enterprise</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
              India&apos;s most trusted enterprise learning platform. Partner with IITs, IIMs, and global universities to upskill your workforce at scale.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {[
                { label: 'LinkedIn', icon: 'in', href: 'https://linkedin.com' },
                { label: 'Twitter', icon: '𝕏', href: 'https://twitter.com' },
                { label: 'YouTube', icon: '▶', href: 'https://youtube.com' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold transition-all hover:scale-105"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#8fa3c0',
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-white font-semibold text-sm mb-4">{heading}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-slate-400 hover:text-slate-200 text-sm transition-colors duration-150"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Partner logos strip */}
        <div
          className="py-6 px-6 rounded-2xl mb-10 flex flex-wrap items-center justify-between gap-4"
          style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}
        >
          <span className="text-slate-500 text-xs uppercase tracking-wider">Certified by</span>
          <div className="flex flex-wrap gap-4">
            {['IIT Guwahati', 'IIM Lucknow', 'IIM Visakhapatnam', 'XLRI', 'SP Jain', 'IIM Trichy'].map((inst) => (
              <span key={inst} className="text-slate-400 text-xs font-medium">{inst}</span>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="text-slate-500 text-xs">
            © {currentYear} Accredian Enterprise. All rights reserved. A brand of Fullstack Education Pvt. Ltd.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  )
}
