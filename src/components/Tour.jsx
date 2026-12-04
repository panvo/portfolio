import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Maximize2, X, ShieldCheck, Plus, Minus, ChevronLeft, ChevronRight, Check, Camera } from 'lucide-react'
import { tour, tourModules } from '../content/profile'
import { shotSize } from '../content/shotSizes'
import { SectionHeading } from './ui/SectionHeading'
import { moduleIcon, groupModules } from './moduleIcons'

/**
 * Interactive product tour. A grouped module list (left) drives a viewer (right)
 * that shows that module's gallery of real screenshots. Clicking a shot opens a
 * premium lightbox: fit-to-screen by default (whole image visible), true zoom via
 * real dimensions inside a scrollable stage (wheel + scrollbar scroll large/zoomed
 * images), ← → to switch views, ↑ ↓ to switch modules, thumbnails + an info bar.
 * Shots: public/shots/<file>.png.
 */
const EASE = [0.16, 1, 0.3, 1]

const GROUPS = groupModules(tourModules)

export function Tour() {
  const [active, setActive] = useState(0)
  const [shotIdx, setShotIdx] = useState(0)
  const [light, setLight] = useState(null) // { modIndex, index } | null
  const [, setMissingTick] = useState(0) // re-render once a shot is known to be missing
  const listRef = useRef(null)
  const mod = tourModules[active]
  const shot = mod.shots[shotIdx] || mod.shots[0]
  const shotMissing = missingShots.has(shot.file)

  // keep the selected module visible inside the (scrollable) list — without moving the page
  useEffect(() => {
    const list = listRef.current
    const btn = list?.querySelector('[aria-pressed="true"]')
    if (!list || !btn) return
    const lr = list.getBoundingClientRect()
    const br = btn.getBoundingClientRect()
    if (list.scrollHeight > list.clientHeight + 1) {
      if (br.top < lr.top) list.scrollTop -= lr.top - br.top + 8
      else if (br.bottom > lr.bottom) list.scrollTop += br.bottom - lr.bottom + 8
    } else if (list.scrollWidth > list.clientWidth + 1) {
      if (br.left < lr.left) list.scrollLeft -= lr.left - br.left + 8
      else if (br.right > lr.right) list.scrollLeft += br.right - lr.right + 8
    }
  }, [active])

  // a module card in the overview grid can open a module here
  useEffect(() => {
    const onSel = (e) => {
      const i = e.detail
      if (typeof i === 'number' && i >= 0 && i < tourModules.length) { setActive(i); setShotIdx(0) }
    }
    window.addEventListener('tour:select', onSel)
    return () => window.removeEventListener('tour:select', onSel)
  }, [])

  const selectModule = (i) => { setActive(i); setShotIdx(0) }
  // only the first shot waits for the scroll (lazy); once the visitor picks a module or view the
  // shot loads immediately — a lazy image that starts at zero size can be skipped by the browser
  const [touched, setTouched] = useState(false)
  useEffect(() => { if (active !== 0 || shotIdx !== 0) setTouched(true) }, [active, shotIdx])
  const openLight = () => setLight({ modIndex: active, index: shotIdx })
  const goto = (i) => { setLight((l) => (l ? { ...l, index: i } : l)); setShotIdx(i) }
  const nav = (dir) => setLight((l) => {
    if (!l) return l
    const shots = tourModules[l.modIndex].shots
    const n = (l.index + dir + shots.length) % shots.length
    setShotIdx(n)
    return { ...l, index: n }
  })
  const navModule = (dir) => setLight((l) => {
    if (!l) return l
    const n = (l.modIndex + dir + tourModules.length) % tourModules.length
    setActive(n); setShotIdx(0)
    return { modIndex: n, index: 0 }
  })

  return (
    <section id="tour" className="py-20 sm:py-24 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="shell">
        <SectionHeading kicker={tour.kicker} title={tour.title} sub={tour.sub} />

        <div className="grid grid-cols-1 lg:grid-cols-[286px_1fr] gap-8 lg:gap-10 items-start">
          {/* ── module list ── */}
          <div className="lg:sticky lg:top-24 min-w-0">
            {/* 21 modules outgrow a laptop screen — the list scrolls on its own (Lenis left out) */}
            <div ref={listRef} data-lenis-prevent className="tour-list flex lg:flex-col gap-2 lg:gap-0.5 overflow-x-auto lg:overflow-x-visible lg:overflow-y-auto lg:max-h-[calc(100vh-8rem)] pb-3 lg:pb-2 lg:pr-1 -mx-1 px-1 snap-x">
              {GROUPS.map((g) => (
                <div key={g.cat} className="contents lg:block">
                  <div className="hidden lg:block eyebrow !text-[10px] !tracking-[0.14em] mt-4 first:mt-0 mb-1 px-3" style={{ color: 'var(--text-faint)' }}>
                    {g.cat}
                  </div>
                  {g.items.map((m) => {
                    const Icon = moduleIcon(m.icon)
                    const on = m.index === active
                    return (
                      <button
                        key={m.id}
                        onClick={() => selectModule(m.index)}
                        aria-pressed={on}
                        className="relative shrink-0 snap-start flex items-center gap-3 rounded-xl px-3 py-2.5 lg:py-2 lg:w-full text-left transition-colors duration-200"
                        style={{ color: on ? 'var(--text)' : 'var(--text-muted)' }}
                      >
                        {on && (
                          <motion.span layoutId="tour-active" className="absolute inset-0 rounded-xl" style={{ background: 'var(--surface-2)', border: '1px solid var(--border-strong)' }} transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
                        )}
                        <span
                          className="relative grid place-items-center h-9 w-9 lg:h-8 lg:w-8 rounded-lg shrink-0 transition-all duration-200"
                          style={on
                            ? { background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', color: '#fff', boxShadow: '0 8px 20px -10px color-mix(in srgb, var(--accent) 60%, transparent)' }
                            : { background: 'var(--surface-2)', color: 'var(--accent)', border: '1px solid var(--border)' }}
                        >
                          <Icon size={17} />
                        </span>
                        <span className="relative min-w-0 flex items-center gap-2">
                          <span className="font-display font-medium text-[14.5px] leading-tight whitespace-nowrap">{m.name}</span>
                          {m.shots.length > 1 && (
                            <span className="font-mono text-[10px] rounded-full px-1.5 py-0.5" style={{ background: on ? 'color-mix(in srgb, var(--accent) 18%, transparent)' : 'var(--surface-2)', color: 'var(--text-faint)' }}>{m.shots.length}</span>
                          )}
                        </span>
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* ── viewer ── */}
          <div className="min-w-0">
            <AnimatePresence mode="wait">
              <motion.div key={mod.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.34, ease: EASE }}>
                <div className="mb-4">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight">{mod.name}</h3>
                    <span className="chip !py-0.5 !px-2.5 !text-[11px]" style={{ borderColor: 'var(--accent)', color: 'var(--accent-text)' }}>{mod.category}</span>
                  </div>
                  <p className="mt-2 text-[15px] leading-relaxed max-w-2xl" style={{ color: 'var(--text-muted)' }}>{mod.tagline}</p>
                  {mod.highlights && !shotMissing && (
                    <ul className="mt-3.5 flex flex-wrap gap-x-5 gap-y-2">
                      {mod.highlights.map((h) => (
                        <li key={h} className="inline-flex items-start gap-2 text-[13px] leading-snug" style={{ color: 'var(--text-muted)' }}>
                          <Check size={14} className="shrink-0 mt-[2px]" style={{ color: 'var(--accent)' }} />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {mod.shots.length > 1 && (mod.shots.some((s) => s.group) ? (
                  <div className="space-y-2.5 mb-4">
                    {/* tool selector */}
                    <div className="flex flex-wrap gap-2">
                      {[...new Set(mod.shots.map((s) => s.group))].map((gp) => {
                        const on = shot.group === gp
                        const first = mod.shots.findIndex((s) => s.group === gp)
                        return (
                          <button key={gp} onClick={() => setShotIdx(first)}
                            className="px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200"
                            style={on ? { background: 'var(--text)', color: 'var(--bg)' } : { background: 'var(--surface-2)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>
                            {gp}
                          </button>
                        )
                      })}
                    </div>
                    {/* view within the active tool */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="eyebrow !text-[10px] mr-1" style={{ color: 'var(--text-faint)' }}>View</span>
                      {mod.shots.map((s, i) => ({ s, i })).filter((x) => x.s.group === shot.group).map(({ s, i }) => {
                        const on = i === shotIdx
                        return (
                          <button key={s.file} onClick={() => setShotIdx(i)}
                            className="px-2.5 py-1 rounded-md text-[12px] font-medium transition-all duration-200"
                            style={on ? { background: 'color-mix(in srgb, var(--accent) 18%, transparent)', color: 'var(--accent-text)', border: '1px solid color-mix(in srgb, var(--accent) 45%, transparent)' } : { color: 'var(--text-faint)', border: '1px solid var(--border)' }}>
                            {s.label}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {mod.shots.map((s, i) => {
                      const on = i === shotIdx
                      return (
                        <button key={s.file} onClick={() => setShotIdx(i)}
                          className="px-3 py-1.5 rounded-full text-[12.5px] font-medium transition-all duration-200"
                          style={on ? { background: 'var(--text)', color: 'var(--bg)' } : { background: 'var(--surface-2)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>
                          {s.label}
                        </button>
                      )
                    })}
                  </div>
                ))}

                <ShotFrame mod={mod} shot={shot} eager={touched} onOpen={openLight} onMissing={() => setMissingTick((n) => n + 1)} />
              </motion.div>
            </AnimatePresence>

            <p className="mt-6 flex items-center gap-2 text-xs font-mono" style={{ color: 'var(--text-faint)' }}>
              <ShieldCheck size={14} style={{ color: 'var(--accent)' }} />
              Real screens from the live TestOps Hub · pick a module, switch views, or click a shot to enlarge
            </p>
          </div>
        </div>
      </div>

      <Lightbox state={light} onClose={() => setLight(null)} onNav={nav} onNavModule={navModule} onGoto={goto} />
    </section>
  )
}

// Remembered across renders so switching back to a module doesn't flash a broken frame.
const missingShots = new Set()

function ShotFrame({ mod, shot, eager, onOpen, onMissing: notify }) {
  const src = `/shots/${shot.file}.webp`
  const [missing, setMissing] = useState(() => missingShots.has(shot.file))
  useEffect(() => setMissing(missingShots.has(shot.file)), [shot.file])
  const onMissing = () => { missingShots.add(shot.file); setMissing(true); notify?.() }
  return (
    <motion.div className="browser" whileHover={{ y: -3 }} transition={{ type: 'spring', stiffness: 300, damping: 24 }}>
      <div className="browser-bar">
        <span className="browser-dot" style={{ background: '#ff5f57' }} />
        <span className="browser-dot" style={{ background: '#febc2e' }} />
        <span className="browser-dot" style={{ background: '#28c840' }} />
        <span className="ml-3 font-mono text-[12.5px] truncate" style={{ color: 'var(--text-faint)' }}>localhost:8888{mod.route}</span>
        {!missing && (
          <button onClick={onOpen} className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-mono rounded-md px-2 py-1 shrink-0 transition-colors" style={{ color: 'var(--text-faint)', border: '1px solid var(--border)' }}>
            <Maximize2 size={12} /> Enlarge
          </button>
        )}
      </div>
      <div className="relative" style={{ background: 'var(--bg)' }}>
        <AnimatePresence mode="wait">
          <ShotImage key={shot.file} mod={mod} shot={shot} src={src} eager={eager} onOpen={onOpen} missing={missing} onMissing={onMissing} />
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

function ShotImage({ mod, shot, src, eager, onOpen, missing, onMissing }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.26, ease: EASE }} className="relative grid place-items-center p-3 sm:p-4 min-h-[200px] sm:min-h-[340px]">
      {!missing ? (
        <>
          {/* quiet shimmer until the shot arrives, so the frame never reads as empty */}
          {!loaded && <span aria-hidden="true" className="shot-skeleton absolute inset-3 sm:inset-4 rounded-lg" />}
          <img
            src={src}
            alt={`${mod.name} — ${shot.label}`}
            width={shotSize(shot.file)[0]}
            height={shotSize(shot.file)[1]}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            ref={(el) => { if (el?.complete && el.naturalWidth) setLoaded(true) }}
            onLoad={() => setLoaded(true)}
            onError={onMissing}
            onClick={onOpen}
            className="relative block rounded-lg cursor-zoom-in transition-opacity duration-300"
            style={{ maxWidth: '100%', maxHeight: '74vh', width: 'auto', height: 'auto', objectFit: 'contain', border: '1px solid var(--border)', opacity: loaded ? 1 : 0 }}
            title="Click to enlarge"
          />
        </>
      ) : (
        <ShotPending mod={mod} shot={shot} />
      )}
    </motion.div>
  )
}

function ShotPending({ mod, shot }) {
  const Icon = moduleIcon(mod.icon)
  return (
    <div
      className="relative w-full rounded-lg overflow-hidden px-6 py-10 sm:px-10 sm:py-12"
      style={{ minHeight: 320, background: 'radial-gradient(120% 90% at 0% 0%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 60%), linear-gradient(160deg, var(--surface-2), var(--bg) 75%)', border: '1px solid var(--border)' }}
    >
      {/* faint product-grid texture so the card reads as an app surface, not an empty state */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-[0.5]" style={{ backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)', backgroundSize: '28px 28px', maskImage: 'radial-gradient(80% 80% at 100% 100%, #000, transparent 70%)', WebkitMaskImage: 'radial-gradient(80% 80% at 100% 100%, #000, transparent 70%)' }} />
      <div className="relative flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
        <span className="grid place-items-center h-16 w-16 rounded-2xl shrink-0" style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', color: '#fff', boxShadow: '0 16px 36px -16px color-mix(in srgb, var(--accent) 70%, transparent)' }}>
          <Icon size={28} />
        </span>
        <div className="min-w-0">
          <div className="eyebrow" style={{ color: 'var(--accent-text)' }}>{mod.category}</div>
          <div className="mt-1 font-display font-semibold text-2xl tracking-tight">{mod.name}</div>
          <ul className="mt-5 space-y-3">
            {(mod.highlights || []).map((h) => (
              <li key={h} className="flex items-start gap-3 text-[14.5px] leading-snug" style={{ color: 'var(--text)' }}>
                <span className="grid place-items-center h-5 w-5 rounded-md shrink-0 mt-px" style={{ background: 'color-mix(in srgb, var(--accent) 16%, transparent)', color: 'var(--accent)' }}>
                  <Check size={12} />
                </span>
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] rounded-full px-2.5 py-1" style={{ color: 'var(--text-faint)', border: '1px solid var(--border)' }}>
            <Camera size={12} /> New module · {shot.label} screenshot on the way
          </div>
        </div>
      </div>
    </div>
  )
}

function CtrlBtn({ onClick, disabled, label, children }) {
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

function Lightbox({ state, onClose, onNav, onNavModule, onGoto }) {
  const [zoom, setZoom] = useState(1)
  const [nat, setNat] = useState({ w: 0, h: 0 })
  const [box, setBox] = useState({ w: 0, h: 0 })
  const [, setMissingTick] = useState(0) // re-render when a shot turns out to be missing
  const stageRef = useRef(null)
  const drag = useRef(null)

  const mod = state ? tourModules[state.modIndex] : null
  const shots = mod ? mod.shots : []
  const shot = mod ? shots[state.index] : null
  const many = shots.length > 1

  useEffect(() => { setZoom(1) }, [state?.modIndex, state?.index])

  // measure the stage so we can size the image in real pixels (enables scrollbars)
  useEffect(() => {
    if (!state) return
    const measure = () => { const el = stageRef.current; if (el) setBox({ w: el.clientWidth, h: el.clientHeight }) }
    measure()
    const id = setTimeout(measure, 60)
    window.addEventListener('resize', measure)
    return () => { clearTimeout(id); window.removeEventListener('resize', measure) }
  }, [state])

  const PAD = 48
  // fit to the stage, but never past natural size — upscaling blurs UI text
  // a size measured for another shot is ignored, so a new shot is never drawn with stale dimensions
  const sized = nat.w && nat.file === shot?.file
  const fit = sized && box.w ? Math.min(1, (box.w - PAD) / nat.w, (box.h - PAD) / nat.h) : 0
  const dispW = fit ? Math.round(nat.w * fit * zoom) : null
  const dispH = fit ? Math.round(nat.h * fit * zoom) : null

  const zoomBy = (d) => setZoom((z) => Math.min(4, Math.max(1, +(z + d).toFixed(2))))

  useEffect(() => {
    if (!state) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') onNav(1)
      else if (e.key === 'ArrowLeft') onNav(-1)
      else if (e.key === 'ArrowDown') { e.preventDefault(); onNavModule(1) }
      else if (e.key === 'ArrowUp') { e.preventDefault(); onNavModule(-1) }
      else if (e.key === '+' || e.key === '=') zoomBy(0.5)
      else if (e.key === '-' || e.key === '_') zoomBy(-0.5)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [state, onNav, onNavModule, onClose])

  // grab-to-scroll when the image is larger than the stage
  const zoomed = zoom > 1
  const onPointerDown = (e) => { const el = stageRef.current; if (!el || !zoomed) return; drag.current = { x: e.clientX, y: e.clientY, l: el.scrollLeft, t: el.scrollTop } }
  const onPointerMove = (e) => { const el = stageRef.current; if (!el || !drag.current) return; el.scrollLeft = drag.current.l - (e.clientX - drag.current.x); el.scrollTop = drag.current.t - (e.clientY - drag.current.y) }
  const endDrag = () => { drag.current = null }

  const Icon = moduleIcon(mod?.icon)
  const shotMissing = shot ? missingShots.has(shot.file) : false

  return (
    <AnimatePresence>
      {state && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col"
          style={{ background: 'rgba(6,7,12,0.95)', backdropFilter: 'blur(10px)' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* top info + controls */}
          <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 shrink-0" onClick={(e) => e.stopPropagation()}>
            <div className="min-w-0 flex items-center gap-3">
              <span className="grid place-items-center h-9 w-9 rounded-lg shrink-0" style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', color: '#fff' }}>
                <Icon size={17} />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-display font-semibold text-white truncate">{mod.name}</span>
                  <span className="font-mono text-[11px] rounded-full px-2 py-0.5 shrink-0" style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.75)' }}>{shot.group ? `${shot.group} · ${shot.label}` : shot.label}</span>
                </div>
                <div className="font-mono text-[11.5px] truncate" style={{ color: 'rgba(255,255,255,0.5)' }}>localhost:8888{mod.route} · {state.index + 1} / {shots.length}</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <CtrlBtn onClick={() => zoomBy(-0.5)} disabled={zoom <= 1} label="Zoom out"><Minus size={16} /></CtrlBtn>
              <span className="font-mono text-[12px] w-11 text-center tabular-nums" style={{ color: 'rgba(255,255,255,0.8)' }}>{Math.round(zoom * 100)}%</span>
              <CtrlBtn onClick={() => zoomBy(0.5)} disabled={zoom >= 4} label="Zoom in"><Plus size={16} /></CtrlBtn>
              <span className="w-px h-6 mx-1" style={{ background: 'rgba(255,255,255,0.16)' }} />
              <CtrlBtn onClick={onClose} label="Close"><X size={17} /></CtrlBtn>
            </div>
          </div>

          {/* stage (scrollable) */}
          <div className="relative flex-1 min-h-0">
            {many && (
              <>
                <button onClick={(e) => { e.stopPropagation(); onNav(-1) }} aria-label="Previous view" className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 grid place-items-center h-11 w-11 rounded-full transition-transform hover:scale-105" style={{ color: '#fff', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)' }}>
                  <ChevronLeft size={22} />
                </button>
                <button onClick={(e) => { e.stopPropagation(); onNav(1) }} aria-label="Next view" className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 grid place-items-center h-11 w-11 rounded-full transition-transform hover:scale-105" style={{ color: '#fff', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)' }}>
                  <ChevronRight size={22} />
                </button>
              </>
            )}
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
                <AnimatePresence mode="wait">
                  {shotMissing ? (
                    <motion.div key={`missing-${state.modIndex}-${state.index}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={(e) => e.stopPropagation()} className="flex flex-col items-center gap-3 text-center px-6">
                      <span className="grid place-items-center h-14 w-14 rounded-2xl" style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', color: '#fff' }}><Icon size={26} /></span>
                      <span className="font-display font-semibold text-lg text-white">{mod.name}</span>
                      <span className="font-mono text-[12px]" style={{ color: 'rgba(255,255,255,0.55)' }}>Screenshot on the way · ↑ ↓ to browse other modules</span>
                    </motion.div>
                  ) : (
                  <motion.img
                    key={`${state.modIndex}-${state.index}`}
                    src={`/shots/${shot.file}.webp`}
                    alt={`${mod.name} — ${shot.label}`}
                    draggable={false}
                    onLoad={(e) => setNat({ w: e.target.naturalWidth, h: e.target.naturalHeight, file: shot.file })}
                    onError={() => { missingShots.add(shot.file); setNat({ w: 0, h: 0 }); setMissingTick((n) => n + 1) }}
                    onClick={(e) => e.stopPropagation()}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}
                    className="rounded-lg select-none block"
                    style={dispW
                      ? { width: dispW, height: dispH, maxWidth: 'none', flexShrink: 0, boxShadow: '0 30px 90px -20px rgba(0,0,0,0.85)', border: '1px solid rgba(255,255,255,0.1)' }
                      : { maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', boxShadow: '0 30px 90px -20px rgba(0,0,0,0.85)', border: '1px solid rgba(255,255,255,0.1)' }}
                  />
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* thumbnails */}
          {many && (
            <div className="flex items-center justify-center gap-2 px-4 py-3 overflow-x-auto shrink-0" onClick={(e) => e.stopPropagation()}>
              {shots.map((s, i) => {
                const on = i === state.index
                return (
                  <button key={s.file} onClick={() => onGoto(i)} title={s.label} className="relative h-12 w-20 rounded-md overflow-hidden shrink-0 transition-all duration-200" style={{ border: on ? '2px solid var(--accent)' : '1px solid rgba(255,255,255,0.14)', opacity: on ? 1 : 0.55 }}>
                    <img src={`/shots/${s.file}.webp`} alt={s.label} loading="lazy" onError={(e) => { e.currentTarget.style.visibility = 'hidden' }} className="w-full h-full object-cover object-top" />
                  </button>
                )
              })}
            </div>
          )}

          <div className="hidden sm:block text-center pb-2 font-mono text-[10.5px]" style={{ color: 'rgba(255,255,255,0.4)' }} onClick={(e) => e.stopPropagation()}>
            +/− to zoom · scroll or drag to move · ← → views · ↑ ↓ modules · Esc to close
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
