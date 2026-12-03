import { motion } from 'framer-motion'
import { useEffect, useState, type FormEvent } from 'react'
import heroPortrait from '../assets/images/hero-portrait.jpg'
import { PosMock } from './PosMock'
import { Reveal, Counter } from './ui'
import { sendContactEmail } from '../lib/emailjs'
import * as C from '../data/content'
import { AnimatePresence } from 'framer-motion'

const nav = [
  ['top', 'HOME'],
  ['about', 'ABOUT'],
  ['work', 'PROJECTS'],
  ['contact', 'CONTACT'],
]

function Arrow({ cls = '' }: { cls?: string }) {
  return (
    <svg className={'ar ' + cls} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
    </svg>
  )
}
function ArrowUR() {
  return (
    <svg className="ar" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 7h10v10" /><path d="M7 17 17 7" />
    </svg>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('top')
  useEffect(() => {
    const f = () => {
      let cur = 'top'
      for (const [id] of nav) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < 160) cur = id
      }
      setActive(cur)
    }
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className="hdr">
      <nav className="hdr-in" aria-label="Main navigation">
        <a href="#top" className="hdr-logo">HA.</a>
        <ul className="hdr-links">
          {nav.map(([id, l]) => (
            <li key={id}><a href={'#' + id} className={active === id ? 'on' : ''}>{l}<span /></a></li>
          ))}
          <li><a href={C.links.cv} target="_blank" rel="noopener" className="cvlink">CV ↓</a></li>
        </ul>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <span className={open ? 'x' : ''} />
        </button>
      </nav>
      <div className={'mobile-menu' + (open ? ' open' : '')}>
        {nav.map(([id, l]) => (<a key={id} href={'#' + id} onClick={() => setOpen(false)}>{l}</a>))}
        <a href={C.links.cv} target="_blank" rel="noopener" onClick={() => setOpen(false)}>DOWNLOAD CV</a>
      </div>
    </header>
  )
}

export function Hero() {
  const e = [0.22, 0.61, 0.36, 1] as const
  const up = (d: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.8, ease: e } })
  return (
    <section className="hero" id="top">
      <div className="hero-grid-bg" />
      <div className="hero-top">
        <div className="row">
          <span>01 — Full-Stack Developer</span><span className="hl" /><span className="soft">Available for freelance</span>
        </div>
        <span className="yr">2026</span>
      </div>
      <div className="hero-main">
        <div className="hero-cols">
          <div className="hero-text">
            <motion.p className="hi" {...up(0.2)}>Hi, I'm Hala Attar</motion.p>
            <h1>
              <motion.span {...up(0.3)}>FULL-STACK</motion.span>
              <motion.span className="ind" {...up(0.42)}>DEVELOPER</motion.span>
            </h1>
            <motion.p className="intro" {...up(0.55)}>I build web apps with React, Next.js, TypeScript, Node.js and MongoDB. A restaurant POS and an order management system, both delivered to real clients.</motion.p>
            <motion.div className="hero-btns" {...up(0.7)}>
              <a className="btn-solid" href="#work">VIEW MY WORK<Arrow /></a>
              <a className="btn-text" href="#contact">LET'S TALK<Arrow /></a>
            </motion.div>
          </div>
          <motion.div className="hero-art" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1 }}>
            <svg className="blob" viewBox="0 0 480 620" fill="none" aria-hidden preserveAspectRatio="xMidYMid slice">
              <path d="M312 38C368 72 422 148 438 236C456 336 404 412 348 478C288 548 214 598 148 586C78 572 42 492 48 406C54 318 102 268 128 198C156 122 148 58 198 32C248 6 268 12 312 38Z" fill="#b47e8b" opacity="0.55" />
              <path d="M86 214C132 168 214 186 272 164C338 140 392 168 404 230C418 300 364 354 308 404C248 458 176 492 122 454C68 416 28 338 48 278C64 232 52 248 86 214Z" fill="#f3c8d3" opacity="0.7" />
            </svg>
            <div className="photo">
              <img src={heroPortrait} alt="Woman in a hijab seen from behind" />
              <div className="seal">
                <svg viewBox="0 0 120 120" aria-hidden>
                  <defs><path id="badgeCircle" d="M 60,60 m -48,0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0" /></defs>
                  <text><textPath href="#badgeCircle">AVAILABLE FOR WORK • </textPath></text>
                </svg>
                <a href="#contact" aria-label="Available for work, contact me"><Arrow cls="sm" /></a>
              </div>
            </div>
            <div className="port"><span>Portfolio</span><span className="a">2026</span></div>
          </motion.div>
        </div>
      </div>
      <div className="hero-bottom">
        <div className="row"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></svg><span>Scroll to explore</span></div>
        <div className="row r"><span className="hl" /><span>React • Next.js • TypeScript</span></div>
      </div>
    </section>
  )
}

