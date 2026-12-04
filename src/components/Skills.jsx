import { useState } from 'react'
import { ArrowUpRight, FlaskConical, PenTool, Database, Sparkles, Workflow, Wrench } from 'lucide-react'
import { skillHighlights, skillGroups } from '../content/profile'
import { SectionHeading } from './ui/SectionHeading'
import { Reveal, RevealGroup, RevealItem } from './ui/Reveal'

const groupIcons = {
  Testing: FlaskConical,
  'Design & Analysis': PenTool,
  Databases: Database,
  'Build & AI': Sparkles,
  'Process & Tools': Workflow,
}

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 scroll-mt-24 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="shell">
        <SectionHeading
          kicker="Toolkit"
          title="Skills & expertise"
          sub="From requirements to release — analysing, designing and running tests for enterprise web applications."
        />

        {/* headline capabilities */}
        <div className="border-t" style={{ borderColor: 'var(--border)' }}>
          {skillHighlights.map((label, i) => (
            <Reveal key={label}>
              <Capability label={label} n={i + 1} />
            </Reveal>
          ))}
        </div>

        {/* grouped skills — clean, top-aligned rows so each title and its first
            chip row share a baseline; a soft accent glow lifts the hovered row */}
        <div className="mt-14 border-t" style={{ borderColor: 'var(--border)' }}>
          {skillGroups.map((g, i) => {
            const Icon = groupIcons[g.title] || Wrench
            return (
              <Reveal key={g.title}>
                <div className="group relative grid md:grid-cols-[248px_1fr] gap-4 md:gap-12 py-8 border-b" style={{ borderColor: 'var(--border)' }}>
                  {/* soft hover glow — pulled to the row's bleed, behind content */}
                  <div className="pointer-events-none absolute inset-y-2 -inset-x-4 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'color-mix(in srgb, var(--accent) 4%, transparent)' }} />

                  {/* left: index · icon · label */}
                  <div className="relative flex items-start gap-4">
                    <span className="font-mono text-[13px] leading-none pt-4 tabular-nums" style={{ color: 'var(--accent-text)' }}>0{i + 1}</span>
                    <span
                      className="grid place-items-center h-12 w-12 rounded-2xl shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
                      style={{
                        background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
                        color: '#fff',
                        boxShadow: '0 10px 24px -12px color-mix(in srgb, var(--accent) 65%, transparent)',
                      }}
                    >
                      <Icon size={20} />
                    </span>
                    <div className="pt-0.5">
                      <h3 className="font-display font-semibold text-lg tracking-tight leading-tight">{g.title}</h3>
                      <span className="eyebrow !text-[10.5px] mt-1 block" style={{ color: 'var(--text-faint)' }}>{g.note || `${g.items.length} skills`}</span>
                    </div>
                  </div>

                  {/* right: chips — top-aligned, wrap cleanly */}
                  <div className="relative flex flex-wrap content-start gap-2 md:pt-1.5">
                    {g.items.map((it) => (
                      <SkillChip key={it} name={it} />
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Capability({ label, n }) {
  const [hover, setHover] = useState(false)
  return (
    <div
      className="group flex items-center gap-5 sm:gap-8 py-6 border-b cursor-default"
      style={{ borderColor: 'var(--border)' }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <span className="font-mono text-sm shrink-0" style={{ color: 'var(--accent-text)' }}>0{n}</span>
      <span
        className="flex-1 font-display font-medium tracking-tight text-2xl sm:text-4xl md:text-[2.75rem] leading-tight transition-colors duration-300"
        style={{ color: hover ? 'var(--accent)' : 'var(--text)' }}
      >
        {label}
      </span>
      <ArrowUpRight
        size={26}
        className="shrink-0 transition-all duration-300"
        style={{ color: 'var(--accent)', opacity: hover ? 1 : 0, transform: hover ? 'translate(0,0)' : 'translate(-8px,8px)' }}
      />
    </div>
  )
}

// Tools/tech that can show a brand logo. Drop the file at public/logos/<slug>.svg
// (or .png) and it appears automatically; otherwise the chip stays text-only.
const LOGO_SKILLS = {
  JavaScript: 'javascript',
  React: 'react',
  'Tailwind CSS': 'tailwind',
  Vite: 'vite',
  'Node.js': 'nodejs',
  Netlify: 'netlify',
  Supabase: 'supabase',
  PostgreSQL: 'postgresql',
  'Git & GitHub': 'github',
  'Microsoft SQL Server': 'sql-server',
  'Oracle SQL Developer': 'oracle',
  SQL: 'sql',
  Trac: 'trac',
  TortoiseSVN: 'tortoisesvn',
  SharePoint: 'sharepoint',
  'Prompt Engineering': 'openai',
  'Generative AI': 'claude',
}

function SkillChip({ name }) {
  const slug = LOGO_SKILLS[name]
  // try .svg, then .png, then give up and show text only
  const [ext, setExt] = useState(slug ? 'svg' : null)
  return (
    <span className="chip !text-[13px] inline-flex items-center gap-1.5">
      {ext && (
        <img
          src={`/logos/${slug}.${ext}`}
          alt=""
          className="h-3.5 w-3.5 object-contain shrink-0"
          onError={() => setExt((e) => (e === 'svg' ? 'png' : null))}
        />
      )}
      {name}
    </span>
  )
}
