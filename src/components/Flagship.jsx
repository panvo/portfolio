import { Sparkles, BookOpen, ArrowRight, Rocket } from 'lucide-react'
import { flagship, caseStudy } from '../content/profile'
import { SectionHeading } from './ui/SectionHeading'
import { Reveal } from './ui/Reveal'
import { Metric } from './ui/Metric'
import { SpotlightCard } from './ui/SpotlightCard'

export function Flagship() {
  return (
    <section id="work" className="pt-20 sm:pt-24 pb-14 scroll-mt-24 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="shell">
        <SectionHeading
          kicker="Selected work"
          title="The flagship"
          sub="TestOps Hub — a QA platform I designed and built for my team's testing work."
        />

        <div className="glow-border" style={{ boxShadow: 'var(--shadow)' }}>
        <SpotlightCard className="card overflow-hidden" style={{ background: 'var(--bg-soft)' }}>
          <div className="grid lg:grid-cols-[1.25fr_1fr]">
            {/* left */}
            <div className="p-8 sm:p-12 border-b lg:border-b-0 lg:border-r" style={{ borderColor: 'var(--border)' }}>
              <Reveal>
                <div className="inline-flex items-center gap-2 chip mb-6">
                  <Sparkles size={14} style={{ color: 'var(--accent)' }} /> AI-assisted platform
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h3 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-none">
                  {flagship.name}
                </h3>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-3 text-lg" style={{ color: 'var(--accent-text)' }}>{flagship.tagline}</p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-6 max-w-xl text-[15px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {flagship.summary}
                </p>
              </Reveal>
              {flagship.builtWith && (
                <Reveal delay={0.17}>
                  <p className="mt-4 max-w-xl flex gap-2.5 text-[13.5px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    <span className="mt-[0.45em] h-3 w-[3px] rounded-full shrink-0" style={{ background: 'var(--accent)' }} aria-hidden="true" />
                    <span><span className="font-medium" style={{ color: 'var(--text)' }}>How it was built: </span>{flagship.builtWith}</span>
                  </p>
                </Reveal>
              )}
              <Reveal delay={0.2}>
                <div className="mt-7 flex flex-wrap gap-2">
                  {flagship.stack.map((s) => (
                    <span key={s} className="chip !py-1 !px-3 !text-[13px] font-mono">{s}</span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.25}>
                <div className="mt-8 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
                  <div className="flex items-center gap-2 mb-3">
                    <Rocket size={14} style={{ color: 'var(--accent)' }} />
                    <span className="eyebrow">Recently shipped</span>
                  </div>
                  <ul className="flex flex-wrap gap-x-4 gap-y-2">
                    {flagship.latest.map((l) => (
                      <li key={l} className="inline-flex items-center gap-2 text-[13.5px]" style={{ color: 'var(--text-muted)' }}>
                        <span className="h-1 w-1 rounded-full shrink-0" style={{ background: 'var(--accent)' }} />
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <span className="eyebrow">{flagship.period}</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px]" style={{ color: '#22c55e' }}>
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping" style={{ background: '#22c55e' }} />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: '#22c55e' }} />
                    </span>
                    {flagship.status}
                  </span>
                  <a href="#rollout" className="inline-flex items-center min-h-6 py-1 font-mono text-[11.5px] underline underline-offset-4 decoration-dotted" style={{ color: 'var(--accent-text)' }}>
                    What changed →
                  </a>
                </div>
              </Reveal>
            </div>

            {/* right — metrics */}
            <Reveal delay={0.15}>
              <div
                className="p-8 sm:p-12 grid grid-cols-2 content-center gap-x-6 gap-y-9 h-full"
                style={{ background: 'var(--surface-2)' }}
              >
                {flagship.metrics.map((m, i) => (
                  <Metric key={m.label} {...m} accent={i === flagship.metrics.length - 1} />
                ))}
              </div>
            </Reveal>
          </div>
        </SpotlightCard>
        </div>

        {/* bridge into the full case study */}
        <Reveal delay={0.1}>
          <a
            href="#case-study"
            className="group mt-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 rounded-2xl p-5 sm:p-6 transition-colors"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
          >
            <span className="grid place-items-center h-11 w-11 rounded-xl shrink-0" style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', color: '#fff', boxShadow: '0 8px 22px -10px color-mix(in srgb, var(--accent) 65%, transparent)' }}>
              <BookOpen size={18} />
            </span>
            <p className="flex-1 text-[14px] sm:text-[15px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {caseStudy.teaser}
            </p>
            <span className="inline-flex items-center gap-1.5 font-medium text-[14px] whitespace-nowrap" style={{ color: 'var(--accent-text)' }}>
              Read the case study
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
