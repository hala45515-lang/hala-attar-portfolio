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
          {sections.map(([id, label], i) => (
            <a key={id} href={'#' + id} onClick={() => setOpen(false)}><sup>0{i + 1}</sup>{label}</a>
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
  const yArt = useTransform(scrollYProgress, [0, 1], [0, 90])
  const yBack = useTransform(scrollYProgress, [0, 1], [0, -50])
  const ease = [0.22, 0.61, 0.36, 1] as const
  return (
    <section className="hero" id="top" ref={ref}>
      <div className="grid-bg" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <motion.span className="hero-kicker" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <i /> Hello, I'm
          </motion.span>
          <h1>
            <span className="line"><motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.45, duration: 1, ease }}>Hala</motion.span></span>
            <span className="line indent"><motion.span className="ital" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.6, duration: 1, ease }}>Attar</motion.span></span>
          </h1>
          <motion.p className="role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}><Typer /></motion.p>
          <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
            I build web apps with React, Next.js, TypeScript, Node.js and MongoDB. A restaurant POS and an order management system, both delivered to real clients.
          </motion.p>
          <motion.div className="cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35 }}>
            <a className="btn" href="#projects">View my work <ArrowIcon /></a>
            <a className="link-arrow" href="#contact">Let's connect <ArrowIcon /></a>
          </motion.div>
        </div>
        <motion.div className="hero-art" style={{ y: yArt }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1.2 }}>
          <motion.div className="arch-back" style={{ y: yBack }} />
          <div className="arch-lines" />
          <motion.div className="arch" initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ delay: 0.6, duration: 1.3, ease }}>
            <img src={heroPortrait} alt="Woman in a hijab seen from behind" />
          </motion.div>
          <div className="seal" aria-hidden>
            <svg viewBox="0 0 120 120">
              <defs><path id="sealpath" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
              <text><textPath href="#sealpath">OPEN TO WORK • İZMİR • TÜRKİYE •</textPath></text>
            </svg>
            <b>✦</b>
          </div>
          <span className="year">Portfolio<br />{new Date().getFullYear()}</span>
        </motion.div>
      </div>
      <motion.div className="stack-row wrap" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 0.9 }}>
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

