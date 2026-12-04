import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, CalendarDays, Layers, ShieldCheck, FlaskConical } from 'lucide-react'
import { buildLog, testing } from '../content/profile'
import { SectionHeading } from './ui/SectionHeading'
import { Reveal } from './ui/Reveal'
import { Metric } from './ui/Metric'

const EASE = [0.16, 1, 0.3, 1]

/**
 * The TestOps Hub build log — real numbers and milestones from the platform's
 * revision history: a stat row, a day-by-day activity calendar beside where the
 * work went, and a milestone timeline that keeps both ends of the story and
 * folds the middle.
 */
export function BuildLog() {
  return (
    <section id="build-log" className="py-20 sm:py-24 scroll-mt-24 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="shell">
        <SectionHeading kicker={buildLog.kicker} title={buildLog.title} sub={buildLog.sub} />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {buildLog.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05}>
              <Metric value={s.value} suffix={s.suffix} label={s.label} accent={i === 0} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 card overflow-hidden grid lg:grid-cols-[1.45fr_1fr]" style={{ background: 'var(--surface)' }}>
            <ActivityCalendar />
            <WorkAreas />
          </div>
        </Reveal>

        <TestPyramid />

        <Milestones />
      </div>
    </section>
  )
}

/* ── Milestones ───────────────────────────────────────────────────────
   Collapsed, the timeline keeps both ends of the story — where it started and
   where it is now — and folds the middle into one control that names what it
   holds. Same behaviour on every screen size; expanding animates the middle in
   place, and "Show fewer" folds it back without moving the reader. */
const HEAD = 4 // milestones kept at the start while collapsed (even, so two-column rows stay paired)
const TAIL = 6 // and at the end — enough to keep the demo and approval in view

