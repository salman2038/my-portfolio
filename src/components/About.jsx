import { Code2, Users, LineChart } from 'lucide-react'
import { about, profile } from '../data/portfolioData'
import Reveal from './Reveal'

const pillars = [
  { Icon: Code2, title: 'WordPress craft', text: 'Custom themes, plugins and WooCommerce builds.' },
  { Icon: Users, title: 'Team leadership', text: 'Led developers and managed client relationships.' },
  { Icon: LineChart, title: 'Data minded', text: 'MS in Data Science, Power BI and Google Analytics.' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2 className="section-title">A developer who also leads, measures and optimises.</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {profile.roles.map((r) => (
              <li key={r} className="badge">
                {r}
              </li>
            ))}
          </ul>
        </Reveal>

        <div>
          <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {about.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {pillars.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="card card-hover h-full p-5">
                  <Icon size={20} className="mb-3 text-accent" aria-hidden="true" />
                  <h3 className="text-sm font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
