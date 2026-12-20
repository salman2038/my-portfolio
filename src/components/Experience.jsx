import { TrendingUp } from 'lucide-react'
import { experience } from '../data/portfolioData'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section id="experience" className="section border-y border-line bg-surface">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Experience</p>
          <h2 className="section-title max-w-2xl">From junior developer to head of web development.</h2>
        </Reveal>

        <ol className="relative mt-14 space-y-6 border-l border-line pl-6 sm:pl-10">
          {experience.map((job, i) => (
            <li key={`${job.company}-${job.title}`} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[1.95rem] top-7 h-3 w-3 rounded-full border-2 border-surface sm:-left-[2.95rem] ${
                  i === 0 ? 'bg-accent ring-4 ring-accent/20' : 'bg-line'
                }`}
              />
              <Reveal>
                <article className="card card-hover p-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-bold">{job.title}</h3>
                      <p className="text-sm font-medium text-accent">{job.company}</p>
                    </div>
                    <p className="text-sm text-muted">{job.period}</p>
                  </div>

                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-accent/50">
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {job.highlight && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                        <TrendingUp size={13} aria-hidden="true" /> {job.highlight}
                      </span>
                    )}
                    {job.tags.map((t) => (
                      <span key={t} className="badge">
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
