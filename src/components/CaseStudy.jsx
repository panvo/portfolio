import { Fragment, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote, ArrowRight, Check, FlaskConical, Library, Bot, Sparkles, Maximize2, X, Plus, Minus } from 'lucide-react'
import { caseStudy } from '../content/profile'
import { shotSize } from '../content/shotSizes'
import { SectionHeading } from './ui/SectionHeading'
import { Reveal } from './ui/Reveal'
import { SpotlightCard } from './ui/SpotlightCard'
import { Metric } from './ui/Metric'

const EASE = [0.16, 1, 0.3, 1]
const organIcons = { 'Test Studio': FlaskConical, Cortex: Library, 'Copilot Chat': Bot }

// quick-jump chips for skimmers (a curated subset of the eight chapters)
const JUMPS = [
  { no: '01', label: 'The problem' },
  { no: '02', label: 'The bet' },
  { no: '04', label: 'Architecture' },
  { no: '05', label: 'The core three' },
  { no: '07', label: 'Results' },
]

export function CaseStudy() {
  const [light, setLight] = useState(null) // { file, label } | null

  return (
    <section id="case-study" className="py-20 sm:py-24 scroll-mt-24 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="shell">
        <SectionHeading kicker={caseStudy.kicker} title={caseStudy.title} sub={caseStudy.intro} />

        {/* TL;DR + jump chips — for skimmers */}
        <Reveal>
          <div className="-mt-6 mb-10 sm:mb-12">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-4 max-w-2xl text-[13.5px]">
              <span className="font-mono shrink-0" style={{ color: 'var(--accent-text)' }}>{caseStudy.readingTime}</span>
              <span style={{ color: 'var(--text-faint)' }}>·</span>
              <span className="leading-relaxed" style={{ color: 'var(--text-muted)' }}>{caseStudy.tldr}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {JUMPS.map((j) => (
                <a
                  key={j.no}
                  href={'#cs-' + j.no}
                  className="chip !text-[12.5px] transition-all duration-200 hover:-translate-y-0.5"
                  style={{ color: 'var(--text-muted)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-text)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  {j.label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col">
          {caseStudy.chapters.map((c, i) => (
            <Chapter key={c.no} c={c} last={i === caseStudy.chapters.length - 1} onEnlarge={(file, label) => setLight({ file, label })} />
          ))}
        </div>
      </div>

      <ShotLightbox light={light} onClose={() => setLight(null)} />
    </section>
  )
}

function Chapter({ c, last, onEnlarge }) {
  return (
    <div
      id={'cs-' + c.no}
      className="grid lg:grid-cols-[132px_1fr] gap-5 lg:gap-12 border-t pt-10 sm:pt-12 scroll-mt-24"
      style={{ borderColor: 'var(--border)', paddingBottom: last ? 0 : '2.75rem' }}
    >
      {/* rail: number + eyebrow */}
      <div className="lg:sticky lg:top-28 self-start flex lg:flex-col items-baseline lg:items-start gap-3">
        <motion.span
          className="font-display font-semibold leading-none text-5xl sm:text-6xl"
          style={{ color: 'var(--accent-text)', opacity: 0.9 }}
          initial={{ y: 14 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {c.no}
        </motion.span>
        <span className="eyebrow lg:mt-3">{c.eyebrow}</span>
      </div>

      {/* content */}
      <div className="min-w-0">
        <Reveal>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight leading-tight max-w-3xl">
            {c.title}
          </h3>
        </Reveal>

        {c.body?.map((p, i) => (
          <Reveal key={i} delay={0.05 + i * 0.05}>
            <p className="mt-5 max-w-2xl text-[15px] sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {p}
            </p>
          </Reveal>
        ))}

        {c.pains && <Pains pains={c.pains} cost={c.cost} tools={c.tools} />}
        {c.quote && !c.modules && <PullQuote text={c.quote} />}
        {c.stats && <Constraints stats={c.stats} principles={c.principles} />}
        {c.decisions && <Decisions items={c.decisions} />}
        {c.modules && <Organs modules={c.modules} onEnlarge={onEnlarge} />}
        {c.items && <HardParts items={c.items} />}
        {c.beforeAfter && <Payoff data={c} />}
      </div>
    </div>
  )
}

/* ── 01 — pains ─────────────────────────────── */
function Pains({ pains, cost, tools }) {
  return (
    <>
      <div className="mt-8 grid sm:grid-cols-2 gap-3">
        {pains.map((p, i) => (
          <Reveal key={p.t} delay={i * 0.06}>
            <SpotlightCard className="card h-full p-5" style={{ background: 'var(--surface)' }}>
              <h4 className="font-display font-semibold text-[15px] tracking-tight" style={{ color: 'var(--accent-text)' }}>
                {p.t}
              </h4>
              <p className="mt-1.5 text-[13.5px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>{p.d}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>{cost}</p>
      </Reveal>
      <Reveal>
        <p className="mt-4 max-w-2xl text-[14px] leading-relaxed pl-4 border-l-2" style={{ color: 'var(--text-faint)', borderColor: 'var(--border-strong)' }}>
          {tools}
        </p>
      </Reveal>
    </>
  )
}

/* ── pull quote ─────────────────────────────── */
function PullQuote({ text }) {
  return (
    <Reveal>
      <blockquote className="mt-8 relative max-w-2xl pl-6" style={{ borderLeft: '2px solid var(--accent)' }}>
        <Quote size={20} style={{ color: 'var(--accent)' }} className="mb-2" />
        <p className="font-display text-xl sm:text-2xl font-medium tracking-tight leading-snug" style={{ color: 'var(--text)' }}>
          {text}
        </p>
      </blockquote>
    </Reveal>
  )
}

/* ── 03 — constraints ───────────────────────── */
function Constraints({ stats, principles }) {
  return (
    <>
      <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map((s, i) => (
          <Reveal key={s.k} delay={i * 0.06}>
            <div className="card h-full p-5" style={{ background: 'var(--surface-2)' }}>
              <div className="font-display font-semibold text-xl tracking-tight" style={{ color: 'var(--accent-text)' }}>{s.k}</div>
              <div className="mt-1.5 text-[13px] leading-snug" style={{ color: 'var(--text-muted)' }}>{s.v}</div>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-2.5 max-w-2xl">
        {principles.map((p, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div className="flex items-start gap-2.5 text-[14px] leading-snug" style={{ color: 'var(--text-muted)' }}>
              <span className="grid place-items-center h-5 w-5 rounded-md shrink-0 mt-px" style={{ background: 'color-mix(in srgb, var(--accent) 16%, transparent)', color: 'var(--accent)' }}>
                <Check size={12} />
              </span>
              {p}
            </div>
          </Reveal>
        ))}
      </div>
    </>
  )
}

/* ── 04 — decisions ─────────────────────────── */
function Decisions({ items }) {
  return (
    <div className="mt-8 flex flex-col divide-y" style={{ borderColor: 'var(--border)' }}>
      {items.map((it, i) => (
        <Reveal key={it.t} delay={i * 0.05}>
          <div className="grid sm:grid-cols-[220px_1fr] gap-2 sm:gap-8 py-4 border-b" style={{ borderColor: 'var(--border)' }}>
            <span className="font-display font-semibold text-[15px] tracking-tight">{it.t}</span>
            <span className="text-[14px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>{it.d}</span>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

/* ── 05 — the three organs ──────────────────── */
function Organs({ modules, onEnlarge }) {
  return (
    <div className="mt-9 flex flex-col gap-10">
      {modules.map((m, i) => (
        <Organ key={m.name} m={m} flip={i % 2 === 1} onEnlarge={onEnlarge} />
      ))}
    </div>
  )
}

function Organ({ m, flip, onEnlarge }) {
  const Icon = organIcons[m.name] || FlaskConical
  return (
    <Reveal>
      <div className={`grid lg:grid-cols-2 gap-6 lg:gap-10 items-center ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <BrowserShot file={m.shot} label={m.name} onEnlarge={onEnlarge} />
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center h-9 w-9 rounded-xl shrink-0" style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', color: '#fff' }}>
              <Icon size={17} />
            </span>
            <div>
              <span className="eyebrow" style={{ color: 'var(--accent-text)' }}>{m.organ}</span>
              <h4 className="font-display text-xl font-semibold tracking-tight leading-none mt-0.5">{m.name}</h4>
            </div>
          </div>
          <p className="mt-4 text-[14px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            <span style={{ color: 'var(--text)' }}>The problem — </span>{m.problem}
          </p>
          <p className="mt-3 text-[14px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>{m.how}</p>
          {/* the standout detail — an editorial highlight, not a shouty badge */}
          <div className="mt-5 pl-4" style={{ borderLeft: '2px solid color-mix(in srgb, var(--accent) 55%, transparent)' }}>
            <div className="flex items-center gap-1.5 mb-1.5">
              <Sparkles size={13} style={{ color: 'var(--accent-text)' }} />
              <span className="eyebrow" style={{ color: 'var(--accent-text)' }}>The standout</span>
            </div>
            <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>{m.wow}</p>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

function BrowserShot({ file, label, onEnlarge }) {
  const [ok, setOk] = useState(true)
  return (
    <motion.div className="browser" whileHover={{ y: -3 }} transition={{ type: 'spring', stiffness: 300, damping: 24 }}>
      <div className="browser-bar">
        <span className="browser-dot" style={{ background: '#ff5f57' }} />
        <span className="browser-dot" style={{ background: '#febc2e' }} />
        <span className="browser-dot" style={{ background: '#28c840' }} />
        {ok && (
          <button
            onClick={() => onEnlarge?.(file, label)}
            className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-mono rounded-md px-2 py-1 shrink-0 transition-colors"
            style={{ color: 'var(--text-faint)', border: '1px solid var(--border)' }}
          >
            <Maximize2 size={12} /> Enlarge
          </button>
        )}
      </div>
      {ok ? (
        <img
          src={`/shots/${file}.webp`}
          alt={`${label} — TestOps Hub`}
          width={shotSize(file)[0]}
          height={shotSize(file)[1]}
          loading="lazy"
          onError={() => setOk(false)}
          onClick={() => onEnlarge?.(file, label)}
          className="block w-full cursor-zoom-in"
          title="Click to enlarge"
        />
      ) : (
        <div className="grid place-items-center aspect-[16/10] font-display font-semibold text-lg" style={{ color: 'var(--text-faint)' }}>{label}</div>
      )}
    </motion.div>
  )
}

/* ── single-shot lightbox — mirrors the Tour's enlarge (fit-to-screen,
   real-pixel zoom in a scrollable stage, +/- and Esc) ─────────────── */
function ShotLightbox({ light, onClose }) {
  const [zoom, setZoom] = useState(1)
  const [nat, setNat] = useState({ w: 0, h: 0 })
  const [box, setBox] = useState({ w: 0, h: 0 })
  const stageRef = useRef(null)
  const drag = useRef(null)

  useEffect(() => { setZoom(1); setNat({ w: 0, h: 0 }) }, [light?.file])

  useEffect(() => {
    if (!light) return
    const measure = () => { const el = stageRef.current; if (el) setBox({ w: el.clientWidth, h: el.clientHeight }) }
    measure()
    const id = setTimeout(measure, 60)
    window.addEventListener('resize', measure)
    return () => { clearTimeout(id); window.removeEventListener('resize', measure) }
  }, [light])

  const zoomBy = (d) => setZoom((z) => Math.min(4, Math.max(1, +(z + d).toFixed(2))))

  useEffect(() => {
    if (!light) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === '+' || e.key === '=') zoomBy(0.5)
      else if (e.key === '-' || e.key === '_') zoomBy(-0.5)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [light, onClose])

  const PAD = 48
  // fit to the stage, but never past natural size — upscaling blurs UI text
  const fit = nat.w && box.w ? Math.min(1, (box.w - PAD) / nat.w, (box.h - PAD) / nat.h) : 0
  const dispW = fit ? Math.round(nat.w * fit * zoom) : null
  const dispH = fit ? Math.round(nat.h * fit * zoom) : null

  const zoomed = zoom > 1
  const onPointerDown = (e) => { const el = stageRef.current; if (!el || !zoomed) return; drag.current = { x: e.clientX, y: e.clientY, l: el.scrollLeft, t: el.scrollTop } }
  const onPointerMove = (e) => { const el = stageRef.current; if (!el || !drag.current) return; el.scrollLeft = drag.current.l - (e.clientX - drag.current.x); el.scrollTop = drag.current.t - (e.clientY - drag.current.y) }
  const endDrag = () => { drag.current = null }

  return (
    <AnimatePresence>
      {light && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col"
          style={{ background: 'rgba(6,7,12,0.95)', backdropFilter: 'blur(10px)' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 shrink-0" onClick={(e) => e.stopPropagation()}>
            <div className="min-w-0 flex items-center gap-3">
              <span className="font-display font-semibold text-white truncate">{light.label}</span>
              <span className="font-mono text-[11px] rounded-full px-2 py-0.5 shrink-0" style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)' }}>TestOps Hub</span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <LbBtn onClick={() => zoomBy(-0.5)} disabled={zoom <= 1} label="Zoom out"><Minus size={16} /></LbBtn>
              <span className="font-mono text-[12px] w-11 text-center tabular-nums" style={{ color: 'rgba(255,255,255,0.8)' }}>{Math.round(zoom * 100)}%</span>
              <LbBtn onClick={() => zoomBy(0.5)} disabled={zoom >= 4} label="Zoom in"><Plus size={16} /></LbBtn>
              <span className="w-px h-6 mx-1" style={{ background: 'rgba(255,255,255,0.16)' }} />
              <LbBtn onClick={onClose} label="Close"><X size={17} /></LbBtn>
            </div>
          </div>

          <div className="relative flex-1 min-h-0">
            <div
              ref={stageRef}
              className="absolute inset-0 overflow-auto"
              onClick={onClose}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerLeave={endDrag}
              style={{ cursor: zoomed ? (drag.current ? 'grabbing' : 'grab') : 'default' }}
            >
              <div style={{ minWidth: '100%', minHeight: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
                <motion.img
                  key={light.file}
                  src={`/shots/${light.file}.webp`}
                  alt={light.label}
                  draggable={false}
                  onLoad={(e) => setNat({ w: e.target.naturalWidth, h: e.target.naturalHeight })}
                  onClick={(e) => e.stopPropagation()}
                  initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.22, ease: EASE }}
                  className="rounded-lg select-none block"
                  style={dispW
                    ? { width: dispW, height: dispH, maxWidth: 'none', flexShrink: 0, boxShadow: '0 30px 90px -20px rgba(0,0,0,0.85)', border: '1px solid rgba(255,255,255,0.1)' }
                    : { maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', boxShadow: '0 30px 90px -20px rgba(0,0,0,0.85)', border: '1px solid rgba(255,255,255,0.1)' }}
                />
              </div>
            </div>
          </div>

          <div className="hidden sm:block text-center pb-2 font-mono text-[10.5px]" style={{ color: 'rgba(255,255,255,0.4)' }} onClick={(e) => e.stopPropagation()}>
            +/− to zoom · scroll or drag to move · Esc to close
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function LbBtn({ onClick, disabled, label, children }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="grid place-items-center h-9 w-9 rounded-lg transition-colors disabled:opacity-30"
      style={{ color: '#fff', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)' }}
    >
      {children}
    </button>
  )
}

/* ── 06 — hard parts ────────────────────────── */
function HardParts({ items }) {
  return (
    <div className="mt-8 grid sm:grid-cols-2 gap-3">
      {items.map((it, i) => (
        // an odd last card takes the full row rather than sitting alone
        <Reveal key={it.t} delay={i * 0.06} className={items.length % 2 && i === items.length - 1 ? 'sm:col-span-2' : ''}>
          <SpotlightCard className="card h-full p-5" style={{ background: 'var(--surface)' }}>
            <h4 className="font-display font-semibold text-[15px] tracking-tight leading-snug" style={{ color: 'var(--accent-text)' }}>{it.t}</h4>
            <p className="mt-2 text-[13.5px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>{it.d}</p>
          </SpotlightCard>
        </Reveal>
      ))}
    </div>
  )
}

/* ── 07 — payoff ────────────────────────────── */
function Payoff({ data }) {
  return (
    <>
      <Reveal>
        <div className="mt-8 max-w-2xl rounded-2xl overflow-hidden" style={{ border: '1px solid var(--border)', background: 'var(--surface-2)' }}>
          {/* ≥sm — one shared grid so `before`, the arrow and `after` line up into
              columns across every row; max-content widths keep values on one line */}
          <div className="hidden sm:grid items-center" style={{ gridTemplateColumns: '1fr max-content max-content max-content' }}>
            {data.beforeAfter.map((b, i) => (
              <Fragment key={b.label}>
                {i > 0 && <span className="col-span-full h-px" style={{ background: 'var(--border)' }} />}
                <span className="pl-5 pr-6 py-4 text-[14px] font-medium" style={{ color: 'var(--text)' }}>{b.label}</span>
                <span className="py-4 text-right font-mono text-[13px] line-through whitespace-nowrap" style={{ color: 'var(--text-faint)', textDecorationColor: 'var(--border-strong)' }}>{b.before}</span>
                <ArrowRight size={13} className="mx-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                <span className="pr-5 py-4 whitespace-nowrap">
                  <span className="rounded-md px-2 py-0.5 font-mono text-[13px]" style={{ color: 'var(--accent-text)', background: 'color-mix(in srgb, var(--accent) 10%, transparent)' }}>{b.after}</span>
                </span>
              </Fragment>
            ))}
          </div>
          {/* <sm — stack the label above a single before → after line */}
          <div className="sm:hidden">
            {data.beforeAfter.map((b) => (
              <div key={b.label} className="px-5 py-4 border-t first:border-t-0" style={{ borderColor: 'var(--border)' }}>
                <div className="text-[14px] font-medium mb-2" style={{ color: 'var(--text)' }}>{b.label}</div>
                <div className="flex items-center gap-2.5 font-mono text-[12.5px] whitespace-nowrap overflow-x-auto">
                  <span className="line-through shrink-0" style={{ color: 'var(--text-faint)', textDecorationColor: 'var(--border-strong)' }}>{b.before}</span>
                  <ArrowRight size={13} className="shrink-0" style={{ color: 'var(--accent)' }} />
                  <span className="rounded-md px-2 py-0.5 shrink-0" style={{ color: 'var(--accent-text)', background: 'color-mix(in srgb, var(--accent) 10%, transparent)' }}>{b.after}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {data.metrics.map((m) => (
          <Reveal key={m.label}>
            <Metric value={m.value} suffix={m.suffix} label={m.label} note={m.note} />
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="mt-8 max-w-2xl text-[14px] leading-relaxed pl-4 border-l-2" style={{ color: 'var(--text-faint)', borderColor: 'var(--border-strong)' }}>
          {data.note}
        </p>
      </Reveal>
    </>
  )
}
