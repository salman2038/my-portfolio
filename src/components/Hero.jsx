import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'
import profileImg from '../assets/profile.jpg'
import { profile, stats } from '../data/portfolioData'
import SocialLinks from './SocialLinks'

export default function Hero() {
  const reduce = useReducedMotion()
  const fade = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl"
      />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            {...fade(0)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-medium text-muted shadow-soft"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to remote &amp; international projects
          </motion.p>

          <motion.p {...fade(0.05)} className="mb-3 text-lg font-medium text-muted">
            Hi, I&apos;m {profile.name}
          </motion.p>
          <motion.h1
            {...fade(0.1)}
            className="text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl"
          >
            Building Digital Experiences That <span className="text-accent">Drive Growth.</span>
          </motion.h1>
          <motion.p {...fade(0.2)} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.intro}
          </motion.p>

          <motion.div {...fade(0.3)} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View My Work <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn-ghost">
              Let&apos;s Talk
            </a>
          </motion.div>

          <motion.div {...fade(0.4)} className="mt-8 flex flex-wrap items-center gap-5">
            <SocialLinks />
            <span className="inline-flex items-center gap-1.5 text-sm text-muted">
              <MapPin size={15} aria-hidden="true" /> {profile.location}
            </span>
          </motion.div>
        </div>

        <motion.div {...fade(0.2)} className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rotate-3 rounded-[2.2rem] border border-accent/20 bg-accent/5"
          />
          <img
            src={profileImg}
            alt="Portrait of Muhammad Salman"
            width="572"
            height="565"
            fetchPriority="high"
            className="relative aspect-[4/4.4] w-full rounded-[2rem] border border-line object-cover object-top shadow-lift"
          />
          <div className="absolute -bottom-5 -left-4 rounded-2xl border border-line bg-white px-4 py-3 shadow-soft sm:-left-8">
            <p className="text-xs text-muted">Currently</p>
            <p className="text-sm font-semibold">Head of Web Development</p>
            <p className="text-xs text-accent">Data Rector</p>
          </div>
        </motion.div>
      </div>

      <div className="container-x relative mt-20 sm:mt-24">
        <dl className="card grid grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((s) => (
            <div key={s.label} className="px-6 py-5 text-center sm:text-left">
              <dt className="order-2 text-sm text-muted">{s.label}</dt>
              <dd className="font-display text-2xl font-bold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
