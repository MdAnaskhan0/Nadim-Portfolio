import { useEffect, useRef, useState } from 'react'

/* true once the element has scrolled into view */
export function useSeen(threshold = 0.5) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), o.disconnect()), { threshold })
    ref.current && o.observe(ref.current)
    return () => o.disconnect()
  }, [threshold])
  return [ref, seen]
}

/* 1. ELECTRICAL CONNECTION: 24V + 0V power bus that energises as you scroll */
export function Bus() {
  useEffect(() => {
    let raf
    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const h = document.documentElement
        const max = h.scrollHeight - innerHeight
        h.style.setProperty('--p', max > 0 ? (scrollY / max).toFixed(4) : 0)
      })
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update) }
  }, [])
  const line = (x, c) => (
    <>
      <div className="absolute inset-y-0 w-[3px] bg-ink/25" style={{ left: x }} />
      <div className="absolute top-0 w-[3px]" style={{ left: x, height: 'calc(var(--p,0) * 100%)', background: c, boxShadow: `0 0 8px ${c}` }} />
    </>
  )
  return (
    <div aria-hidden className="pointer-events-none fixed bottom-0 left-4 top-14 z-30 hidden w-6 md:block">
      {line(2, 'var(--color-hot)')}
      {line(14, 'var(--color-dc)')}
    </div>
  )
}

/* Section heading = terminal-block tag; its LED lights and its wire energises when reached */
export function Head({ n, label, title, center }) {
  const [ref, on] = useSeen(0.6)
  return (
    <div ref={ref} className={`mb-10 ${center ? 'text-center' : ''}`}>
      <div className={`mb-3 flex items-center gap-3 ${center ? 'justify-center' : ''}`}>
        <span className="flex items-center gap-2 border border-ink/40 bg-plate px-2.5 py-1 font-mono text-xs">
          <i className={`h-2.5 w-2.5 rounded-full transition-colors duration-500 ${on ? 'bg-led shadow-[0_0_8px_var(--color-led)]' : 'bg-ink/30'}`} />
          X1:{n} {label}
        </span>
        <svg aria-hidden className="h-1 w-24 sm:w-40" viewBox="0 0 160 4" preserveAspectRatio="none">
          <line x1="0" x2="160" y1="2" y2="2" stroke="var(--color-ink)" strokeOpacity=".3" strokeWidth="3" />
          {on && <line x1="0" x2="160" y1="2" y2="2" stroke="var(--color-live)" strokeWidth="3" className="flow" />}
        </svg>
      </div>
      <h2 className="font-display text-4xl font-bold sm:text-5xl">{title}</h2>
    </div>
  )
}

/* ---------- ladder-logic drawing helpers ---------- */
const MONO = { fontFamily: 'var(--font-mono)', fontSize: 10.5 }
const Txt = (p) => <text textAnchor="middle" fill="var(--color-mute)" style={MONO} {...p} />

const Wire = ({ d, on }) => (
  <>
    <path d={d} fill="none" stroke="var(--color-ink)" strokeOpacity=".35" strokeWidth="3" />
    {on && <path d={d} fill="none" stroke="var(--color-live)" strokeWidth="3" className="flow" style={{ filter: 'drop-shadow(0 0 3px var(--color-live))' }} />}
  </>
)

const Contact = ({ x, y, on, nc, up, tag }) => (
  <g>
    <rect x={x} y={y - 15} width="30" height="30" fill="var(--color-plate)" />
    {on && <rect x={x + 3} y={y - 3} width="24" height="6" fill="var(--color-live)" />}
    <path d={`M${x} ${y - 15}V${y + 15}M${x + 30} ${y - 15}V${y + 15}`} stroke="var(--color-ink)" strokeWidth="3" />
    {nc && <path d={`M${x - 3} ${y + 13}L${x + 33} ${y - 13}`} stroke="var(--color-ink)" strokeWidth="2" />}
    <Txt x={x + 15} y={up ? y - 22 : y + 30}>{tag}</Txt>
  </g>
)

const Coil = ({ x, y, on, tag }) => (
  <g>
    <circle cx={x} cy={y} r="17" fill={on ? 'var(--color-led)' : 'var(--color-plate)'} stroke="var(--color-ink)" strokeWidth="3" style={{ transition: 'fill .2s' }} />
    <Txt x={x} y={y - 26}>{tag}</Txt>
  </g>
)

/* 2 + 3. PLC LOGIC and AUTOMATION: one live system.
   START -> seal-in latches rung 1 -> coil Q0.0 runs the conveyor.
   A box crossing the photo-eye closes I0.2 -> rung 2 -> coil Q0.1 lights the lamp. */
