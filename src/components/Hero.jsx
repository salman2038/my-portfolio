import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, MapPin, Sparkles } from 'lucide-react'
import profileImg from '../assets/profile.jpg'
import { profile, stats } from '../data/portfolioData'
import SocialLinks from './SocialLinks'
import CountUp from './CountUp'

function RoleRotator({ roles, reduce }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setI((v) => (v + 1) % roles.length), 2600)
    return () => clearInterval(id)
  }, [roles.length, reduce])

  return (
    <p className="mb-5 flex h-7 items-center gap-2 text-sm font-medium text-muted sm:text-base">
      <Sparkles size={16} className="text-accent" aria-hidden="true" />
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden="true" className="relative inline-block h-7 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={roles[i]}
            initial={reduce ? false : { y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="block leading-7 text-ink"
          >
            {roles[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const fade = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-36">
      {/* Background: grid + soft aurora */}
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[30rem] w-[30rem] rounded-full bg-accent/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-15%] top-40 h-[22rem] w-[22rem] rounded-full bg-sky-500/10 blur-3xl"
      />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            {...fade(0)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 text-xs font-medium text-muted shadow-soft backdrop-blur"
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
          <motion.h1 {...fade(0.1)} className="text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl">
            Building Digital Experiences That <span className="gradient-text">Drive Growth.</span>
          </motion.h1>

          <motion.div {...fade(0.15)} className="mt-6">
            <RoleRotator roles={profile.roles} reduce={reduce} />
          </motion.div>

          <motion.p {...fade(0.2)} className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.intro}
          </motion.p>

          <motion.div {...fade(0.3)} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary shadow-lift">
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
            className="absolute -inset-3 rotate-3 rounded-[2.2rem] border border-accent/25 bg-accent/5"
          />
          <div aria-hidden="true" className="bg-dots absolute -right-6 -top-6 h-28 w-28 rounded-2xl" />
          <img
            src={profileImg}
            alt="Portrait of Muhammad Salman"
            width="572"
            height="565"
            fetchPriority="high"
            className="relative aspect-[4/4.4] w-full rounded-[2rem] border border-line object-cover object-top shadow-lift"
          />
          <div className="absolute -bottom-5 -left-4 animate-float rounded-2xl border border-line bg-surface/90 px-4 py-3 shadow-soft backdrop-blur sm:-left-8">
            <p className="text-xs text-muted">Currently</p>
            <p className="text-sm font-semibold">Head of Web Development</p>
            <p className="text-xs text-accent">Data Rector</p>
          </div>
          <div className="absolute -right-3 top-10 hidden rounded-2xl border border-line bg-surface/90 px-4 py-3 shadow-soft backdrop-blur sm:block">
            <p className="font-display text-xl font-bold text-accent">60%</p>
            <p className="text-xs text-muted">faster load times</p>
          </div>
        </motion.div>
      </div>

      <div className="container-x relative mt-20 sm:mt-24">
        <dl className="card grid grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((s) => (
            <div key={s.label} className="px-6 py-5 text-center sm:text-left">
              <dt className="text-sm text-muted">{s.label}</dt>
              <dd className="font-display text-2xl font-bold">
                <CountUp value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
