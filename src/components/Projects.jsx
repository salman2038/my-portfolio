import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/portfolioData'
import Reveal from './Reveal'

// Placeholder visual: a browser-style frame with the site's initial.
// Swap for real screenshots by adding an `image` field to each project.
function Preview({ title, domain }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-bg">
      <div className="flex items-center gap-1.5 border-b border-line bg-white px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="ml-2 truncate rounded bg-bg px-2 py-0.5 text-[10px] text-muted">{domain}</span>
      </div>
      <div className="flex aspect-[16/9] items-center justify-center bg-gradient-to-br from-accent/10 via-white to-accent/5">
        <span className="font-display text-5xl font-extrabold text-accent/30 transition duration-300 group-hover:scale-110 group-hover:text-accent/50">
          {title.charAt(0)}
        </span>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section border-y border-line bg-white">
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
                <Preview title={p.title} domain={p.domain} />
                <div className="mt-4 flex items-start justify-between gap-3 px-1 pb-1">
                  <div>
                    <h3 className="font-bold">{p.title}</h3>
                    <p className="mt-0.5 text-sm text-muted">{p.domain}</p>
                  </div>
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="mt-1 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