export function About() {
  const items = [
    ['Focus', 'Full-stack web apps with React, Next.js, TypeScript, Node.js and MongoDB'],
    ['Approach', C.method],
    ['Goal', 'Open to freelance projects, collaborations and full-time roles'],
    ['Languages', C.languages.map((l) => `${l.name} (${l.level})`).join(' · ')],
  ]
  return (
    <section className="sec" id="about">
      <div className="box">
        <Reveal className="narrow">
          <div className="head">
            <p className="lab">02 — About</p>
            <h2>A bit about me</h2>
          </div>
          <div className="about-cols">
            <div>
              <p className="lead">{C.summary}</p>
              <p className="small">Trilingual (Arabic, Turkish, English), with experience building Arabic RTL and multi-language interfaces.</p>
              <a className="btn-text dark" href={C.links.cv} target="_blank" rel="noopener">Download CV<Arrow /></a>
            </div>
            <div className="about-items">
              {items.map(([h, p], i) => (
                <div key={h} className="ai" style={{ marginLeft: i % 2 ? 28 : 0 }}>
                  <span className="ln" />
                  <div><h3>{h}</h3><p>{p}</p></div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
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
          <motion.img key={tab} src={C.omsTabs[tab].image} alt={C.omsTabs[tab].label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />
        </AnimatePresence>
      </div>
      <div className="tabs">
        {C.omsTabs.map((t, i) => (<button key={t.label} className={i === tab ? 'on' : ''} onClick={() => setTab(i)}>{t.label}</button>))}
      </div>
    </div>
  )
}

export function Work() {
  const t = C.tendos
  return (
    <section className="sec work" id="work">
      <div className="work-dots" />
      <div className="work-glow g1" /><div className="work-glow g2" />
      <div className="box rel">
        <Reveal className="head wide">
          <div className="lab-row"><span className="lab">03 — Selected Work</span><span className="lab-line" /></div>
          <h2>Projects</h2>
        </Reveal>

        <div className="stage">
          <div className="deco d1" /><div className="deco d2" /><div className="deco d3" />

          <Reveal className="pj p1">
            <div className="pj-frame shadow2"><div className="pos-wrap"><PosMock /></div></div>
            <div className="badge b-l">01</div>
            <div className="pills side">{t.tags.slice(0, 2).map((x) => <span key={x}>{x}</span>)}</div>
            <div className="cap">
              <h3>{t.title}</h3>
              <p>{t.kind}. {t.description}</p>
              <a href={t.link} target="_blank" rel="noopener" className="btn-text dark">Open live system<ArrowUR /></a>
            </div>
          </Reveal>

          <Reveal className="pj p2" delay={0.1}>
            <div className="pj-frame shadow1"><OmsShowcase /></div>
            <div className="badge b-r">02</div>
            <span className="tick" />
            <div className="cap">
              <h3>{C.oms.title}</h3>
              <p>{C.oms.kind}. {C.oms.description}</p>
              <div className="tagline">{C.oms.tags.join(' · ')}</div>
            </div>
          </Reveal>

          <Reveal className="pj p3" delay={0.15}>
            <div className="pj-frame shadow2 habib-vis">
              <div className="hv-bar"><i /><i /><i /><span>{C.habib.linkLabel}</span></div>
              <div className="hv-body">
                <small>Learning management system</small>
                <b>Habib Academy</b>
                <span>Next.js · Node.js · Express · MongoDB</span>
              </div>
            </div>
            <div className="badge b-l">03</div>
            <div className="pills side">{C.habib.tags.slice(0, 2).map((x) => <span key={x}>{x}</span>)}</div>
            <div className="cap">
              <h3>{C.habib.title}</h3>
              <p>{C.habib.kind}. {C.habib.description}</p>
              <a href={C.habib.link} target="_blank" rel="noopener" className="btn-text dark">{C.habib.linkLabel}<ArrowUR /></a>
            </div>
          </Reveal>

          <div className="floatpill fp1"><span>Full-Stack Development</span></div>
          <div className="floatpill fp2 sage"><span>React</span><i /><span>Next.js</span></div>
        </div>

        <Reveal className="more">
          <p className="lab">More projects</p>
          <div className="more-list">
            {C.projects.map((p, i) => {
              const Tag = p.link ? 'a' : 'div'
              return (
                <Tag key={p.title} className="mrow" {...(p.link ? { href: p.link, target: '_blank', rel: 'noopener' } : {})}>
                  <em>{String(i + 4).padStart(2, '0')}</em>
                  <div className="mt"><h4>{p.title}</h4><small>{p.kind}</small></div>
                  <p>{p.description}</p>
                  <span className="mtags">{p.tags.join(' · ')}</span>
                  {p.link ? <ArrowUR /> : <span />}
                </Tag>
              )
            })}
          </div>
        </Reveal>

        <Reveal className="cta-row">
          <div>
            <p className="lab">Interested in collaboration?</p>
            <h3>Let's build something great together</h3>
          </div>
          <a className="btn-solid" href="#contact">Get In Touch<ArrowUR /></a>
        </Reveal>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section className="sec bt" id="skills">
      <div className="box">
        <Reveal className="head mb">
          <p className="lab">04 — Expertise</p>
          <h2>Technologies &amp; Skills</h2>
        </Reveal>
        <div className="skills-grid">
          {C.skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.05} className="sk">
              <div className="sk-h"><span className="ln" /><h3>{g.title}</h3></div>
              <ul>{g.items.map((it) => (<li key={it}>{it}</li>))}</ul>
            </Reveal>
          ))}
        </div>
        <div className="stats-row">
          {C.stats.map((s) => (
            <div key={s.label}>
              <p className="num"><Counter to={s.value} suffix={s.suffix} /></p>
              <p className="cl">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section className="sec bt" id="experience">
      <div className="box">
        <Reveal className="head mb">
          <p className="lab">05 — Experience &amp; Education</p>
          <h2>My journey</h2>
        </Reveal>
        <div className="xp-grid">
          {C.experience.map((j, i) => (
            <Reveal key={j.title} delay={i * 0.05} className="xpi">
              <div className="sk-h"><span className="ln" /><h3>{j.period}</h3></div>
              <h4>{j.title}</h4>
              <p className="org">{j.org}{j.note ? ' · ' + j.note : ''}</p>
              {j.points.length > 0 && <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>}
            </Reveal>
          ))}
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
  const info = [
    ['Based in', 'İzmir, Türkiye'],
    ['Open to', 'Freelance, collaborations & full-time roles'],
    ['Available for', 'Freelance & Full-time'],
    ['Languages', 'Arabic, Turkish & English'],
  ]
  return (
    <section className="sec bt" id="contact">
      <div className="box">
        <Reveal className="narrow5">
          <p className="lab mb4">06 — Contact</p>
          <h2 className="big">Let's build<br />something great.</h2>
          <p className="para">Have a project in mind or want to collaborate? I'd love to hear from you and bring your ideas to life.</p>
          <a className="btn-pill" href="#contact-form">GET IN TOUCH<Arrow /></a>
        </Reveal>
        <Reveal className="info-row">
          {info.map(([k, v]) => (<div key={k}><span>{k}</span><p>{v}</p></div>))}
        </Reveal>
        <Reveal className="form-block">
          <form id="contact-form" className="form" onSubmit={submit}>
            <label>Name<input name="name" required placeholder="Your name" /></label>
            <label>Email<input name="email" type="email" required placeholder="you@email.com" /></label>
            <label className="full">Message<textarea name="message" required rows={4} placeholder="How can I help?" /></label>
            <div className="full">
              <button className="btn-solid" disabled={status === 'sending'}>{status === 'sending' ? 'SENDING…' : 'SEND MESSAGE'}<Arrow /></button>
              {status === 'ok' && <p className="ok">Thank you! Your message was sent.</p>}
              {status === 'err' && <p className="err">Could not send. Email me directly at {C.links.email}</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="foot-in">
        <div className="f1">
          <div>
            <p className="fname">HALA ATTAR</p>
            <p className="ftag">Full-stack developer building modern, responsive web apps for real clients.</p>
          </div>
          <p className="copy d">© {new Date().getFullYear()} Hala Attar. All rights reserved.</p>
        </div>
        <div className="f2">
          <p className="fh">NAVIGATION</p>
          <ul>{nav.map(([id, l]) => (<li key={id}><a href={'#' + id}>{l}</a></li>))}</ul>
        </div>
        <div className="f3">
          <div>
            <p className="fh">CONTACT</p>
            <ul>
              <li><a href={'mailto:' + C.links.email}>{C.links.email}</a></li>
              <li><a href={C.links.whatsapp} target="_blank" rel="noopener">{C.links.phone}</a></li>
            </ul>
          </div>
          <div>
            <p className="fh">SOCIAL</p>
            <div className="soc">
              <a href={C.links.linkedin} target="_blank" rel="noopener">LinkedIn<ArrowUR /></a>
              <a href={C.links.github} target="_blank" rel="noopener">GitHub<ArrowUR /></a>
            </div>
          </div>
        </div>
        <p className="copy m">© {new Date().getFullYear()} Hala Attar. All rights reserved.</p>
      </div>
    </footer>
  )
}
