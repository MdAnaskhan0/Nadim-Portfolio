import { useState } from 'react'
import d from './data.json'
import photo from './assets/photo.png'
import { Bus, Head, Plant } from './fx.jsx'

const links = ['About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact']
const email = ['towhednadim1', 'gmail.com'].join('@')
const pad = 'px-5 py-20 md:pl-20 md:pr-10'

const Tag = ({ children, blue }) => (
  <span className={`border px-1.5 py-0.5 font-mono text-[10.5px] ${blue ? 'border-dc/40 text-dc' : 'border-ink/30 text-ink'}`}>{children}</span>
)
const Led = () => <i className="h-2.5 w-2.5 shrink-0 rounded-full bg-led" />

const Section = ({ id, n, label, title, children }) => (
  <section id={id} className={pad}>
    <div className="mx-auto max-w-6xl">
      <Head n={n} label={label} title={title} />
      {children}
    </div>
  </section>
)

function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b-4 border-live bg-rail text-panel">
      <div className="flex h-14 items-center justify-between px-5 md:px-10">
        <a href="#hero" className="font-display text-2xl font-bold tracking-wide text-live">TAN_</a>
        <ul className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-14 flex-col bg-rail md:static md:flex md:flex-row md:gap-7`}>
          {links.map((l) => (
            <li key={l}>
              <a href={'#' + l.toLowerCase()} onClick={() => setOpen(false)} className="block px-5 py-4 font-display text-lg tracking-wide hover:text-live md:p-0 md:text-base">{l}</a>
            </li>
          ))}
        </ul>
        <button className="text-2xl md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
      </div>
    </nav>
  )
}

function Hero() {
  const stats = [['3.77', 'B.Sc CGPA'], ['2+', 'Years Exp.'], ['34', 'Projects'], ['4', 'Certifications']]
  return (
    <section id="hero" className="px-5 pb-16 pt-28 md:pl-20 md:pr-10">
      <div className="mx-auto grid max-w-6xl items-end gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 border border-ink/40 bg-plate px-3 py-1 text-sm">
            <i className="blink h-2.5 w-2.5 rounded-full bg-led" />Available for Opportunities
          </p>
          <h1 className="font-display text-7xl font-bold leading-[.9] sm:text-8xl lg:text-9xl">Towhed<br />Ahmed<br />Nadim</h1>
          <p className="mt-5 font-display text-2xl font-semibold text-dc">Electrical Engineer — Industrial Automation</p>
          <p className="mt-3 max-w-xl text-mute">Specializing in PLC Systems, SCADA, HMI, and Cargo Handling Infrastructure at H &amp; B Tech - Concern of Hyundai Movex Co., Ltd., Dhaka.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="border-2 border-ink bg-live px-5 py-3 text-sm font-semibold hover:bg-ink hover:text-live">↓ View Projects</a>
            <a href="#contact" className="border-2 border-ink px-5 py-3 text-sm hover:bg-ink hover:text-panel">Get in Touch</a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
            {stats.map(([n, l]) => (
              <div key={l} className="border-l-4 border-live pl-3">
                <div className="font-display text-4xl font-bold leading-none">{n}</div>
                <div className="text-xs text-mute">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <img src={photo} alt="Towhed Ahmed Nadim" className="mx-auto w-full max-w-[340px] lg:max-w-none" />
      </div>
      <div className="mx-auto mt-14 max-w-6xl"><Plant /></div>
    </section>
  )
}

const Card = ({ p, mega }) => (
  <article className="group relative flex flex-col gap-2 overflow-hidden border border-ink/30 bg-plate p-5 transition-shadow hover:shadow-[4px_4px_0_var(--color-ink)]">
    <svg aria-hidden className={`absolute inset-x-0 top-0 h-1 w-full ${mega ? '' : 'opacity-0 transition-opacity group-hover:opacity-100'}`} preserveAspectRatio="none" viewBox="0 0 100 4">
      <line x1="0" x2="100" y1="2" y2="2" stroke="var(--color-live)" strokeWidth="4" vectorEffect="non-scaling-stroke" className="flow" />
    </svg>
    <span className={`font-mono text-xs ${mega ? 'text-dc' : 'text-mute'}`}>{p.num}</span>
    <h4 className="font-display text-xl font-bold leading-tight">{p.title}</h4>
    <p className="text-sm text-mute">{p.desc}</p>
    <div className="mt-auto flex flex-wrap gap-1.5 pt-2">{p.tags.map(([t, b]) => <Tag key={t} blue={b}>{t}</Tag>)}</div>
  </article>
)

const Plate = ({ children, ...p }) => (
  <a {...p} className="inline-flex items-center gap-2 border-2 border-ink/50 bg-plate px-4 py-3 text-sm transition hover:border-live hover:shadow-[3px_3px_0_var(--color-live)]">{children}</a>
)

export default function App() {
  return (
    <>
      <Bus />
      <Nav />
      <main>
        <Hero />

        <Section id="about" n={1} label="About" title="Who I Am">
          <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-4 text-mute">{d.about.map((p) => <p key={p}>{p}</p>)}</div>
            <dl className="grid content-start gap-3">
              {d.details.map((x) => (
                <div key={x.label} className="border-l-4 border-dc bg-plate px-4 py-3">
                  <dt className="text-xs text-mute">{x.label}</dt>
                  <dd>{x.value ?? email}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="experience" n={2} label="Experience" title="Career Timeline">
          <div className="relative">
            <div className="wire-v absolute bottom-0 left-[7px] top-2 w-[3px] md:left-[163px]" />
            {d.timeline.map((t) => (
              <div key={t.role + t.company} className="relative grid gap-1 pb-12 pl-8 md:grid-cols-[150px_1fr] md:gap-10 md:pl-0">
                <div className="text-sm text-mute md:text-right">{t.date.map((x) => <span key={x} className="block">{x}</span>)}</div>
                <span className="absolute left-0 top-1.5 grid h-[17px] w-[17px] place-items-center rounded-full border-2 border-ink bg-plate md:left-[156px]"><i className="h-1.5 w-1.5 bg-ink" /></span>
                <div>
                  <p className="text-sm font-semibold text-dc">{t.company}</p>
                  <h3 className="font-display text-2xl font-bold">{t.role}</h3>
                  <p className="mt-1 max-w-3xl text-mute">{t.desc}</p>
                  {t.badge && <span className="mt-3 inline-flex items-center gap-2 border border-ink/40 bg-plate px-2 py-0.5 text-xs"><Led />{t.badge}</span>}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" n={3} label="Projects" title="Automation & PLC Projects">
          <p className="mb-12 flex gap-3 border-2 border-live bg-plate p-4">
            <span>⚡</span>
            <span><b>6 Mega Projects</b> completed using PLC &amp; HMI (Siemens) — full-scale industrial systems designed and implemented end-to-end, followed by 28 core &amp; advanced automation projects.</span>
          </p>
          {d.groups.map((g) => (
            <div key={g.title} className="mb-14">
              <h3 className="mb-5 flex flex-wrap items-center gap-3 border-b-2 border-ink/30 pb-2 font-display text-2xl font-bold">
                {g.title}
                <span className="border border-ink/40 bg-plate px-2 py-0.5 font-sans text-xs font-medium">{g.badge}</span>
              </h3>
              <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${g.mega ? '' : 'xl:grid-cols-4'}`}>
                {g.items.map((p) => <Card key={p.num} p={p} mega={g.mega} />)}
              </div>
            </div>
          ))}
        </Section>

        <Section id="skills" n={4} label="Skills" title="Competencies">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {d.skills.map((s) => (
              <div key={s.cat} className="border border-ink/30 bg-plate p-5">
                <h3 className="mb-3 flex items-center gap-2 font-display text-xl font-bold"><i className="h-2.5 w-2.5 rounded-full bg-live" />{s.cat}</h3>
                <div className="flex flex-wrap gap-1.5">{s.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="education" n={5} label="Education" title="Academic Background">
          <div className="grid gap-4 md:grid-cols-3">
            {d.edu.map((e) => (
              <div key={e.degree} className="border-2 border-ink/50 bg-plate p-6">
                <h3 className="font-display text-xl font-bold">{e.degree}</h3>
                <p className="text-sm text-mute">{e.inst}</p>
                <p className="mt-1 text-sm text-mute">{e.year}</p>
                <p className="mt-3 inline-flex items-center gap-2 border border-ink/40 px-3 py-1 text-sm"><Led />{e.result}</p>
              </div>
            ))}
          </div>
        </Section>

        <section id="contact" className={pad}>
          <div className="mx-auto max-w-2xl text-center">
            <Head n={6} label="Contact" title="Let’s Connect" center />
            <p className="mb-8 text-mute">Whether you have a project in mind, a role to discuss, or just want to talk about industrial automation — I would love to hear from you.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Plate href={'mailto:' + email}>{email}</Plate>
              <Plate href="tel:+8801822889034">+880 1822 889034</Plate>
              <Plate href="https://www.linkedin.com/in/nadim-electrical-engineer" target="_blank" rel="noopener">LinkedIn</Plate>
              <Plate href="https://www.facebook.com/towhed.nadim" target="_blank" rel="noopener">Facebook</Plate>
              <span className="inline-flex items-center border-2 border-ink/30 px-4 py-3 text-sm">Dhaka, Bangladesh</span>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-1 bg-rail px-5 py-6 text-sm text-panel md:flex-row md:justify-between md:pl-20 md:pr-10">
        <span>© 2025 Towhed Ahmed Nadim</span>
        <span>Electrical Engineer · Dhaka, Bangladesh</span>
      </footer>
    </>
  )
}