export function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <Heading num="01" eyebrow="About" title="A bit" script="about me" />
        <div className="about-grid">
          <Reveal className="about-text">
            <p className="big">{C.summary}</p>
            <p>{C.method} Trilingual (Arabic, Turkish, English), with experience building Arabic RTL and multi-language interfaces.</p>
            <div className="cta">
              <a className="btn" href={C.links.cv} target="_blank" rel="noopener">Download CV <ArrowIcon /></a>
              <a className="link-arrow" href={C.links.github} target="_blank" rel="noopener">GitHub <ArrowIcon /></a>
            </div>
          </Reveal>
          <Reveal className="about-side" delay={0.15}>
            <div className="langs">
              <h3><span className="mini">Languages</span></h3>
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
    <section className="section tint" id="skills">
      <div className="wrap">
        <Heading num="02" eyebrow="Expertise" title="Technologies &" script="skills" />
        <div className="skill-list">
          {C.skillGroups.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 0.06} className="skill-row">
              <div className="skill-title"><em>{String(gi + 1).padStart(2, '0')}</em><h3>{g.title}</h3></div>
              <ul className="skill-items">
                {g.items.map((it) => (<li key={it}>{it}</li>))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <Heading num="03" eyebrow="Experience & education" title="My" script="journey" />
        <div className="xp-list">
          {C.experience.map((j, i) => (
            <Reveal key={j.title} delay={0.05} className="xp">
              <div className="xp-when"><em>{String(i + 1).padStart(2, '0')}</em><span>{j.period}</span></div>
              <div className="xp-what">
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
    <section className="section tint" id="projects">
      <div className="wrap">
        <Heading num="04" eyebrow="Selected work" title="Featured" script="projects" />

        <div className="feature">
          <Reveal className="feature-copy">
            <span className="badge">Live with a real client</span>
            <h3>{t.title}</h3>
            <p className="kind">{t.kind}</p>
            <p>{t.description}</p>
            <ul className="ticks">{t.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            <div className="tags">{t.tags.map((x) => <span key={x}>{x}</span>)}</div>
            <a className="btn" href={t.link} target="_blank" rel="noopener">Open live system <ArrowIcon /></a>
          </Reveal>
          <Reveal className="feature-art" delay={0.15}>
            <div className="plate"><span className="num">01</span><Tilt><div className="device"><PosMock /></div></Tilt></div>
            <p className="caption">Recreated interface with sample data. Client data is never shown.</p>
          </Reveal>
        </div>

        <div className="feature flip">
          <Reveal className="feature-copy">
            <span className="badge">Delivered to a client</span>
            <h3>{C.oms.title}</h3>
            <p className="kind">{C.oms.kind}</p>
            <p>{C.oms.description}</p>
            <ul className="ticks">{C.oms.points.map((h) => <li key={h}>{h}</li>)}</ul>
            <div className="tags">{C.oms.tags.map((x) => <span key={x}>{x}</span>)}</div>
          </Reveal>
          <Reveal className="feature-art" delay={0.15}><div className="plate"><span className="num">02</span><OmsShowcase /></div></Reveal>
        </div>

        <Reveal>
          <div className="habib">
            <span className="num">03</span>
            <div>
              <span className="badge">Internship · Live platform</span>
              <h3>{C.habib.title}</h3>
              <p>{C.habib.description}</p>
              <div className="tags">{C.habib.tags.map((x) => <span key={x}>{x}</span>)}</div>
            </div>
            <a className="btn" href={C.habib.link} target="_blank" rel="noopener">{C.habib.linkLabel} <ArrowIcon /></a>
          </div>
        </Reveal>

        <Reveal><h3 className="sub-title">More <span className="ital">projects</span></h3></Reveal>
        <div className="grid">
          {C.projects.map((p, i) => {
            const Tag = p.link ? 'a' : 'div'
            return (
              <Reveal key={p.title} delay={(i % 3) * 0.08}>
                <Tilt className="tilt">
                  <Tag className="pcard" {...(p.link ? { href: p.link, target: '_blank', rel: 'noopener' } : {})}>
                    <div className="pthumb">
                      {p.image ? <img src={p.image} alt={p.title} loading="lazy" /> : <span>{p.title.split(/[ :]/)[0]}</span>}
                      <em>{String(i + 4).padStart(2, '0')}</em>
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
    <section className="section" id="contact">
      <div className="wrap">
        <Heading num="05" eyebrow="Contact" title="Let's build" script="something great." />
        <div className="contact-grid">
          <Reveal>
            <p className="lead-d">Open to freelance projects, collaborations and full-time roles. Tell me what you need.</p>
            <div className="contact-links">
              <a href={'mailto:' + C.links.email}><span>Email</span>{C.links.email}<ArrowIcon /></a>
              <a href={C.links.whatsapp} target="_blank" rel="noopener"><span>WhatsApp</span>{C.links.phone}<ArrowIcon /></a>
              <a href={C.links.github} target="_blank" rel="noopener"><span>GitHub</span>hala45515-lang<ArrowIcon /></a>
              <a href={C.links.linkedin} target="_blank" rel="noopener"><span>LinkedIn</span>Hala Attar<ArrowIcon /></a>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <form className="form" onSubmit={submit}>
              <label>Name<input name="name" required placeholder="Your name" /></label>
              <label>Email<input name="email" type="email" required placeholder="you@email.com" /></label>
              <label>Message<textarea name="message" required rows={4} placeholder="How can I help?" /></label>
              <button className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'} <ArrowIcon /></button>
              {status === 'ok' && <p className="ok">Thank you! Your message was sent.</p>}
              {status === 'err' && <p className="err">Could not send. Email me directly at {C.links.email}</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot">
        <Logo size={34} />
        <p>© {new Date().getFullYear()} Hala Attar · Full-Stack Developer · İzmir, Turkey</p>
        <a href="#top" className="link-arrow">Back to top ↑</a>
      </div>
    </footer>
  )
}
