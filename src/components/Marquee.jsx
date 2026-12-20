import { skills } from '../data/portfolioData'

const items = [...new Set(skills.flatMap((g) => g.items))]

export default function Marquee() {
  return (
    <section aria-label="Skills overview" className="relative mt-16 overflow-hidden border-y border-line bg-surface py-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-surface to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-surface to-transparent"
      />
      <ul className="sr-only">
        {items.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div aria-hidden="true" className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {[...items, ...items].map((s, i) => (
          <span key={`${s}-${i}`} className="flex items-center gap-10 whitespace-nowrap text-sm font-medium text-muted">
            {s}
            <span className="h-1 w-1 rounded-full bg-accent/60" />
          </span>
        ))}
      </div>
    </section>
  )
}
