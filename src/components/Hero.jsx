import { useState, useRef } from 'react'
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion'
import { Flame, Linkedin, Mail, Github, ArrowUpRight, Layers, Boxes, MapPin, Download } from 'lucide-react'
import { profile, heroCards } from '../content/profile'
import { useCountUp } from '../lib/hooks'
import { Magnetic } from './ui/Magnetic'

const ease = [0.16, 1, 0.3, 1]
const icons = { Layers, Boxes }

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
}
const rise = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}
// the profile card holds the portrait — the page's largest paint — so it slides
// in without starting transparent; the photo shows as soon as the page mounts
const riseCard = {
  hidden: { y: 26 },
  show: { y: 0, transition: { duration: 0.8, ease } },
}

export function Hero() {
  const { scrollY } = useScroll()
  const heroY = useSpring(useTransform(scrollY, [0, 800], [0, -110]), { stiffness: 120, damping: 30, mass: 0.4 })
  return (
    <section id="top" className="relative pt-20 sm:pt-24 pb-16 lg:min-h-screen lg:flex lg:flex-col lg:justify-center">
      <div className="shell">
        <motion.div style={{ y: heroY }}>
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid lg:grid-cols-[330px_1fr] gap-8 lg:gap-14 items-center"
        >
          {/* ── LEFT: profile card ───────────────────────────── */}
          <motion.div variants={riseCard}>
            <ProfileCard />
          </motion.div>

          {/* ── RIGHT: title + stats + feature cards ─────────── */}
          <div className="flex flex-col justify-center">
            <motion.div variants={rise} className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-5">
              <a href="#rollout" className="news-pill group">
                <span className="news-pill__tag">Nov 2026</span>
                <span className="sm:hidden">Approved for in-house rollout</span>
                <span className="hidden sm:inline">TestOps Hub approved for in-house rollout</span>
                <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: 'var(--accent)' }} />
              </a>
              {profile.available && (
                <span className="inline-flex items-center gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping" style={{ background: '#22c55e' }} />
                    <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: '#22c55e' }} />
                  </span>
                  Available for work
                </span>
              )}
            </motion.div>

            {/* big two-line title */}
            <h1 aria-label="Software Tester" className="font-display font-semibold tracking-[-0.03em] leading-[0.86] text-[3.2rem] sm:text-[4.4rem] xl:text-[5.2rem]">
              <span className="block overflow-hidden">
                <motion.span className="block title-sheen" variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.9, ease } } }}>
                  SOFTWARE
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span className="block ghost" variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.9, ease } } }}>
                  TESTER
                </motion.span>
              </span>
            </h1>

            <motion.p variants={rise} className="mt-5 max-w-xl text-[15px] sm:text-[17px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {profile.intro}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={rise} className="mt-6 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.12}>
                <a
                  href={profile.resumeUrl}
                  download={profile.resumeName}
                  className="btn btn-primary"
                  aria-label="Download résumé (PDF)"
                >
                  <Download size={17} /> Download résumé
                </a>
              </Magnetic>
              <a href="#contact" className="btn btn-ghost">
                Get in touch <ArrowUpRight size={16} />
              </a>
            </motion.div>

            {/* stats */}
            <motion.div variants={rise} className="mt-6 flex flex-wrap gap-x-12 gap-y-5">
              {profile.stats.map((s) => (
                <Stat key={s.label} {...s} />
              ))}
            </motion.div>

            {/* feature cards */}
            <motion.div variants={rise} className="mt-6 grid sm:grid-cols-2 gap-4">
              {heroCards.map((c) => (
                <FeatureCard key={c.label} {...c} />
              ))}
            </motion.div>
          </div>
        </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function ProfileCard() {
  const [imgOk, setImgOk] = useState(true)
  const ref = useRef(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 200, damping: 20, mass: 0.4 })
  const sry = useSpring(ry, { stiffness: 200, damping: 20, mass: 0.4 })
  const onMove = (e) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 9)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 9)
  }
  const onLeave = () => { rx.set(0); ry.set(0) }
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      className="profile-card relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-none mx-auto lg:mx-0 p-4 sm:p-5 flex flex-col text-center overflow-hidden"
    >
      {/* top decorative dashed arc */}
      <svg className="absolute left-5 right-5 top-2 pointer-events-none" style={{ width: 'calc(100% - 40px)' }} height="54" viewBox="0 0 300 54" fill="none" preserveAspectRatio="none">
        <path d="M6 48 C 70 6, 230 6, 294 30" stroke="var(--accent)" strokeWidth="2.5" strokeDasharray="4 7" strokeLinecap="round" opacity="0.9" />
      </svg>

      {/* portrait — a fixed 4:5 head-and-shoulders frame. The source photo is ~7:10, so a 4:5 window
          only trims a little jacket at the bottom and a sliver of wall above the hair: the crop is the
          same on every screen and the face can never be cut, whatever the card's width or the viewport's
          height. (Never size this frame from vh or let it flex — a short, wide box is what clips faces.) */}
      <div className="portrait-frame relative rounded-[18px] overflow-hidden aspect-[4/5]">
        {imgOk ? (
          <img
            src="/portrait-640.webp"
            srcSet="/portrait-640.webp 640w, /portrait.webp 820w"
            sizes="(min-width: 1024px) 330px, 340px"
            alt={`${profile.name} — ${profile.role}`}
            className="portrait-img"
            width="640"
            height="915"
            fetchpriority="high"
            decoding="async"
            onError={() => setImgOk(false)}
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center font-display font-bold text-7xl" style={{ color: 'rgba(255,255,255,0.55)' }}>JR</span>
        )}
      </div>

      <p className="mt-4 font-display font-bold text-[1.6rem] tracking-tight" style={{ color: 'var(--paper-ink)' }}>
        {profile.name}
      </p>

      {/* centered flame badge on a dashed curl (à la the reference) */}
      <div className="relative mt-2 mb-0 h-10 grid place-items-center">
        <svg className="absolute inset-x-0 top-0 mx-auto pointer-events-none" width="140" height="46" viewBox="0 0 140 46" fill="none">
          <path d="M70 6 C 70 30, 30 30, 14 42" stroke="var(--accent)" strokeWidth="2.5" strokeDasharray="4 7" strokeLinecap="round" opacity="0.85" />
        </svg>
        <div
          className="relative grid place-items-center h-9 w-9 rounded-full shadow-lg flame-bob"
          style={{ background: 'var(--accent)', color: '#fff' }}
        >
          <Flame size={16} />
        </div>
      </div>

      <p className="mt-1.5 mx-auto max-w-[15rem] text-[14px] leading-relaxed" style={{ color: 'var(--paper-muted)' }}>
        Enterprise QA for law-enforcement and forensic software, and builder of TestOps Hub.
      </p>

      <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[13.5px]" style={{ color: 'var(--paper-muted)' }}>
        <MapPin size={14} /> {profile.location}
      </div>

      <div className="mt-4 mb-0 flex items-center justify-center gap-2.5">
        <Social href={profile.linkedin} label="LinkedIn"><Linkedin size={17} /></Social>
        <Social href="#contact" label="Email"><Mail size={17} /></Social>
        {profile.github && <Social href={profile.github} label="GitHub"><Github size={17} /></Social>}
      </div>
    </motion.div>
  )
}

