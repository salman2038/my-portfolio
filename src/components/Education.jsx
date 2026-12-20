import { Award, GraduationCap, Languages } from 'lucide-react'
import { certifications, education, languages } from '../data/portfolioData'
import Reveal from './Reveal'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Education</p>
          <h2 className="section-title max-w-2xl">Computer science, then data science.</h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted">
              <GraduationCap size={16} aria-hidden="true" /> Academic
            </h3>
            <ul className="space-y-4">
              {education.map((e) => (
                <li key={e.degree}>
                  <Reveal>
                    <div className="card card-hover p-6">
                      <p className="text-sm text-muted">{e.period}</p>
                      <h4 className="mt-1 font-bold">{e.degree}</h4>
                      <p className="text-sm text-accent">{e.school}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted">
              <Award size={16} aria-hidden="true" /> Certifications
            </h3>
            <ul className="space-y-4">
              {certifications.map((c) => (
                <li key={c.title}>
                  <Reveal>
                    <div className="card card-hover p-6">
                      <p className="text-sm text-muted">{c.date}</p>
                      <h4 className="mt-1 font-bold">{c.title}</h4>
                      <p className="text-sm text-accent">{c.issuer}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
              <li>
                <Reveal>
                  <div className="card p-6">
                    <p className="flex items-center gap-2 text-sm text-muted">
                      <Languages size={15} aria-hidden="true" /> Languages
                    </p>
                    <p className="mt-1 font-semibold">{languages.join(' · ')}</p>
                  </div>
                </Reveal>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