export function Plant() {
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const [run, setRun] = useState(false)
  const [press, setPress] = useState(false)
  const [eye, setEye] = useState(false)
  const [touched, setTouched] = useState(false)
  const runRef = useRef(false)
  const eyeRef = useRef(false)
  const off = useRef(0)
  const boxes = useRef([])
  runRef.current = run

  const push = () => { setPress(true); setRun(true); setTimeout(() => setPress(false), 450) }

  // auto demo until the visitor presses a button
  useEffect(() => {
    if (touched || reduce) return
    let to
    const step = (go) => { go ? push() : setRun(false); to = setTimeout(() => step(!go), go ? 11000 : 3500) }
    to = setTimeout(() => step(true), 800)
    return () => clearTimeout(to)
  }, [touched, reduce])

  // conveyor physics: move boxes while Q0.0 is on, read the photo-eye
  useEffect(() => {
    let raf, last = performance.now()
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (runRef.current) off.current += dt * 90
      let hit = false
      boxes.current.forEach((el, i) => {
        const x = ((off.current + i * 260) % 780) - 40
        el && el.setAttribute('transform', `translate(${x} 0)`)
        if (380 >= x && 380 <= x + 34) hit = true
      })
      if (hit !== eyeRef.current) { eyeRef.current = hit; setEye(hit) }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const btn = 'grid h-12 w-12 place-items-center rounded-full border-4 border-ink/70 font-display text-[11px] font-bold text-white transition-transform active:translate-y-0.5'
  return (
    <div className="relative border-2 border-ink/50 bg-plate p-4 shadow-[0_6px_0_rgba(31,41,51,.18)] sm:p-6">
      {['left-1.5 top-1.5', 'right-1.5 top-1.5', 'bottom-1.5 left-1.5', 'bottom-1.5 right-1.5'].map((c) => (
        <i key={c} aria-hidden className={`absolute ${c} h-2 w-2 rounded-full border border-ink/50 bg-panel`} />
      ))}

      <svg viewBox="0 0 760 220" className="w-full" role="img" aria-label="PLC ladder logic: start, stop and seal-in contacts energise the conveyor coil; the photo-eye energises the lamp coil">
        <path d="M24 24V206" stroke="var(--color-hot)" strokeWidth="5" />
        <path d="M736 24V206" stroke="var(--color-dc)" strokeWidth="5" />
        <Txt x="24" y="14">+24V</Txt>
        <Txt x="736" y="14">0V</Txt>

        <Wire on={run} d="M24 60H100M70 60V108H100M130 60H230M130 108H170V60M260 60H623M657 60H736" />
        <Contact x={100} y={60} on={press} up tag="I0.0 START" />
        <Contact x={100} y={108} on={run} tag="Q0.0 SEAL-IN" />
        <Contact x={230} y={60} on={run} nc up tag="I0.1 STOP" />
        <Coil x={640} y={60} on={run} tag="Q0.0 CONVEYOR" />

        <Wire on={eye} d="M24 190H100M130 190H623M657 190H736" />
        <Contact x={100} y={190} on={eye} up tag="I0.2 PHOTOEYE" />
        <Coil x={640} y={190} on={eye} tag="Q0.1 LAMP" />
      </svg>

      <svg viewBox="0 0 760 112" className="mt-2 w-full" role="img" aria-label="Conveyor belt carrying boxes past a photo-eye sensor and a signal lamp">
        <rect y="78" width="760" height="14" fill="var(--color-rail)" />
        <line x1="0" x2="760" y1="85" y2="85" stroke="var(--color-live)" strokeWidth="2" className={`flow belt ${run ? '' : 'paused'}`} />
        {[40, 200, 360, 520, 680].map((x) => <circle key={x} cx={x} cy="100" r="8" fill="none" stroke="var(--color-rail)" strokeWidth="3" />)}
        <rect x="697" y="30" width="6" height="48" fill="var(--color-rail)" />
        <rect x="689" y="12" width="22" height="20" fill={eye ? '#ffb000' : 'var(--color-panel)'} stroke="var(--color-ink)" strokeWidth="2.5" style={eye ? { filter: 'drop-shadow(0 0 6px #ffb000)' } : undefined} />
        {[0, 1, 2].map((i) => (
          <g key={i} ref={(el) => (boxes.current[i] = el)}>
            <rect y="48" width="34" height="30" fill="#b48a5a" stroke="var(--color-ink)" strokeWidth="2" />
            <path d="M17 48V78" stroke="var(--color-ink)" strokeOpacity=".35" strokeWidth="3" />
          </g>
        ))}
        <rect x="368" y="4" width="24" height="14" fill="var(--color-rail)" />
        <circle cx="380" cy="11" r="3.5" fill={eye ? 'var(--color-led)' : '#6b7780'} />
        <line x1="380" x2="380" y1="18" y2={eye ? 48 : 78} stroke="var(--color-live)" strokeWidth="2" strokeDasharray="3 3" />
      </svg>

      <div className="mt-3 flex items-center gap-4">
        <button aria-label="Start conveyor" className={`${btn} bg-led`} onClick={() => { setTouched(true); push() }}>START</button>
        <button aria-label="Stop conveyor" className={`${btn} bg-hot`} onClick={() => { setTouched(true); setRun(false) }}>STOP</button>
        <span className="ml-auto flex items-center gap-2 font-mono text-xs">
          <i className={`h-2.5 w-2.5 rounded-full ${run ? 'bg-led shadow-[0_0_8px_var(--color-led)]' : 'bg-ink/30'}`} />
          {run ? 'RUNNING' : 'STOPPED'}
        </span>
      </div>
    </div>
  )
}
