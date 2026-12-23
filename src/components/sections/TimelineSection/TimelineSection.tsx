import { memo } from 'react'
import { Briefcase } from 'lucide-react'
import { contentWidthClass } from '../../ui/shared/uiClasses'
import { useInView } from '../../../hooks/useInView'

const timelineItems = [
  {
    year: '2025 – 2026',
    title: 'Software Engineer',
    subtitle: 'Freelance & Contract',
    description:
      'Built mobile, web, and automation systems for clients across healthcare, payment processing, and business operations. Delivered production-ready React Native apps, Next.js platforms, and Zapier-based automation pipelines.',
  },
  {
    year: '2024',
    title: 'Automation & Integration Development',
    subtitle: 'Freelance',
    description:
      'Developed custom Zapier workflows, GoHighLevel integrations, and payment backend systems connecting Xendit and Supabase for business process automation.',
  },
  {
    year: '2022 – 2024',
    title: 'Independent Software Development',
    subtitle: 'Self-directed',
    description:
      'Built full-stack applications across mobile, web, and desktop. Developed Quantum Nexus, MacroHok, and various other projects spanning game systems, automation tools, and web platforms.',
  },
]

function TimelineEntry({ item, index }: { item: (typeof timelineItems)[0]; index: number }) {
  const [ref, inView] = useInView({ threshold: 0.2 })

  return (
    <div
      ref={ref}
      className="relative mb-6 flex gap-4 last:mb-0"
    >
      {/* Timeline line column */}
      <div className="flex flex-col items-center">
        <span
          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-700 ${
            inView
              ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)] shadow-[0_0_0_4px_var(--input-focus-ring)]'
              : 'border-[var(--panel-border)] bg-[var(--input-bg)] text-[var(--text-faint)]'
          }`}
          data-revealed={inView}
          style={{ transitionDelay: `${index * 100 + 50}ms` }}
        >
          <Briefcase className="h-4.5 w-4.5" />
        </span>
        {index < timelineItems.length - 1 ? (
          <div className="h-full w-px bg-[var(--panel-border)]" />
        ) : null}
      </div>

      {/* Content card */}
      <div
        className="reveal flex-1 rounded-[18px] border border-[var(--project-panel-border)] bg-[var(--project-panel-bg)] p-4 shadow-[inset_0_1px_0_var(--project-panel-inset)]"
        data-revealed={inView}
        style={{ transitionDelay: `${index * 100}ms` }}
      >
        <span className="text-[0.72rem] font-extrabold uppercase tracking-[0.08em] text-[var(--accent-text)]">
          {item.year}
        </span>
        <h3 className="mt-1 mb-0.5 text-[1rem] font-bold text-[var(--text-strong)]">
          {item.title}
        </h3>
        <p className="m-0 text-[0.82rem] font-semibold text-[var(--text-faint)]">
          {item.subtitle}
        </p>
        <p className="mt-2 mb-0 text-[0.9rem] leading-6 text-[var(--text-muted)]">
          {item.description}
        </p>
      </div>
    </div>
  )
}

function TimelineSection() {
  const [sectionRef, sectionInView] = useInView({ threshold: 0.05 })

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className={`relative px-3 sm:px-4 md:px-5 ${contentWidthClass}`}
    >
      <div
        className="reveal"
        data-revealed={sectionInView}
        style={{ transitionDelay: '0ms' }}
      >
        <h2 className="m-0 text-[clamp(1.1rem,2vw,1.55rem)] leading-[1.4] text-[var(--text-strong)]">
          Path & experience.
        </h2>
        <p className="mt-2 mb-0 max-w-[32rem] text-[0.96rem] leading-7 text-[var(--text-muted)]">
          The projects, roles, and skills that shaped how I build software.
        </p>
      </div>

      <div className="relative mt-8 max-md:mt-6">
        {timelineItems.map((item, index) => (
          <TimelineEntry key={`${item.year}-${item.title}`} item={item} index={index} />
        ))}
      </div>
    </section>
  )
}

export default memo(TimelineSection)
