import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Logo } from './Logo'
import heroPortrait from '../assets/images/hero-portrait.jpg'
import { PosMock } from './PosMock'
import { Reveal, Heading, Counter, Tilt, ArrowIcon } from './ui'
import { sendContactEmail } from '../lib/emailjs'
import * as C from '../data/content'

const sections = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['contact', 'Contact'],
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const w = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <>
      <motion.div className="progress" style={{ scaleX: w }} />
      <motion.header className={'nav' + (scrolled ? ' scrolled' : '')} initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
        <a href="#top" className="nav-logo" aria-label="Home">
          <Logo size={38} />
          <span className="brand"><b>Hala Attar</b><small>Full-Stack Developer</small></span>
        </a>
        <nav className={'nav-links' + (open ? ' open' : '')}>
          {sections.map(([id, label]) => (
            <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="btn btn-sm" href={C.links.cv} target="_blank" rel="noopener" onClick={() => setOpen(false)}>Download CV</a>
        </nav>
        <button className={'burger' + (open ? ' open' : '')} onClick={() => setOpen(!open)} aria-label="Menu"><span /><span /></button>
      </motion.header>
    </>
  )
}

function Typer() {
  const [i, setI] = useState(0)
  const [txt, setTxt] = useState('')
  const [del, setDel] = useState(false)
  useEffect(() => {
    const full = C.roles[i]
    const t = setTimeout(() => {
      if (!del) {
        setTxt(full.slice(0, txt.length + 1))
        if (txt.length + 1 === full.length) setTimeout(() => setDel(true), 1400)
      } else {
        setTxt(full.slice(0, txt.length - 1))
        if (txt.length - 1 === 0) { setDel(false); setI((i + 1) % C.roles.length) }
      }
    }, del ? 35 : 70)
    return () => clearTimeout(t)
  }, [txt, del, i])
  return <span className="typer">{txt}<i /></span>
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 140])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -90])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const chips = [
    { t: 'React', c: 'c1' }, { t: 'Next.js', c: 'c2' }, { t: 'TypeScript', c: 'c3' }, { t: 'Node.js', c: 'c4' }, { t: 'MongoDB', c: 'c5' },
  ]
  return (
    <section className="hero" id="top" ref={ref}>
      <motion.div className="blob b1" style={{ y: y1 }} />
      <motion.div className="blob b2" style={{ y: y2 }} />
      <div className="sparkle s1">✦</div>
      <div className="sparkle s2">✦</div>
      <div className="sparkle s3">✦</div>
      <motion.div className="wrap hero-grid" style={{ opacity: fade }}>
        <div className="hero-copy">
          <motion.span className="pill" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <i /> Open to work · İzmir, Turkey
          </motion.span>
          <motion.p className="script hero-hi" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55, duration: 0.8 }}>Hello, I'm</motion.p>
          <h1>
            {['Hala', 'Attar'].map((w, i) => (
              <motion.span key={w} className={i ? 'rose' : ''} initial={{ opacity: 0, y: 70, rotate: 3 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: 0.65 + i * 0.15, duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}>
                {w}{' '}
              </motion.span>
            ))}
          </h1>
          <motion.p className="role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}><Typer /></motion.p>
          <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
            I build web apps with React, Next.js, TypeScript, Node.js and MongoDB. A restaurant POS and an order management system, both delivered to real clients.
          </motion.p>
          <motion.div className="cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35 }}>
            <a className="btn" href="#projects">View my work</a>
            <a className="btn btn-ghost" href="#contact">Let's connect</a>
          </motion.div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7, duration: 1, ease: [0.22, 0.61, 0.36, 1] }}>
          <div className="arch">
            <div className="ring" />
            <motion.div className="arch-in" animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
              <img src={heroPortrait} alt="Woman in a hijab seen from behind" />
              <span className="arch-tag">Full-Stack Developer</span>
            </motion.div>
          </div>
          {chips.map((c, i) => (
            <motion.span key={c.t} className={'float-chip ' + c.c} animate={{ y: [0, i % 2 ? 12 : -12, 0] }} transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: 'easeInOut' }}>{c.t}</motion.span>
          ))}
        </motion.div>
      </motion.div>
      <motion.div className="stack-row" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 0.9 }}>
        {C.stackRow.map((g) => (
          <div key={g.label}>
            <small>{g.label}</small>
            <b>{g.items}</b>
          </div>
        ))}
      </motion.div>
    </section>
  )
}

