import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/portfolioData'
import Reveal from './Reveal'

// Placeholder visual: browser-style frame with the site's initial.
// Swap for real screenshots by adding an `image` field to each project.
function Preview({ title, domain, index }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-bg">
      <div className="flex items-center gap-1.5 border-b border-line bg-surface px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="ml-2 truncate rounded bg-bg px-2 py-0.5 text-[10px] text-muted">{domain}</span>
      </div>
      <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-gradient-to-br from-accent/15 via-surface to-accent/5">
        <div aria-hidden="true" className="bg-dots absolute inset-0 opacity-60" />
        <span className="relative font-display text-5xl font-extrabold text-accent/40 transition duration-500 group-hover:scale-110 group-hover:text-accent/70">
          {title.charAt(0)}
        </span>
        <span className="absolute bottom-2 right-3 font-display text-[10px] font-semibold tracking-widest text-muted/70">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section border-y border-line bg-surface">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Projects</p>
          <h2 className="section-title max-w-2xl">Selected websites I&apos;ve built.</h2>
          <p className="mt-4 max-w-xl text-muted">Live sites from my portfolio. Click through to see them in action.</p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.url} delay={(i % 3) * 0.07}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-hover group block h-full p-4"
                aria-label={`${p.title} (opens in a new tab)`}
              >
                <Preview title={p.title} domain={p.domain} index={i} />
                <div className="mt-4 flex items-start justify-between gap-3 px-1 pb-1">
                  <div>
                    <h3 className="font-bold">{p.title}</h3>
                    <p className="mt-0.5 text-sm text-muted">{p.domain}</p>
                  </div>
                  <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
