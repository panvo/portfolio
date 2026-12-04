import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Home, FolderKanban, Briefcase, Wrench, Mail, Sun, Moon } from 'lucide-react'

// Fewer, key destinations — labeled text on desktop, compact icons on mobile.
const links = [
  { href: '#top', label: 'Home', Icon: Home },
  { href: '#work', label: 'Work', Icon: FolderKanban },
  { href: '#experience', label: 'Experience', Icon: Briefcase },
  { href: '#skills', label: 'Skills', Icon: Wrench },
  { href: '#contact', label: 'Contact', Icon: Mail },
]

const SECTION_TO_LINK = {
  top: '#top', about: '#top',
  work: '#work', rollout: '#work', 'case-study': '#work', 'build-log': '#work', tour: '#work',
  experience: '#experience', samples: '#experience', certifications: '#experience',
  skills: '#skills',
  contact: '#contact',
}

const EASE = [0.16, 1, 0.3, 1]

export function Nav({ theme, toggle }) {
  const [active, setActive] = useState('#top')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 })

  useEffect(() => {
    // every section maps to the nav link it belongs under, so the pill is right
    // wherever the reader lands (a reload mid-page, a deep link, a fast scroll)
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(SECTION_TO_LINK[e.target.id] || '#top') }),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    Object.keys(SECTION_TO_LINK).forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  return (
    <>
      {/* scroll progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60]"
        style={{ scaleX: progress, background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
      />

      {/* top scrim — frosted glass fading into the page */}
      <div
        className="fixed top-0 inset-x-0 h-24 z-40 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, color-mix(in srgb, var(--bg) 86%, transparent) 0%, color-mix(in srgb, var(--bg) 42%, transparent) 46%, transparent 100%)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          maskImage: 'linear-gradient(to bottom, #000 0%, #000 52%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 52%, transparent 100%)',
        }}
      />

      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
        aria-label="Primary"
        className="fixed left-1/2 -translate-x-1/2 z-50"
        style={{ top: 'calc(env(safe-area-inset-top, 0px) + 1.25rem)' }}
      >
        <div
          className="flex items-center gap-0.5 sm:gap-0.5 rounded-full p-1.5"
          style={{
            background: 'color-mix(in srgb, var(--bg) 94%, transparent)',
            border: '1px solid var(--border-strong)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            boxShadow: 'var(--shadow)',
          }}
        >
          {/* desktop: labeled links */}
          <div className="hidden sm:flex items-center gap-0.5">
            {links.map(({ href, label }) => {
              const on = active === href
              return (
                <a
                  key={href}
                  href={href}
                  className="relative px-3.5 py-2 rounded-full text-[13px] font-medium transition-colors"
                  style={{ color: on ? 'var(--bg)' : 'var(--text-muted)' }}
                >
                  {on && (
                    <motion.span
                      layoutId="nav-pill-d"
                      className="absolute inset-0 rounded-full"
                      style={{ background: 'var(--text)' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </a>
              )
            })}
          </div>

          {/* mobile: compact icons */}
          <div className="flex sm:hidden items-center gap-0.5">
            {links.map(({ href, label, Icon }) => {
              const on = active === href
              return (
                <a
                  key={href}
                  href={href}
                  aria-label={label}
                  title={label}
                  className="relative grid place-items-center h-9 w-9 rounded-full transition-colors"
                  style={{ color: on ? 'var(--bg)' : 'var(--text-muted)' }}
                >
                  {on && (
                    <motion.span
                      layoutId="nav-pill-m"
                      className="absolute inset-0 rounded-full"
                      style={{ background: 'var(--text)' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">
                    <Icon size={17} />
                  </span>
                </a>
              )
            })}
          </div>

          <span className="w-px h-5 mx-0.5 sm:mx-1 shrink-0" style={{ background: 'var(--border)' }} />

          <button
            onClick={toggle}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title="Toggle theme"
            className="relative grid place-items-center h-9 w-9 sm:h-10 sm:w-10 rounded-full overflow-hidden transition-colors shrink-0"
            style={{ color: 'var(--text-muted)' }}
          >
            <motion.span
              key={theme}
              initial={{ y: 12, opacity: 0, rotate: -30 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="grid place-items-center"
            >
              {theme === 'dark' ? <Moon size={17} /> : <Sun size={17} />}
            </motion.span>
          </button>
        </div>
      </motion.nav>
    </>
  )
}
