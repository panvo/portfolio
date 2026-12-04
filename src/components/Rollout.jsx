import { Fragment } from 'react'
import { motion } from 'framer-motion'
import {
  CalendarCheck, FlaskConical, Brain, Users, Server, Cpu, Database, CloudOff, Lock,
  Check, ShieldCheck, Radio,
} from 'lucide-react'
import { rollout } from '../content/profile'
import { Reveal, RevealGroup, RevealItem } from './ui/Reveal'

const EASE = [0.16, 1, 0.3, 1]
const VIEW = { once: true, margin: '-80px' }
const ICONS = { Users, Server, Cpu, Database }
const GREEN = '#22c55e'

/**
 * The approval — the Nov 2026 leadership demo, the decision to run TestOps Hub
 * on-premises with local AI, and the work that made that install a setting
 * rather than a rewrite. Every item comes from the platform's revision history.
 */
export function Rollout() {
  const { demo } = rollout
  return (
    <section id="rollout" className="py-20 sm:py-24 scroll-mt-24 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="shell">
        {/* heading — three beats, the middle one stamped in the accent */}
        <div className="mb-12 sm:mb-14">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 block shrink-0" style={{ background: 'var(--accent)' }} />
              <span className="eyebrow">{rollout.kicker}</span>
            </div>
          </Reveal>
          {/* the heading is what the in-view check watches; each word starts clipped below its mask */}
          <motion.h2 initial="hidden" whileInView="show" viewport={VIEW} className="font-display text-[2.4rem] sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.02]">
            {rollout.title.map((w, i) => (
              <Fragment key={w}>
              <span className="inline-block overflow-hidden align-bottom pb-[0.06em]">
                <motion.span
                  className="inline-block"
                  style={i === 1 ? { color: 'var(--accent-text)' } : i === 2 ? { color: 'var(--text-muted)' } : undefined}
                  variants={{ hidden: { y: '105%' }, show: { y: 0, transition: { duration: 0.85, delay: 0.08 + i * 0.14, ease: EASE } } }}
                >
                  {w}
                </motion.span>
              </span>
              {/* a real space, so readers, search and copy-paste see three words */}
              {i < rollout.title.length - 1 && ' '}
              </Fragment>
            ))}
          </motion.h2>
          <Reveal delay={0.3}>
            <p className="mt-5 max-w-2xl text-[15px] sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {rollout.sub}
            </p>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.08fr] gap-5">
          {/* ── the demo ─────────────────────────────────────── */}
          <Reveal className="h-full">
            <article className="card relative h-full overflow-hidden p-6 sm:p-8 flex flex-col" style={{ background: 'var(--bg-soft)' }}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip !py-1 !px-3 !text-[12.5px] inline-flex items-center gap-1.5">
                  <CalendarCheck size={14} style={{ color: 'var(--accent)' }} /> {demo.date}
                </span>
                <span className="chip !py-1 !px-3 !text-[12.5px] inline-flex items-center gap-1.5">
                  <Radio size={14} style={{ color: GREEN }} /> Live walkthrough
                </span>
              </div>

              <h3 className="mt-6 eyebrow">In the room</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {demo.audience.map((a) => (
                  <li key={a} className="inline-flex items-center gap-2 rounded-full pl-1 pr-3 py-1 text-[13px]" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
                    <span className="grid place-items-center h-6 w-6 rounded-full font-mono text-[10px] font-semibold" style={{ background: 'color-mix(in srgb, var(--accent) 18%, transparent)', color: 'var(--accent-text)' }}>
                      {a.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase()}
                    </span>
                    {a}
                  </li>
                ))}
              </ul>

              <h3 className="mt-6 eyebrow">What I showed</h3>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {[
                  { name: 'Test Studio', Icon: FlaskConical, d: 'Requirement → reviewed scenarios' },
                  { name: 'Cortex', Icon: Brain, d: 'Answers from years of QA docs' },
                ].map(({ name, Icon, d }) => (
                  <div key={name} className="rounded-xl p-3.5" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
                    <div className="flex items-center gap-2 font-display font-semibold text-[15px] tracking-tight">
                      <Icon size={16} style={{ color: 'var(--accent)' }} /> {name}
                    </div>
                    <p className="mt-1 text-[12.5px] leading-snug" style={{ color: 'var(--text-muted)' }}>{d}</p>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-[14.5px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>{demo.story}</p>

              {/* the verdict — stamped in */}
              <div className="mt-auto pt-7 flex flex-col sm:flex-row sm:items-center gap-5">
                <motion.div
                  className="shrink-0 self-start inline-flex items-center gap-2 rounded-lg px-4 py-2 font-display font-bold uppercase tracking-[0.14em] text-[17px]"
                  style={{ color: GREEN, border: `2.5px solid ${GREEN}`, boxShadow: `inset 0 0 0 3px color-mix(in srgb, ${GREEN} 18%, transparent)`, rotate: -5 }}
                  initial={{ scale: 1.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={VIEW}
                  transition={{ type: 'spring', stiffness: 420, damping: 18, delay: 0.35 }}
                >
                  <Check size={18} strokeWidth={3} /> {demo.verdict}
                </motion.div>
                <p className="text-[14px] leading-relaxed" style={{ color: 'var(--text)' }}>{demo.decision}</p>
              </div>
            </article>
          </Reveal>

          {/* ── where the data will live ─────────────────────── */}
          <Reveal delay={0.08} className="h-full">
            <figure className="card relative h-full overflow-hidden p-6 sm:p-8 flex flex-col" style={{ background: 'var(--bg-soft)' }}>
              <figcaption className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-display font-semibold text-[15px] tracking-tight">
                  <ShieldCheck size={16} style={{ color: 'var(--accent)' }} /> Where the data will live
                </span>
                <span className="font-mono text-[10.5px]" style={{ color: 'var(--text-faint)' }}>after the install</span>
              </figcaption>

              <OfficeDiagram />

              <div className="mt-4 flex items-center gap-3 rounded-xl px-4 py-3" style={{ border: '1px dashed var(--border-strong)', opacity: 0.85 }}>
                <span className="grid place-items-center h-8 w-8 rounded-lg shrink-0" style={{ background: 'color-mix(in srgb, #ef4444 14%, transparent)', color: '#ef4444' }}>
                  <CloudOff size={16} />
                </span>
                <span className="text-[13px] leading-snug" style={{ color: 'var(--text-muted)' }}>
                  <span className="line-through decoration-[1.5px]" style={{ textDecorationColor: '#ef4444' }}>Cloud AI</span>
                  {' '}— switched off for restricted data. The deployment lists only the local model, so no cloud model can be reached.
                </span>
              </div>
            </figure>
          </Reveal>
        </div>

        <PathToProduction />

        {/* ── what was built so the install is a setting ───── */}
        <div className="mt-14">
          <Reveal>
            <div className="flex items-end justify-between flex-wrap gap-3 mb-5">
              <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight">Groundwork already in place for the install</h3>
              <span className="font-mono text-[11px]" style={{ color: 'var(--text-faint)' }}>{rollout.ready.length} pieces · Nov 6 → Dec 3</span>
            </div>
          </Reveal>
          <RevealGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3" stagger={0.05}>
            {rollout.ready.map((r) => (
              <RevealItem key={r.title} className="h-full">
                <div className="card h-full p-4 sm:p-5 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-[color:var(--border-strong)]">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-px grid place-items-center h-5 w-5 rounded-full shrink-0" style={{ background: `color-mix(in srgb, ${GREEN} 16%, transparent)`, color: GREEN }}>
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <h4 className="flex-1 font-display font-semibold text-[15px] tracking-tight leading-snug">{r.title}</h4>
                    <span className="mt-0.5 font-mono text-[10.5px] whitespace-nowrap" style={{ color: 'var(--text-faint)' }}>{r.date}</span>
                  </div>
                  <p className="mt-1.5 pl-[30px] text-[13px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>{r.detail}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}

/* The office boundary: the team reaches one server, which alone talks to the
   local model and the database. Dots travel the links to show the data path. */
function OfficeDiagram() {
  const [team, app, ai, db] = rollout.architecture.inside
  return (
    <div className="relative mt-5 flex-1 flex flex-col justify-center rounded-2xl p-4 sm:p-6 pt-9 sm:pt-10" style={{ border: '1.5px dashed color-mix(in srgb, var(--accent) 60%, transparent)', background: 'color-mix(in srgb, var(--accent) 4%, transparent)' }}>
      <span className="absolute -top-3 left-4 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em]" style={{ background: 'var(--bg-soft)', border: '1px solid color-mix(in srgb, var(--accent) 60%, transparent)', color: 'var(--accent-text)' }}>
        <Lock size={11} /> Office network
      </span>

      <div className="flex flex-col items-center">
        <Node {...team} />
        <Link />
        <Node {...app} highlight />
        {/* the fork to the model and the database */}
        <div className="relative w-full max-w-[460px] h-7" aria-hidden="true">
          <span className="absolute left-1/2 top-0 h-3 w-px" style={{ background: 'var(--border-strong)' }} />
          <span className="absolute left-1/4 right-1/4 top-3 h-px" style={{ background: 'var(--border-strong)' }} />
          <span className="absolute left-1/4 top-3 bottom-0 w-px" style={{ background: 'var(--border-strong)' }} />
          <span className="absolute right-1/4 top-3 bottom-0 w-px" style={{ background: 'var(--border-strong)' }} />
        </div>
        <div className="grid grid-cols-2 gap-3 w-full max-w-[460px]">
          <Node {...ai} />
          <Node {...db} />
        </div>
      </div>

      <p className="mt-5 text-center font-mono text-[11px] tracking-wide" style={{ color: 'var(--text-faint)' }}>
        Client data · Cortex documents · Test Studio extractions — never leave the building
      </p>
    </div>
  )
}

function Node({ label, sub, icon, highlight }) {
  const Icon = ICONS[icon] || Server
  return (
    <div
      className="relative z-[1] w-full max-w-[260px] mx-auto flex items-center gap-3 rounded-xl px-3 sm:px-3.5 py-3"
      style={{
        background: highlight ? 'linear-gradient(135deg, color-mix(in srgb, var(--accent) 22%, var(--bg-soft)), var(--bg-soft))' : 'var(--bg-soft)',
        border: `1px solid ${highlight ? 'color-mix(in srgb, var(--accent) 55%, transparent)' : 'var(--border-strong)'}`,
        boxShadow: highlight ? '0 10px 30px -14px color-mix(in srgb, var(--accent) 70%, transparent)' : 'none',
      }}
    >
      <span className="hidden sm:grid place-items-center h-9 w-9 rounded-lg shrink-0" style={{ background: 'color-mix(in srgb, var(--accent) 16%, transparent)', color: 'var(--accent)' }}>
        <Icon size={17} />
      </span>
      <span className="min-w-0 text-left">
        <span className="block font-display font-semibold text-[14px] tracking-tight leading-tight">{label}</span>
        <span className="block mt-0.5 text-[11.5px] leading-snug" style={{ color: 'var(--text-faint)' }}>{sub}</span>
      </span>
    </div>
  )
}

function Link() {
  return (
    <span className="relative block h-8 w-px overflow-hidden" style={{ background: 'var(--border-strong)' }} aria-hidden="true">
      <span className="flow-dot" />
    </span>
  )
}

/* Demo → approval → hardening → install → rollout, with today marked. */
function PathToProduction() {
  const steps = rollout.path
  const done = steps.filter((s) => s.state === 'done').length
  const nowIdx = steps.findIndex((s) => s.state === 'now')
  const fill = ((nowIdx >= 0 ? nowIdx : done - 1) / (steps.length - 1)) * 100
  return (
    <Reveal delay={0.05}>
      <div className="mt-5 card p-6 sm:p-8" style={{ background: 'var(--surface)' }}>
        <div className="flex items-center justify-between gap-3 mb-6">
          <h3 className="eyebrow">Path to production</h3>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px]" style={{ color: 'var(--accent-text)' }}>
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping" style={{ background: 'var(--accent)' }} />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
            </span>
            Now: {steps[nowIdx]?.label}
          </span>
        </div>
        <ol className="relative grid gap-5 md:gap-0 md:grid-cols-5">
          {/* the rail (desktop) */}
          <span className="hidden md:block absolute top-[13px] left-[10%] right-[10%] h-[2px] rounded-full" style={{ background: 'var(--border)' }} aria-hidden="true" />
          <motion.span
            className="hidden md:block absolute top-[13px] left-[10%] h-[2px] rounded-full origin-left"
            style={{ background: `linear-gradient(90deg, ${GREEN}, var(--accent))`, width: `${fill * 0.8}%` }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={VIEW}
            transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
            aria-hidden="true"
          />
          {steps.map((s) => {
            const isDone = s.state === 'done'
            const isNow = s.state === 'now'
            return (
              <li key={s.label} className="relative flex md:flex-col items-center md:text-center gap-3 md:gap-2.5">
                <span
                  className="relative z-[1] grid place-items-center h-7 w-7 rounded-full shrink-0"
                  style={{
                    background: isDone ? GREEN : isNow ? 'var(--accent)' : 'var(--bg-soft)',
                    border: isDone || isNow ? 'none' : '1.5px solid var(--border-strong)',
                    color: '#fff',
                    boxShadow: isNow ? '0 0 0 5px color-mix(in srgb, var(--accent) 22%, transparent)' : 'none',
                  }}
                >
                  {isDone ? <Check size={14} strokeWidth={3} /> : isNow ? <span className="h-2 w-2 rounded-full bg-white" /> : null}
                </span>
                <span className="min-w-0">
                  <span className="block font-display font-semibold text-[14.5px] tracking-tight" style={{ color: isDone || isNow ? 'var(--text)' : 'var(--text-muted)' }}>{s.label}</span>
                  <span className="block font-mono text-[11px] mt-0.5" style={{ color: 'var(--text-faint)' }}>{s.note}</span>
                </span>
              </li>
            )
          })}
        </ol>
      </div>
    </Reveal>
  )
}
