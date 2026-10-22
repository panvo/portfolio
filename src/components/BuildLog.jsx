import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, CalendarDays, Layers } from 'lucide-react'
import { buildLog } from '../content/profile'
import { SectionHeading } from './ui/SectionHeading'
import { Reveal } from './ui/Reveal'
import { Metric } from './ui/Metric'

const EASE = [0.16, 1, 0.3, 1]
const MOBILE_VISIBLE = 6

/**
 * The TestOps Hub build log — real numbers and milestones from the platform's
 * revision history: a stat row, a day-by-day activity calendar beside where the
 * work went, and a milestone timeline (two columns on desktop; collapsed to the
 * first few on phones).
 */
export function BuildLog() {
  const [all, setAll] = useState(false)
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

        <ol className="mt-12 grid md:grid-cols-2 gap-x-12">
          {buildLog.milestones.map((m, i) => {
            const hiddenOnPhone = !all && i >= MOBILE_VISIBLE
            const last = i === buildLog.milestones.length - 1
            return (
              <li key={m.rev} className={`${hiddenOnPhone ? 'hidden md:block' : ''}`}>
                <Reveal delay={(i % 8) * 0.03}>
                  <div className="group relative grid grid-cols-[64px_1fr] gap-4 py-4 border-b" style={{ borderColor: 'var(--border)' }}>
                    <div className="pt-0.5">
                      <div className="font-mono text-[12.5px] tabular-nums" style={{ color: 'var(--text-muted)' }}>{m.date}</div>
                      <div className="mt-1 font-mono text-[10.5px] tabular-nums" style={{ color: 'var(--text-faint)' }}>r{m.rev}</div>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-full shrink-0 transition-transform duration-300 group-hover:scale-125"
                          style={{ background: last ? '#22c55e' : 'var(--accent)' }}
                        />
                        <h3 className="font-display font-semibold text-[15.5px] tracking-tight leading-snug">{m.title}</h3>
                        {last && (
                          <span className="font-mono text-[10px] rounded-full px-1.5 py-0.5" style={{ color: '#22c55e', border: '1px solid color-mix(in srgb, #22c55e 45%, transparent)' }}>Latest</span>
                        )}
                      </div>
                      <p className="mt-1 pl-4 text-[13.5px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>{m.detail}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>

        {!all && buildLog.milestones.length > MOBILE_VISIBLE && (
          <button
            onClick={() => setAll(true)}
            className="md:hidden mt-5 btn btn-ghost w-full justify-center"
          >
            Show all {buildLog.milestones.length} milestones <ChevronDown size={16} />
          </button>
        )}
      </div>
    </section>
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
          className="grid grid-flow-col rounded-md"
          style={{ gridTemplateColumns: `repeat(${cal.weeks.length}, minmax(0, 1fr))`, gridTemplateRows: 'repeat(7, auto)', gap: 3 }}
        >
          {cal.days.map((d, i) => (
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
