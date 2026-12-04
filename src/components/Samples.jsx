import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ClipboardList, ShieldAlert, Database, CalendarRange, Info } from 'lucide-react'
import { samples } from '../content/profile'
import { SectionHeading } from './ui/SectionHeading'
import { Reveal } from './ui/Reveal'

const EASE = [0.16, 1, 0.3, 1]

const TABS = [
  { id: 'design', label: 'Test design', Icon: ClipboardList },
  { id: 'risks', label: 'Risk coverage', Icon: ShieldAlert },
  { id: 'sql', label: 'SQL validation', Icon: Database },
  { id: 'plan', label: 'Plan & exit criteria', Icon: CalendarRange },
]

const TYPE_TONE = { Boundary: 'var(--accent)', Security: '#ef4444', 'Happy path': '#22c55e' }

/**
 * Sample QA work — excerpts from a fictional manual test pack, so a reviewer
 * sees the testing itself (design, risk, SQL, exit criteria), not only the
 * tools. Tabs follow the WAI-ARIA tabs pattern: arrow keys, Home and End.
 */
export function Samples() {
  const [tab, setTab] = useState('design')
  const refs = useRef({})

  const onKey = (e) => {
    const i = TABS.findIndex((t) => t.id === tab)
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: TABS.length - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const t = TABS[(next + TABS.length) % TABS.length]
    setTab(t.id)
    refs.current[t.id]?.focus()
  }

  return (
    <section id="samples" className="py-20 sm:py-24 scroll-mt-24 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="shell">
        <SectionHeading kicker={samples.kicker} title={samples.title} sub={samples.sub} />

        <Reveal>
          <ul className="flex flex-wrap gap-2 -mt-4 mb-6" aria-label="Test pack at a glance">
            {samples.facts.map((f) => (
              <li key={f} className="chip !py-1 !px-3 !text-[12.5px] font-mono">{f}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="card overflow-hidden" style={{ background: 'var(--bg-soft)' }}>
            <div role="tablist" aria-label="Sample work" onKeyDown={onKey} className="grid grid-cols-2 md:grid-cols-4 border-b" style={{ borderColor: 'var(--border)' }}>
              {TABS.map(({ id, label, Icon }) => {
                const on = tab === id
                return (
                  <button
                    key={id}
                    ref={(el) => { refs.current[id] = el }}
                    role="tab"
                    id={`sample-tab-${id}`}
                    aria-selected={on}
                    aria-controls={`sample-panel-${id}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setTab(id)}
                    className="relative flex items-center justify-center gap-2 px-3 py-3.5 text-[13.5px] font-medium transition-colors"
                    style={{ color: on ? 'var(--text)' : 'var(--text-muted)', background: on ? 'var(--surface-2)' : 'transparent' }}
                  >
                    <Icon size={15} style={{ color: on ? 'var(--accent)' : 'currentColor' }} />
                    {label}
                    {on && <motion.span layoutId="sample-tab-bar" className="absolute inset-x-3 bottom-0 h-[2px] rounded-full" style={{ background: 'var(--accent)' }} />}
                  </button>
                )
              })}
            </div>

            <div role="tabpanel" id={`sample-panel-${tab}`} aria-labelledby={`sample-tab-${tab}`} tabIndex={0} className="p-5 sm:p-8 outline-offset-[-2px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25, ease: EASE }}>
                  {tab === 'design' && <Design />}
                  {tab === 'risks' && <Risks />}
                  {tab === 'sql' && <Sql />}
                  {tab === 'plan' && <Plan />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const Label = ({ children }) => <h3 className="eyebrow mb-3">{children}</h3>

function Design() {
  const { requirement: r, cases, note } = samples.design
  return (
    <div className="grid lg:grid-cols-[0.85fr_1.4fr] gap-6 lg:gap-8">
      <div>
        <Label>Requirement</Label>
        <div className="rounded-xl p-4 sm:p-5" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[12px]" style={{ color: 'var(--text-faint)' }}>
            <span style={{ color: 'var(--accent-text)' }}>{r.id}</span> · traces to {r.source}
          </div>
          <p className="mt-2 font-display font-semibold text-[16px] tracking-tight leading-snug">{r.title}</p>
          <p className="mt-2 text-[13.5px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>{r.text}</p>
        </div>
        <p className="mt-4 flex gap-2 text-[13px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          <Info size={15} className="shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
          {note}
        </p>
      </div>
      <div className="min-w-0">
        <Label>Scenarios — boundaries first</Label>
        <ol className="divide-y rounded-xl overflow-hidden" style={{ border: '1px solid var(--border)', borderColor: 'var(--border)' }}>
          {cases.map((c) => (
            <li key={c.id} className="grid sm:grid-cols-[150px_1fr] gap-x-4 gap-y-1.5 p-3.5 sm:p-4" style={{ borderColor: 'var(--border)' }}>
              <div className="flex sm:flex-col items-center sm:items-start gap-2 sm:gap-1.5">
                <span className="font-mono text-[12px]" style={{ color: 'var(--text-muted)' }}>{c.id}</span>
                <span className="rounded-full px-2 py-0.5 font-mono text-[11px]" style={{ color: TYPE_TONE[c.type], border: `1px solid color-mix(in srgb, ${TYPE_TONE[c.type]} 45%, transparent)` }}>{c.type}</span>
              </div>
              <div className="min-w-0">
                <p className="text-[14px] font-medium leading-snug">{c.check}</p>
                <p className="mt-1 text-[13px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  <span style={{ color: 'var(--text-faint)' }}>Expected: </span>{c.expect}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

function Risks() {
  const { items, severity } = samples.risks
  return (
    <div className="grid lg:grid-cols-[1.4fr_0.85fr] gap-6 lg:gap-8">
      <div className="min-w-0">
        <Label>Highest risks, each tied to a past incident</Label>
        <ul className="grid sm:grid-cols-2 gap-3">
          {items.map((r) => (
            <li key={r.risk} className="rounded-xl p-4" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
              <p className="font-display font-semibold text-[15px] tracking-tight leading-snug">{r.risk}</p>
              <p className="mt-1.5 text-[13px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>{r.why}</p>
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-mono text-[11.5px]">
                <dt style={{ color: 'var(--text-faint)' }}>Guarded by</dt><dd style={{ color: 'var(--text)' }}>{r.guard}</dd>
                <dt style={{ color: 'var(--text-faint)' }}>Incident</dt><dd style={{ color: 'var(--accent-text)' }}>{r.incident}</dd>
              </dl>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <Label>Defect severity rule</Label>
        <ul className="space-y-2.5">
          {severity.map((s, i) => (
            <li key={s.level} className="grid grid-cols-[76px_1fr] gap-3 text-[13px] leading-snug">
              <span className="font-mono text-[12px] font-semibold" style={{ color: ['#ef4444', '#f97316', 'var(--accent-text)', 'var(--text-muted)'][i] }}>{s.level}</span>
              <span style={{ color: 'var(--text-muted)' }}>{s.rule}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Sql() {
  const { title, purpose, rules, queries } = samples.sql
  return (
    <div>
      <div className="grid lg:grid-cols-[1fr_1fr] gap-6 lg:gap-8 mb-5">
        <div>
          <Label>{title}</Label>
          <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>{purpose}</p>
        </div>
        <ul className="space-y-1.5 text-[13px]" aria-label="Rules for running the queries">
          {rules.map((r) => (
            <li key={r} className="flex gap-2" style={{ color: 'var(--text-muted)' }}>
              <span className="mt-[0.55em] h-1.5 w-1.5 rounded-full shrink-0" style={{ background: 'var(--accent)' }} />{r}
            </li>
          ))}
        </ul>
      </div>
      <div className="grid lg:grid-cols-2 gap-3">
        {queries.map((q) => (
          <figure key={q.db} className="rounded-xl overflow-hidden min-w-0" style={{ border: '1px solid var(--border)' }}>
            <figcaption className="px-4 py-2 font-mono text-[11.5px] border-b" style={{ color: 'var(--text-muted)', borderColor: 'var(--border)', background: 'var(--surface-2)' }}>{q.db}</figcaption>
            <pre className="p-4 overflow-x-auto text-[12px] leading-relaxed font-mono" style={{ background: 'color-mix(in srgb, var(--bg) 70%, black)', color: 'var(--text)', fontVariantLigatures: 'none' }} tabIndex={0} aria-label={`${q.db} query`}><code>{q.code}</code></pre>
          </figure>
        ))}
      </div>
    </div>
  )
}

function Plan() {
  const { rounds, estimate, exit, out } = samples.plan
  return (
    <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
      <div>
        <Label>Rounds</Label>
        <ol className="space-y-3">
          {rounds.map((r) => (
            <li key={r.label} className="text-[13.5px] leading-relaxed">
              <span className="font-medium" style={{ color: 'var(--text)' }}>{r.label}: </span>
              <span style={{ color: 'var(--text-muted)' }}>{r.text}</span>
            </li>
          ))}
        </ol>
        <div className="mt-5 rounded-xl p-4" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
          <p className="font-display font-semibold text-2xl tracking-tight tabular-nums">{estimate.perDb} <span className="text-[14px] font-normal" style={{ color: 'var(--text-muted)' }}>min per database</span></p>
          <p className="mt-1 text-[12.5px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>{estimate.note}</p>
        </div>
      </div>
      <div>
        <Label>Exit criteria</Label>
        <ul className="space-y-2.5">
          {exit.map((x) => (
            <li key={x} className="flex gap-2 text-[13.5px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <span className="mt-[0.55em] h-1.5 w-1.5 rounded-full shrink-0" style={{ background: '#22c55e' }} />{x}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <Label>Stated as not covered</Label>
        <ul className="space-y-2.5">
          {out.map((x) => (
            <li key={x} className="flex gap-2 text-[13.5px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <span className="mt-[0.55em] h-1.5 w-1.5 rounded-full shrink-0" style={{ background: 'var(--text-faint)' }} />{x}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