function Milestones() {
  const list = buildLog.milestones
  const [open, setOpen] = useState(false)
  const tailRef = useRef(null)
  const foldRef = useRef(null)
  const anchor = useRef(null)
  const collapsible = list.length > HEAD + TAIL + 1
  const head = collapsible ? list.slice(0, HEAD) : list
  const middle = collapsible ? list.slice(HEAD, list.length - TAIL) : []
  const tail = collapsible ? list.slice(list.length - TAIL) : []
  const latest = list[list.length - 1]

  // Folding removes content above the reader. Note where the latest milestones sit
  // on screen, then — before paint — scroll by however far they moved, so they
  // stay put and the fold control appears just above them.
  const collapse = () => {
    anchor.current = tailRef.current?.getBoundingClientRect().top ?? null
    setOpen(false)
  }
  useLayoutEffect(() => {
    if (open || anchor.current == null || !tailRef.current) return
    let top = window.scrollY + tailRef.current.getBoundingClientRect().top - anchor.current
    anchor.current = null
    // on a phone the tail can be taller than the screen; then bring the fold itself into view
    const fold = foldRef.current?.getBoundingClientRect()
    if (fold) {
      const foldAt = fold.top - (top - window.scrollY)
      if (foldAt < 80 || foldAt > window.innerHeight - 60) top = window.scrollY + fold.top - window.innerHeight * 0.3
    }
    window.scrollTo({ top, behavior: 'instant' })
  }, [open])

  const grid = 'grid md:grid-cols-2 gap-x-12'
  return (
    <div className="mt-14">
      <div className="flex items-end justify-between gap-4 mb-2">
        <h3 className="eyebrow">Milestones</h3>
        <span className="font-mono text-[11px]" style={{ color: 'var(--text-faint)' }}>{list.length} releases · r{list[0].rev} → r{latest.rev}</span>
      </div>

      <ol className={grid}>
        {head.map((m, i) => <Milestone key={m.rev} m={m} i={i} latest={m === latest} />)}
      </ol>

      {collapsible && (
        <>
          <AnimatePresence initial={false}>
            {open && (
              <motion.ol
                key="middle"
                className={`${grid} overflow-hidden`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0, transition: { duration: 0 } }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                {middle.map((m, i) => <Milestone key={m.rev} m={m} i={i} latest={false} plain />)}
              </motion.ol>
            )}
          </AnimatePresence>

          {!open && (
            <div ref={foldRef} className="relative py-5">
              <span aria-hidden="true" className="absolute inset-x-0 top-1/2 border-t border-dashed" style={{ borderColor: 'var(--border-strong)' }} />
              <button
                onClick={() => setOpen(true)}
                aria-expanded={false}
                className="group relative mx-auto flex items-center gap-2.5 rounded-full pl-2 pr-4 py-1.5 text-[13.5px] font-medium transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: 'var(--bg)', border: '1px solid var(--border-strong)', color: 'var(--text)', boxShadow: 'var(--shadow)' }}
              >
                <span className="grid place-items-center h-7 min-w-7 px-1.5 rounded-full font-mono text-[12px] tabular-nums" style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', color: '#fff' }}>
                  +{middle.length}
                </span>
                <span>more milestones</span>
                <span className="hidden sm:inline font-mono text-[11.5px]" style={{ color: 'var(--text-faint)' }}>{middle[0].date} – {middle[middle.length - 1].date}</span>
                <ChevronDown size={15} className="transition-transform duration-300 group-hover:translate-y-0.5" style={{ color: 'var(--accent)' }} />
              </button>
            </div>
          )}

          <ol ref={tailRef} className={grid}>
            {tail.map((m, i) => <Milestone key={m.rev} m={m} i={i} latest={m === latest} />)}
          </ol>

          {open && (
            <div className="mt-6 flex justify-center">
              <button
                onClick={collapse}
                aria-expanded={true}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200"
                style={{ border: '1px solid var(--border)', color: 'var(--text-muted)' }}
              >
                Show fewer <ChevronUp size={15} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

function Milestone({ m, i, latest, plain }) {
  const body = (
    <div className="group relative h-full grid grid-cols-[64px_1fr] gap-4 py-4 border-b" style={{ borderColor: 'var(--border)' }}>
      <div className="pt-0.5">
        <div className="font-mono text-[12.5px] tabular-nums" style={{ color: 'var(--text-muted)' }}>{m.date}</div>
        <div className="mt-1 font-mono text-[10.5px] tabular-nums" style={{ color: 'var(--text-faint)' }}>r{m.rev}</div>
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full shrink-0 transition-transform duration-300 group-hover:scale-125"
            style={{ background: latest ? '#22c55e' : 'var(--accent)' }}
          />
          <h4 className="font-display font-semibold text-[15.5px] tracking-tight leading-snug">{m.title}</h4>
          {latest && (
            <span className="font-mono text-[10px] rounded-full px-1.5 py-0.5" style={{ color: '#22c55e', border: '1px solid color-mix(in srgb, #22c55e 45%, transparent)' }}>Latest</span>
          )}
        </div>
        <p className="mt-1 pl-4 text-[13.5px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>{m.detail}</p>
      </div>
    </div>
  )
  // rows in the two-column grid share a height, so every divider lines up
  return (
    <li className="h-full">
      {plain ? body : <Reveal className="h-full" delay={(i % 4) * 0.04}>{body}</Reveal>}
    </li>
  )
}

/* ── Activity, day by day ─────────────────────────────────────────────
   A contribution calendar: one column per week (Mon → Sun), one cell per day,
   one accent hue in four steps for magnitude. Hover, tap or use the arrow keys
   to read a day; the line under the grid always names the selected day. */
const DAY = 86400000
const FILLS = [
  'color-mix(in srgb, var(--text) 7%, transparent)',
  'color-mix(in srgb, var(--accent) 32%, transparent)',
  'color-mix(in srgb, var(--accent) 55%, transparent)',
  'color-mix(in srgb, var(--accent) 78%, transparent)',
  'var(--accent)',
]
// steps: 1–4, 5–14, 15–29, 30+ revisions
const level = (n) => (n >= 30 ? 4 : n >= 15 ? 3 : n >= 5 ? 2 : n >= 1 ? 1 : 0)
const iso = (d) => d.toISOString().slice(0, 10)
const fmt = (d, opts) => d.toLocaleDateString('en-US', { timeZone: 'UTC', ...opts })
const utc = (s) => new Date(s + 'T00:00:00Z')

function useCalendar() {
  return useMemo(() => {
    const first = utc(buildLog.firstDay)
    const last = utc(buildLog.lastDay)
    const start = new Date(first.getTime() - ((first.getUTCDay() + 6) % 7) * DAY) // back to Monday
    const days = []
    for (let d = start; d <= last; d = new Date(d.getTime() + DAY)) {
      const key = iso(d)
      days.push({ key, date: d, inRange: d >= first, count: buildLog.daily[key.slice(5)] || 0 })
    }
    const weeks = []
    for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7))
    // a month's label sits on the week that holds its 1st (and on the first week)
    const months = weeks.map((w, i) => {
      if (i === 0) return fmt(first, { month: 'short' })
      const firstOfMonth = w.find((d) => d.date.getUTCDate() === 1)
      return firstOfMonth ? fmt(firstOfMonth.date, { month: 'short' }) : ''
    })
    const active = days.filter((d) => d.count > 0)
    const busiest = active.reduce((a, b) => (b.count > a.count ? b : a), active[0])
    return { days, weeks, months, active: active.length, total: days.filter((d) => d.inRange).length, busiest }
  }, [])
}

function ActivityCalendar() {
  const cal = useCalendar()
  const lastIdx = cal.days.length - 1
  const [sel, setSel] = useState(lastIdx)
  const day = cal.days[sel]

  // arrow keys walk the calendar like a grid: ←/→ a week, ↑/↓ a day
  const move = (e) => {
    const step = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[e.key]
    if (step === undefined) return
    e.preventDefault()
    const n = sel + step
    if (n >= 0 && n <= lastIdx && cal.days[n].inRange) setSel(n)
  }

  return (
    <figure className="p-5 sm:p-7 min-w-0 border-b lg:border-b-0 lg:border-r" style={{ borderColor: 'var(--border)' }}>
      <figcaption className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <span className="inline-flex items-center gap-2 font-display font-semibold text-[15px] tracking-tight">
          <CalendarDays size={16} style={{ color: 'var(--accent)' }} />
          Activity, day by day
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px]" style={{ color: 'var(--text-faint)' }} aria-hidden="true">
          Less
          {FILLS.map((f, i) => <span key={i} className="h-2.5 w-2.5 rounded-[3px]" style={{ background: f }} />)}
          More
        </span>
      </figcaption>

      <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2.5">
        {/* month row */}
        <span />
        <div className="grid mb-1.5" style={{ gridTemplateColumns: `repeat(${cal.weeks.length}, minmax(0, 1fr))`, gap: 3 }} aria-hidden="true">
          {cal.months.map((m, i) => (
            <span key={i} className="font-mono text-[10.5px] leading-none whitespace-nowrap" style={{ color: 'var(--text-faint)' }}>{m}</span>
          ))}
        </div>

        {/* weekday labels */}
        <div className="grid font-mono text-[10px] leading-none" style={{ gridTemplateRows: 'repeat(7, minmax(0, 1fr))', gap: 3, color: 'var(--text-faint)' }} aria-hidden="true">
          {['Mon', '', 'Wed', '', 'Fri', '', ''].map((d, i) => <span key={i} className="flex items-center">{d}</span>)}
        </div>

        {/* the calendar */}
        <div
          role="grid"
          tabIndex={0}
          aria-label={`Revisions per day, ${fmt(utc(buildLog.firstDay), { month: 'long', day: 'numeric' })} to ${fmt(utc(buildLog.lastDay), { month: 'long', day: 'numeric', year: 'numeric' })}. Use the arrow keys to read each day.`}
          aria-describedby="activity-day"
          onKeyDown={move}
          onMouseLeave={() => setSel(lastIdx)}
          className="grid rounded-md"
          style={{ gridTemplateColumns: `repeat(${cal.weeks.length}, minmax(0, 1fr))`, gap: 3 }}
        >
          {/* one row per weekday (Mon → Sun), one cell per week, so the grid has
              the row → gridcell structure assistive technology expects; the rows
              are display:contents, so the layout is the same week-columns grid */}
          {[0, 1, 2, 3, 4, 5, 6].map((r) => (
            <div key={r} role="row" className="contents">
              {cal.weeks.map((w, wi) => {
                const i = wi * 7 + r
                const d = w[r]
                if (!d) return <span key={`pad-${wi}-${r}`} role="gridcell" aria-hidden="true" className="block aspect-square" />
                return (
                  <span
                    key={d.key}
                    role="gridcell"
                    aria-selected={i === sel}
                    aria-label={d.inRange ? `${fmt(d.date, { month: 'short', day: 'numeric' })}: ${d.count} revisions` : undefined}
                    onMouseEnter={() => d.inRange && setSel(i)}
                    onClick={() => d.inRange && setSel(i)}
                    className="block aspect-square rounded-[3px] transition-[box-shadow,transform] duration-150"
                    style={d.inRange ? {
                      background: FILLS[level(d.count)],
                      boxShadow: i === sel ? '0 0 0 1.5px var(--text)' : 'none',
                      transform: i === sel ? 'scale(1.12)' : 'none',
                      cursor: 'pointer',
                    } : { background: 'transparent' }}
                  />
                )
              })}
            </div>
          ))}
        </div>
      </div>

      <p id="activity-day" className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px]" aria-live="polite" style={{ color: 'var(--text-muted)' }}>
        <span className="font-mono font-semibold" style={{ color: 'var(--text)' }}>{fmt(day.date, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
        <span>· {day.count ? `${day.count} revision${day.count === 1 ? '' : 's'}` : 'no revisions'}</span>
        {sel === lastIdx && (
          <span className="font-mono text-[10.5px] rounded-full px-1.5 py-0.5" style={{ color: '#22c55e', border: '1px solid color-mix(in srgb, #22c55e 45%, transparent)' }}>Latest</span>
        )}
      </p>

      <dl className="mt-4 pt-4 border-t grid grid-cols-3 gap-3" style={{ borderColor: 'var(--border)' }}>
        {[
          [`${cal.active}/${cal.total}`, 'active days'],
          [`${buildLog.longestStreak} days`, 'longest streak'],
          [`${cal.busiest.count}`, `peak day, ${fmt(cal.busiest.date, { month: 'short', day: 'numeric' })}`],
        ].map(([v, l]) => (
          <div key={l} className="min-w-0 flex flex-col-reverse">
            <dt className="text-[11.5px] leading-snug" style={{ color: 'var(--text-faint)' }}>{l}</dt>
            <dd className="font-display font-semibold text-lg sm:text-xl tracking-tight tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
    </figure>
  )
}

/* ── Where the work went — revisions that touched each area ─────────── */
function WorkAreas() {
  const max = buildLog.areas[0][1]
  return (
    <figure className="p-5 sm:p-7 min-w-0">
      <figcaption className="mb-5">
        <span className="inline-flex items-center gap-2 font-display font-semibold text-[15px] tracking-tight">
          <Layers size={16} style={{ color: 'var(--accent)' }} />
          Where the work went
        </span>
        <span className="block mt-1 text-[12.5px]" style={{ color: 'var(--text-faint)' }}>Revisions that touched each area</span>
      </figcaption>
      <ul className="space-y-3.5">
        {buildLog.areas.map(([area, n], i) => (
          <li key={area} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1.5">
            <span className="text-[13.5px] truncate" style={{ color: 'var(--text)' }}>{area}</span>
            <span className="font-mono text-[12px] tabular-nums" style={{ color: 'var(--text-muted)' }}>{n}</span>
            <span className="col-span-2 h-1.5 rounded-full overflow-hidden" style={{ background: 'color-mix(in srgb, var(--text) 7%, transparent)' }} aria-hidden="true">
              <motion.span
                className="block h-full rounded-full"
                style={{ background: 'var(--accent)' }}
                initial={{ width: 0 }}
                whileInView={{ width: `${(n / max) * 100}%` }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.8, delay: i * 0.05, ease: EASE }}
              />
            </span>
          </li>
        ))}
      </ul>
    </figure>
  )
}

/* ── How it's tested — a test pyramid, narrowest (and most real) on top ── */
function TestPyramid() {
  const n = testing.layers.length
  return (
    <Reveal delay={0.05}>
      <div className="mt-5 card overflow-hidden grid lg:grid-cols-[1.45fr_1fr]" style={{ background: 'var(--surface)' }}>
        <figure className="p-5 sm:p-7 min-w-0 border-b lg:border-b-0 lg:border-r" style={{ borderColor: 'var(--border)' }}>
          <figcaption className="mb-5 inline-flex items-center gap-2 font-display font-semibold text-[15px] tracking-tight">
            <FlaskConical size={16} style={{ color: 'var(--accent)' }} />
            {testing.title}
          </figcaption>
          <ol className="flex flex-col items-center gap-1.5">
            {testing.layers.map((l, i) => {
              const width = 46 + (i / (n - 1)) * 54 // 46% at the top → 100% at the base
              return (
                <motion.li
                  key={l.label}
                  className="relative flex items-center justify-between gap-3 rounded-lg px-3.5 sm:px-4 py-2.5"
                  style={{
                    width: `${width}%`,
                    minWidth: 'min(100%, 165px)',
                    background: `color-mix(in srgb, var(--accent) ${34 - i * 7}%, var(--surface-2))`,
                    border: '1px solid color-mix(in srgb, var(--accent) 35%, transparent)',
                  }}
                  initial={{ opacity: 0, scaleX: 0.6 }}
                  whileInView={{ opacity: 1, scaleX: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: 0.1 + (n - 1 - i) * 0.09, ease: EASE }}
                >
                  <span className="min-w-0">
                    <span className="block font-display font-semibold text-[14px] tracking-tight leading-tight">{l.label}</span>
                    <span className="block font-mono text-[10.5px] mt-0.5" style={{ color: 'var(--text-faint)' }}>{l.tool}</span>
                  </span>
                  <span className="font-display font-semibold text-lg sm:text-xl tabular-nums tracking-tight">
                    {l.value.toLocaleString('en-US')}{l.suffix || ''}
                  </span>
                </motion.li>
              )
            })}
          </ol>
        </figure>
        <div className="p-5 sm:p-7 min-w-0 flex flex-col">
          <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>{testing.sub}</p>
          <ul className="mt-4 space-y-2.5">
            {testing.layers.map((l) => (
              <li key={l.label} className="grid grid-cols-[minmax(0,1fr)] text-[13px] leading-snug">
                <span className="font-medium" style={{ color: 'var(--text)' }}>{l.label}</span>
                <span style={{ color: 'var(--text-muted)' }}>{l.note}</span>
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-5 flex items-start gap-2 text-[13px] leading-snug" style={{ color: 'var(--text)' }}>
            <ShieldCheck size={16} className="shrink-0 mt-px" style={{ color: '#22c55e' }} />
            {testing.gate}
          </p>
        </div>
      </div>
    </Reveal>
  )
}
