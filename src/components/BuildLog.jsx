import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, GitCommitHorizontal } from 'lucide-react'
import { buildLog } from '../content/profile'
import { SectionHeading } from './ui/SectionHeading'
import { Reveal } from './ui/Reveal'
import { Metric } from './ui/Metric'

const EASE = [0.16, 1, 0.3, 1]
const MOBILE_VISIBLE = 6

/**
 * The TestOps Hub build log — real numbers and milestones from the platform's
 * revision history: a stat row, a weekly-revisions bar chart, and a milestone
 * timeline (two columns on desktop; collapsed to the first few on phones).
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
          <WeeklyChart weekly={buildLog.weekly} weekStart={buildLog.weekStart} />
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

/* Revisions per week — a single-series bar chart. One accent hue (magnitude, not
   identity), thin bars with rounded data-ends on a shared baseline, a hover
   tooltip per bar, and a visually-hidden table for screen readers. */
function WeeklyChart({ weekly, weekStart }) {
  const [hover, setHover] = useState(null)
  const max = Math.max(...weekly)
  const start = new Date(weekStart + 'T00:00:00')
  const label = (i) => {
    const d = new Date(start)
    d.setDate(d.getDate() + i * 7)
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }
  const peak = weekly.indexOf(max)
  const H = 120

  return (
    <figure className="mt-12 card p-5 sm:p-7" style={{ background: 'var(--surface)' }}>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
        <span className="inline-flex items-center gap-2 font-display font-semibold text-[15px] tracking-tight">
          <GitCommitHorizontal size={16} style={{ color: 'var(--accent)' }} />
          Revisions per week
        </span>
        <span className="font-mono text-[11.5px]" style={{ color: 'var(--text-faint)' }}>
          Busiest week · {label(peak)} · {max} revisions
        </span>
      </figcaption>

      <div className="relative" onMouseLeave={() => setHover(null)}>
        {/* recessive gridline at the peak */}
        <div className="absolute inset-x-0 top-0 border-t border-dashed" style={{ borderColor: 'var(--border)' }} aria-hidden="true" />
        <div className="flex items-end gap-[2px] sm:gap-1" style={{ height: H }} aria-hidden="true">
          {weekly.map((v, i) => {
            const h = Math.max(3, Math.round((v / max) * H))
            const on = hover === i
            return (
              <div
                key={i}
                className="relative flex-1 h-full flex items-end cursor-default"
                onMouseEnter={() => setHover(i)}
              >
                <motion.span
                  className="block w-full rounded-t-[4px]"
                  style={{
                    background: 'var(--accent)',
                    opacity: hover === null || on ? 1 : 0.45,
                    transition: 'opacity 160ms ease',
                  }}
                  initial={{ height: 0 }}
                  whileInView={{ height: h }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.7, delay: i * 0.025, ease: EASE }}
                />
                {on && (
                  <span
                    className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[12px] font-mono z-10 pointer-events-none"
                    style={{ background: 'var(--text)', color: 'var(--bg)', boxShadow: 'var(--shadow)' }}
                  >
                    Week of {label(i)} · <b>{v}</b>
                  </span>
                )}
              </div>
            )
          })}
        </div>
        <div className="mt-2.5 flex justify-between font-mono text-[10.5px]" style={{ color: 'var(--text-faint)' }} aria-hidden="true">
          <span>{label(0)}</span>
          <span>{label(weekly.length - 1)}</span>
        </div>
      </div>

      <table className="sr-only">
        <caption>Revisions per week</caption>
        <thead><tr><th>Week of</th><th>Revisions</th></tr></thead>
        <tbody>
          {weekly.map((v, i) => (
            <tr key={i}><td>{label(i)}</td><td>{v}</td></tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
