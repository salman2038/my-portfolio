import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

// Animates the leading number of values like "6+" or "60%". Non-numeric values render as-is.
export default function CountUp({ value }) {
  const match = /^(\d+)(.*)$/.exec(value)
  const target = match ? Number(match[1]) : null
  const suffix = match ? match[2] : ''
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce && target !== null ? target : 0)

  useEffect(() => {
    if (target === null || !inView || reduce) return
    const controls = animate(0, target, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (v) => setN(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduce, target])

  if (target === null) return <span ref={ref}>{value}</span>
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}