function Social({ href, children, label }) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      aria-label={label}
      className="grid place-items-center h-10 w-10 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
      style={{ background: 'transparent', border: '1.5px solid rgba(22,26,34,0.16)', color: 'var(--accent)' }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'var(--accent)'
        e.currentTarget.style.color = '#fff'
        e.currentTarget.style.borderColor = 'var(--accent)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'transparent'
        e.currentTarget.style.color = 'var(--accent)'
        e.currentTarget.style.borderColor = 'rgba(22,26,34,0.16)'
      }}
    >
      {children}
    </a>
  )
}

function Stat({ value, label, compact }) {
  const [ref, display] = useCountUp(value, { compact })
  return (
    <div ref={ref}>
      <div className="font-display font-semibold tracking-tight tabular-nums text-[2rem] sm:text-[2.6rem] leading-none">
        {display}
        <span style={{ color: 'var(--accent)' }}>+</span>
      </div>
      <div className="eyebrow mt-2">{label}</div>
    </div>
  )
}

function FeatureCard({ label, icon, color }) {
  const Icon = icons[icon] || Layers
  const tone = color === 'lime' ? 'var(--accent-2)' : 'var(--accent)'
  const spot = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <Magnetic strength={0.12}>
      <a
        href="#skills"
        onMouseMove={spot}
        className="feature-card group block p-5 h-28 sm:h-32"
        style={{
          '--tone': tone,
          background: `linear-gradient(155deg, color-mix(in srgb, ${tone} 30%, var(--surface)), var(--surface) 72%)`,
          borderColor: `color-mix(in srgb, ${tone} 55%, var(--border))`,
        }}
      >
        <div className="relative z-10 flex flex-col justify-between h-full">
          <span className="grid place-items-center h-11 w-11 rounded-xl" style={{ background: `color-mix(in srgb, ${tone} 30%, transparent)`, border: `1px solid color-mix(in srgb, ${tone} 60%, transparent)`, color: tone }}>
            <Icon size={22} />
          </span>
          <div className="flex items-end justify-between gap-3">
            <span className="font-display font-semibold leading-snug text-[15px] sm:text-base pr-2" style={{ color: 'var(--text)' }}>
              {label}
            </span>
            <span
              className="grid place-items-center h-9 w-9 rounded-full shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              style={{ border: `1.5px solid color-mix(in srgb, ${tone} 55%, transparent)`, color: tone }}
            >
              <ArrowUpRight size={18} />
            </span>
          </div>
        </div>
      </a>
    </Magnetic>
  )
}
