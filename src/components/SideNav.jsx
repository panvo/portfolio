import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Home, User, Wrench, FolderKanban, MonitorPlay, Briefcase, BadgeCheck, Mail } from 'lucide-react'

const items = [
  { href: '#top', label: 'Home', Icon: Home },
  { href: '#about', label: 'About', Icon: User },
  { href: '#skills', label: 'Skills', Icon: Wrench },
  { href: '#work', label: 'Flagship', Icon: FolderKanban },
  { href: '#tour', label: 'Tour', Icon: MonitorPlay },
  { href: '#experience', label: 'Experience', Icon: Briefcase },
  { href: '#certifications', label: 'Certifications', Icon: BadgeCheck },
  { href: '#contact', label: 'Contact', Icon: Mail },
]

const EASE = [0.16, 1, 0.3, 1]

/**
 * Vertical section rail (desktop). Progressive disclosure: at rest it shows only
 * a 3-icon window — previous · current · next — so it stays quiet and minimal;
 * on hover (or keyboard focus) it expands to the full list with a smooth
 * layout-animated slide. Scroll-spy drives the active state and the window.
 */
export function SideNav() {
  const [active, setActive] = useState('#top')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive('#' + e.target.id) }),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    items.forEach((it) => { const el = document.getElementById(it.href.slice(1)); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  const activeIdx = Math.max(0, items.findIndex((it) => it.href === active))
  // a 3-wide window that always contains the active item (clamped at both ends)
  const start = Math.min(Math.max(activeIdx - 1, 0), items.length - 3)
  const inWindow = (i) => i >= start && i <= start + 2
  const shown = open ? items.map((it, i) => ({ it, i })) : items.map((it, i) => ({ it, i })).filter(({ i }) => inWindow(i))

  // Distance of an icon from the 3-wide resting window (0 = inside it).
  const distFromWindow = (i) => (i < start ? start - i : i > start + 2 ? i - (start + 2) : 0)
  // Expand: the outer icons unfurl outward from the window, nearest first.
  const enterDelay = (i) => distFromWindow(i) * 0.05
  // Collapse: the SAME animation in reverse — farthest icons fold back in first,
  // so minimize mirrors expand instead of snapping.
  const MAX_DIST = items.length - 3
  const exitDelay = (i) => (MAX_DIST - distFromWindow(i)) * 0.05

  return (
    <motion.nav
      className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-1"
      aria-label="Section navigation"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocusCapture={() => setOpen(true)}
      onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
    >
      <AnimatePresence initial={false}>
        {shown.map(({ it, i }) => {
          const on = active === it.href
          const { Icon } = it
          return (
            <motion.a
              key={it.href}
              layout
              href={it.href}
              aria-label={it.label}
              title={it.label}
              className="group flex items-center gap-2 justify-end"
              style={{ transformOrigin: 'center right' }}
              initial={{ opacity: 0, scale: 0.92, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -6, transition: { duration: 0.42, ease: EASE, delay: exitDelay(i) } }}
              transition={{
                duration: 0.42,
                ease: EASE,
                delay: enterDelay(i),
                layout: { duration: 0.45, ease: EASE },
              }}
            >
              <span
                className="text-[11px] font-mono px-2 py-1 rounded-md opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap"
                style={{ color: on ? 'var(--accent-text)' : 'var(--text)', background: 'var(--surface)', border: '1px solid var(--border)' }}
              >
                {it.label}
              </span>
              <span
                className={`grid place-items-center h-8 w-8 rounded-lg transition-colors duration-200 ${
                  on ? '' : 'text-[color:var(--text-faint)] group-hover:text-[color:var(--text)]'
                }`}
                style={on ? { background: 'color-mix(in srgb, var(--accent) 15%, transparent)', color: 'var(--accent)' } : undefined}
              >
                <Icon size={16} />
              </span>
            </motion.a>
          )
        })}
      </AnimatePresence>
    </motion.nav>
  )
}