const STAT_ICONS = [
  <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>,
  <><path d="M12 3 3 8l9 5 9-5-9-5Z" /><path d="m3 13 9 5 9-5" /></>,
  <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" /></>,
  <><path d="m16 18 6-6-6-6M8 6l-6 6 6 6" /></>,
]

export function About() {
  return (
    <section className="section light" id="about">
      <div className="wrap">
        <Heading eyebrow="Who I am" title="About" script="me" />
        <div className="about-grid">
          <Reveal className="about-text">
            <p className="big">{C.summary}</p>
            <p>{C.method} Trilingual (Arabic, Turkish, English), with experience building Arabic RTL and multi-language interfaces.</p>
            <div className="cta">
              <a className="btn" href={C.links.cv} target="_blank" rel="noopener">Download CV</a>
              <a className="btn btn-ghost-dark" href={C.links.github} target="_blank" rel="noopener">GitHub <ArrowIcon /></a>
            </div>
          </Reveal>
          <Reveal className="about-side" delay={0.15}>
            <div className="card langs">
              <h3>Languages</h3>
              {C.languages.map((l, i) => (
                <div key={l.name} className="lang">
                  <div><b>{l.name}</b><span>{l.level}</span></div>
                  <div className="bar"><motion.i initial={{ width: 0 }} whileInView={{ width: l.pct + '%' }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.3 + i * 0.15 }} /></div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <div className="stats">
          {C.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="stat">
              <div className="stat-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {STAT_ICONS[i % STAT_ICONS.length]}
                </svg>
              </div>
              <b><Counter to={s.value} suffix={s.suffix} /></b>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section className="section dark" id="skills">
      <div className="blob b3" />
      <div className="wrap">
        <Heading eyebrow="Technical skills" title="My" script="toolbox" />
        <div className="skill-grid">
          {C.skillGroups.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 0.08} className="skill-card">
              <h3>{g.title}</h3>
              <div className="chips">
                {g.items.map((it, i) => (
                  <motion.span key={it} className="chip" initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.03 * i, duration: 0.4 }} whileHover={{ y: -4, scale: 1.06 }}>{it}</motion.span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const h = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <section className="section light" id="experience">
      <div className="wrap">
        <Heading eyebrow="Experience & education" title="My" script="journey" />
        <div className="timeline" ref={ref}>
          <div className="tl-track"><motion.i style={{ height: h }} /></div>
          {C.experience.map((j, i) => (
            <Reveal key={j.title} x={i % 2 ? 40 : -40} y={20} className="tl-item">
              <span className="tl-dot" />
              <div className="card">
                <span className="period">{j.period}</span>
                <h3>{j.title}</h3>
                <p className="org">{j.org}{j.note ? ' · ' + j.note : ''}</p>
                {j.points.length > 0 && <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function OmsShowcase() {
  const [tab, setTab] = useState(0)
  return (
    <div className="browser">
      <div className="browser-bar"><i /><i /><i /><span>{C.omsTabs[tab].url}</span></div>
      <div className="browser-body">
        <AnimatePresence mode="wait">
          <motion.img key={tab} src={C.omsTabs[tab].image} alt={C.omsTabs[tab].label} initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} />
        </AnimatePresence>
      </div>
      <div className="tabs">
        {C.omsTabs.map((t, i) => (<button key={t.label} className={i === tab ? 'on' : ''} onClick={() => setTab(i)}>{t.label}</button>))}
      </div>
    </div>
  )
}

export function Projects() {
  const t = C.tendos
  return (
    <section className="section dark" id="projects">
      <div className="blob b3" />
      <div className="wrap">
        <Heading eyebrow="Selected work" title="Featured" script="projects" />

        <div className="feature">
          <Reveal className="feature-copy">
            <span className="badge">★ Live with a real client</span>
            <h3>{t.title}</h3>
            <p className="kind">{t.kind}</p>
            <p>{t.description}</p>
            <ul className="ticks">{t.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            <div className="tags">{t.tags.map((x) => <span key={x}>{x}</span>)}</div>
            <a className="btn" href={t.link} target="_blank" rel="noopener">Open live system <ArrowIcon /></a>
          </Reveal>
          <Reveal className="feature-art" delay={0.15}>
            <Tilt><div className="device"><PosMock /></div></Tilt>
            <p className="caption">Recreated interface with sample data. Client data is never shown.</p>
          </Reveal>
        </div>

        <div className="feature flip">
          <Reveal className="feature-copy">
            <span className="badge">★ Delivered to a client</span>
            <h3>{C.oms.title}</h3>
            <p className="kind">{C.oms.kind}</p>
            <p>{C.oms.description}</p>
            <ul className="ticks">{C.oms.points.map((h) => <li key={h}>{h}</li>)}</ul>
            <div className="tags">{C.oms.tags.map((x) => <span key={x}>{x}</span>)}</div>
          </Reveal>
          <Reveal className="feature-art" delay={0.15}><OmsShowcase /></Reveal>
        </div>

        <Reveal>
          <div className="habib">
            <div>
              <span className="badge">Internship · Live platform</span>
              <h3>{C.habib.title}</h3>
              <p>{C.habib.description}</p>
              <div className="tags">{C.habib.tags.map((x) => <span key={x}>{x}</span>)}</div>
            </div>
            <a className="btn" href={C.habib.link} target="_blank" rel="noopener">{C.habib.linkLabel} <ArrowIcon /></a>
          </div>
        </Reveal>

        <Reveal><h3 className="sub-title">More projects</h3></Reveal>
        <div className="grid">
          {C.projects.map((p, i) => {
            const Tag = p.link ? 'a' : 'div'
            return (
              <Reveal key={p.title} delay={(i % 3) * 0.08}>
                <Tilt className="tilt">
                  <Tag className="pcard" {...(p.link ? { href: p.link, target: '_blank', rel: 'noopener' } : {})}>
                    <div className="pthumb">
                      {p.image ? <img src={p.image} alt={p.title} loading="lazy" /> : <span>{p.title.split(/[ :]/)[0]}</span>}
                    </div>
                    <div className="pbody">
                      <small>{p.kind}</small>
                      <h4>{p.title}{p.link && <ArrowIcon />}</h4>
                      <p>{p.description}</p>
                      <div className="tags">{p.tags.map((x) => <span key={x}>{x}</span>)}</div>
                    </div>
                  </Tag>
                </Tilt>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = e.currentTarget
    const d = new FormData(f)
    setStatus('sending')
    try {
      await sendContactEmail({ name: String(d.get('name') ?? ''), email: String(d.get('email') ?? ''), message: String(d.get('message') ?? '') })
      setStatus('ok')
      f.reset()
    } catch {
      setStatus('err')
    }
  }
  return (
    <section className="section light" id="contact">
      <div className="wrap contact-grid">
        <Reveal>
          <span className="eyebrow">Get in touch</span>
          <h2 className="big-h">Let's build <span className="script">something</span> together.</h2>
          <p className="lead-d">Open to freelance projects, collaborations and full-time roles. Tell me what you need.</p>
          <div className="contact-links">
            <a href={'mailto:' + C.links.email}>{C.links.email}</a>
            <a href={C.links.whatsapp} target="_blank" rel="noopener">WhatsApp · {C.links.phone}</a>
            <a href={C.links.github} target="_blank" rel="noopener">GitHub</a>
            <a href={C.links.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <form className="card form" onSubmit={submit}>
            <label>Name<input name="name" required placeholder="Your name" /></label>
            <label>Email<input name="email" type="email" required placeholder="you@email.com" /></label>
            <label>Message<textarea name="message" required rows={5} placeholder="How can I help?" /></label>
            <button className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
            {status === 'ok' && <p className="ok">Thank you! Your message was sent.</p>}
            {status === 'err' && <p className="err">Could not send. Email me directly at {C.links.email}</p>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <Logo size={34} />
      <p>© {new Date().getFullYear()} Hala Attar · Full-Stack Developer · İzmir, Turkey</p>
    </footer>
  )
}
