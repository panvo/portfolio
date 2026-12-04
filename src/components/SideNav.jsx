import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Home, User, Wrench, FolderKanban, BookOpen, GitCommitHorizontal, MonitorPlay, Briefcase, BadgeCheck, Mail, Rocket, ClipboardCheck } from 'lucide-react'

const items = [
  { href: '#top', label: 'Home', Icon: Home },
  { href: '#about', label: 'About', Icon: User },
  { href: '#work', label: 'Flagship', Icon: FolderKanban },
  { href: '#rollout', label: 'Approved', Icon: Rocket },
  { href: '#case-study', label: 'Case study', Icon: BookOpen },
  { href: '#build-log', label: 'Build log', Icon: GitCommitHorizontal },
  { href: '#tour', label: 'Tour', Icon: MonitorPlay },
  { href: '#experience', label: 'Experience', Icon: Briefcase },
  { href: '#samples', label: 'Sample work', Icon: ClipboardCheck },
  { href: '#certifications', label: 'Certifications', Icon: BadgeCheck },
  { href: '#skills', label: 'Skills', Icon: Wrench },
  { href: '#contact', label: 'Contact', Icon: Mail },
]

const EASE = [0.16, 1, 0.3, 1]

/**
 * Vertical section rail (desktop). Progressive disclosure: at rest it shows only
 * a 3-icon window — previous · current · next — that slides with the active
 * section; on hover (or keyboard focus) it expands to the full list.
 *
 * The reveal is an ACCORDION, not a mount/unmount: every icon is always in the
 * DOM and the out-of-window ones simply animate their own height + opacity to
 * zero. Because a single `animate` drives both states, expand and minimize are
 * the exact same motion in reverse — smooth, symmetric, no layout reflow jumps.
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

  return (
    <nav
      className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end"
      aria-label="Section navigation"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocusCapture={() => setOpen(true)}
      onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
    >
      {items.map((it, i) => {
        const visible = open || inWindow(i)
        const on = active === it.href
        const { Icon } = it
        return (
          <motion.a
            key={it.href}
            href={it.href}
            aria-label={it.label}
            title={it.label}
            aria-hidden={!visible}
            tabIndex={visible ? 0 : -1}
            className="group flex items-center gap-2 justify-end overflow-hidden shrink-0"
            initial={false}
            animate={{ height: visible ? 36 : 0, opacity: visible ? 1 : 0 }}
            transition={{ duration: 0.42, ease: EASE }}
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
    </nav>
  )
}
