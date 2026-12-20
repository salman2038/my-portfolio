import { skills } from '../data/portfolioData'
import Reveal from './Reveal'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Skills</p>
          <h2 className="section-title max-w-2xl">The toolkit behind the work.</h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <Reveal key={group.category} delay={(i % 3) * 0.07}>
              <div className="card card-hover h-full p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">{group.category}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <li key={s} className="badge !bg-surface shadow-sm transition hover:border-accent hover:text-accent">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
