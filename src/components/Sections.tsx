import { motion, useScroll, useTransform, AnimatePresence, type MotionValue } from 'framer-motion'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import heroPortrait from '../assets/images/hero-portrait.jpg'
import { PosMock } from './PosMock'
import { Counter } from './ui'
import { Select } from './Extras'
import { sendContactEmail } from '../lib/emailjs'
import * as C from '../data/content'

/* ---------- data ---------- */
export interface Work {
  title: string
  kind: string
  desc: string
  tags: string[]
  link?: string
  linkLabel?: string
  visual: 'pos' | 'oms' | 'habib' | 'img' | 'type'
  image?: string
  gallery?: string[]
  points?: string[]
  meta: [string, string][]
  repo?: string
}

const workOrder = ['OMS GLOBAL', "TENDO'S POS", 'HABIB ACADEMY', 'SUGAR BLOOM', 'HALAFLORA', 'COZY CROCHET', 'STREAMVIBE']
const worksRaw: Work[] = [
  { title: "TENDO'S POS", kind: 'Restaurant POS · Live', desc: C.tendos.description, tags: C.tendos.tags, link: C.tendos.link, linkLabel: 'Open live system', visual: 'pos', points: C.tendos.highlights, meta: [['Type', 'Delivered to a restaurant client'], ['Year', '2026']] },
  { title: 'OMS GLOBAL', kind: 'Order management system', desc: C.oms.description, tags: C.oms.tags, visual: 'oms', points: C.oms.points, meta: [['Type', 'Delivered to a client'], ['Year', '2026']] },
  { title: 'HABIB ACADEMY', kind: 'Learning management system', desc: C.habib.description, tags: C.habib.tags, link: C.habib.link, linkLabel: C.habib.linkLabel, visual: 'img', image: C.habibImage, gallery: C.habibGallery, meta: [['Type', 'Internship · Live platform'], ['Year', '2026']] },
  ...C.projects.map<Work>((p) => ({
    title: p.title.toUpperCase(),
    kind: p.kind,
    desc: p.description,
    tags: p.tags,
    link: p.link,
    linkLabel: p.link ? 'Live demo' : undefined,
    visual: p.image ? 'img' : 'type',
    image: p.image,
    gallery: p.gallery,
    meta: [['Type', p.kind]],
  })),
]
export const works: Work[] = [...worksRaw].sort((a, b) => { const x = workOrder.indexOf(a.title), y = workOrder.indexOf(b.title); return (x < 0 ? 99 : x) - (y < 0 ? 99 : y) })

const nav = [['about', 'ABOUT'], ['work', 'WORK'], ['skills', 'SKILLS'], ['credentials', 'CREDENTIALS'], ['journey', 'JOURNEY'], ['contact', 'CONTACT']]


export function Logo({ cls = '' }: { cls?: string }) {
  return <span className={'lg lg-a ' + cls}><span>H</span><span>a</span></span>
}

/* ---------- loader ---------- */
export function Loader({ done }: { done: () => void }) {
  const [n, setN] = useState(0)
  const [out, setOut] = useState(false)
  useEffect(() => {
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - start) / 1500, 1)
      setN(Math.round(p * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(() => { setOut(true); setTimeout(done, 700) }, 250)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [done])
  return (
    <div className={'loader' + (out ? ' out' : '')} aria-hidden>
      <div className="ld-mid">
        <h1 className="ld-ha"><Logo cls="xl" /></h1>
        <i style={{ transform: `scaleX(${n / 100})` }} />
        <p>FRONT-END&nbsp;&nbsp;/&nbsp;&nbsp;FULL-STACK DEVELOPER</p>
      </div>
      <span className="ld-n">{n}</span>
    </div>
  )
}

/* ---------- nav ---------- */
export function Navbar({ dark, toggle, lang, setLang }: { dark: boolean; toggle: () => void; lang: string; setLang: (l: 'en' | 'ar' | 'tr') => void }) {
  const [open, setOpen] = useState(false)
  const [lgOpen, setLgOpen] = useState(false)
  const [active, setActive] = useState('about')
  const [time, setTime] = useState('')
  const { scrollYProgress } = useScroll()
  useEffect(() => {
    const f = () => {
      let cur = ''
      for (const [id] of nav) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = id
      }
      setActive(cur)
    }
    f()
    window.addEventListener('scroll', f, { passive: true })
    const tk = () => setTime(new Date().toLocaleTimeString('en-GB'))
    tk()
    const id = setInterval(tk, 1000)
    return () => { window.removeEventListener('scroll', f); clearInterval(id) }
  }, [])
  return (
    <header className="nv">
      <motion.i className="nv-prog" style={{ scaleX: scrollYProgress }} />
      <div className="nv-in">
        <a href="#about" className="nv-logo" aria-label="Hala Attar"><Logo /></a>
        <nav className="nv-links">
          {nav.map(([id, l]) => (<a key={id} href={'#' + id} className={active === id ? 'on' : ''}>{l}</a>))}
        </nav>
        <div className="nv-r">
          <div className="lg" role="group" aria-label="Language">{(['en', 'ar', 'tr'] as const).map((l) => <button key={l} className={lang === l ? 'on' : ''} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}</div>
          <div className={'lgm' + (lgOpen ? ' open' : '')}>
            <button className="lgm-b" onClick={() => setLgOpen(!lgOpen)} aria-label="Language" aria-expanded={lgOpen}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>
            </button>
            <div className="lgm-d" role="menu">{(['en', 'ar', 'tr'] as const).map((l) => <button key={l} role="menuitem" className={lang === l ? 'on' : ''} onClick={() => { setLang(l); setLgOpen(false) }}>{l.toUpperCase()}</button>)}</div>
          </div>
          <button className={'tgl' + (dark ? ' on' : '')} onClick={toggle} aria-label="Toggle dark mode"><i /></button>
          <span className="clk"><b />{time} <em>LOCAL</em></span>
          <button className={'burger' + (open ? ' open' : '')} onClick={() => setOpen(!open)} aria-label="Menu"><i /><i /></button>
        </div>
      </div>
      <div className={'mm' + (open ? ' open' : '')}>
        {nav.map(([id, l]) => (<a key={id} href={'#' + id} onClick={() => setOpen(false)}>{l}</a>))}
        <a href={C.links.cv} target="_blank" rel="noopener">DOWNLOAD CV ↓</a>
        <div className="lg lg-mm">{(['en', 'ar', 'tr'] as const).map((l) => <button key={l} className={lang === l ? 'on' : ''} onClick={() => { setLang(l); setOpen(false) }}>{l.toUpperCase()}</button>)}</div>
      </div>
    </header>
  )
}

/* ---------- about ---------- */
function Float({ children, cls, d = 0 }: { children: ReactNode; cls: string; d?: number }) {
  return (
    <motion.div className={'fc ' + cls} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-5% 0px' }} transition={{ duration: 0.8, delay: d }}>
      <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 6 + d * 4, repeat: Infinity, ease: 'easeInOut' }}>{children}</motion.div>
    </motion.div>
  )
}

function Bloom({ cls = '' }: { cls?: string }) {
  const pts: string[] = []
  for (let i = 0; i < 240; i++) { const t = (2 * Math.PI * i) / 240, r = 36 + 13 * Math.abs(Math.cos(4 * t)) ** 0.8; pts.push(`${(50 + r * Math.cos(t)).toFixed(2)},${(50 + r * Math.sin(t)).toFixed(2)}`) }
  return <svg className={`bloom ${cls}`} viewBox="0 0 100 100" aria-hidden="true"><path d={'M' + pts.join(' L') + 'Z'} /><circle cx="50" cy="50" r="7" /></svg>
}

function HeroVariant({ v }: { v: string }) {
  const arsenal = ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Arabic RTL', 'Express']
  const stats = (
    <div className="hv-stats">
      <div><b><Counter to={C.stats[0].value} suffix={C.stats[0].suffix} /></b><span>Projects delivered</span></div>
      <div><b><Counter to={C.stats[1].value} suffix="+" /></b><span>Projects built</span></div>
      <div><b><Counter to={C.stats[3].value} suffix="+" /></b><span>Technologies used</span></div>
    </div>
  )
  const btns = (
    <div className="btns">
      <a className="btn" href={C.links.cv} target="_blank" rel="noopener">Download CV ↓</a>
      <a className="btn ghost" href="#contact">Get in touch</a>
    </div>
  )
  const appr = [['Plan first', 'User stories and epics'], ['Design screens', 'Then build screen by screen'], ['Ship and improve', 'Real clients, real feedback']]
  const apprList = (
    <ol className="hv-appr">{appr.map(([t, d], i) => <li key={t}><em>0{i + 1}</em><span><b>{t}</b><small>{d}</small></span></li>)}</ol>
  )
  const chips = <div className="chips">{arsenal.map((a) => <span key={a}>{a}</span>)}</div>
  const head = <h2>I build <em>real web apps</em> and clean user experiences.</h2>
  const photo = (
    <div className="hv-arch"><img src={heroPortrait} alt="Woman in a hijab seen from behind" /></div>
  )
  const cap = <p className="hv-cap"><b>Hala <em>Attar</em></b><small>Full-stack developer · İzmir</small></p>
  if (v === 'a') return (
    <div className="wrap hvA">
      <div className="hvA-l">
        <p className="mono acc">// ABOUT ME</p>
        {head}
        <p className="lead">{C.summary}</p>
        <p className="sub">{C.method}</p>
        {btns}
        {stats}
      </div>
      <div className="hvA-r">
        <Bloom cls="b1" /><Bloom cls="b2" />
        {photo}{cap}
        <div className="hvA-card"><p className="mono acc">MY APPROACH</p>{apprList}</div>
      </div>
      <div className="hvA-strip"><p className="mono acc">TECH ARSENAL</p>{chips}</div>
    </div>
  )
  if (v === 'b') return (
    <div className="wrap hvB">
      <div className="hvB-main"><p className="mono acc">// ABOUT ME</p>{head}<p className="lead">{C.summary}</p><p className="sub">{C.method}</p>{btns}<Bloom cls="b1" /></div>
      <div className="hvB-photo">{photo}{cap}</div>
      <div className="hvB-stats">{stats}</div>
      <div className="hvB-appr"><p className="mono acc">MY APPROACH</p>{apprList}</div>
      <div className="hvB-ars"><p className="mono acc">TECH ARSENAL</p>{chips}</div>
    </div>
  )
  return (
    <div className="wrap hvC">
      <p className="mono acc hvC-eye">// ABOUT ME</p>
      <div className="hvC-head">{head}</div>
      <div className="hvC-mid">
        <div className="hvC-side">{stats}</div>
        <div className="hvC-photo"><Bloom cls="b1" /><Bloom cls="b2" />{photo}{cap}</div>
        <div className="hvC-side hvC-r"><p className="lead">{C.summary}</p><p className="sub">{C.method}</p>{btns}</div>
      </div>
      <div className="hvC-low"><div className="hvC-card"><p className="mono acc">MY APPROACH</p>{apprList}</div><div className="hvC-card"><p className="mono acc">TECH ARSENAL</p>{chips}</div></div>
    </div>
  )
}

export function About() {
  const hv = 'a'
  if (hv) return <section className={`sec about hv hv-${hv}`} id="about"><div className="dots" /><HeroVariant v={hv} /><div className="wrap langline mono">LANGUAGES &nbsp;/&nbsp; {C.languages.map((l) => `${l.name.toUpperCase()} (${l.level.toUpperCase()})`).join('  ·  ')}</div></section>
  const arsenal = ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Arabic RTL', 'Express']
  return (
    <section className="sec about" id="about">
      <div className="dots" />
      <div className="wrap about-stage">
        <Float cls="c-stats" d={0.05}>
          <div className="card stats">
            <div><b><Counter to={C.stats[0].value} suffix={C.stats[0].suffix} /></b><span>Projects delivered</span></div>
            <div><b><Counter to={C.stats[1].value} suffix="+" /></b><span>Projects built</span></div>
            <div><b><Counter to={C.stats[3].value} suffix="+" /></b><span>Technologies used</span></div>
          </div>
        </Float>
        <Float cls="c-main" d={0.15}>
          <div className="card main">
            <p className="mono acc">// ABOUT ME</p>
            <h2>I build <em>real web apps</em> and clean user experiences.</h2>
            <p>{C.summary}</p>
            <p className="sub">{C.method}</p>
            <div className="btns">
              <a className="btn" href={C.links.cv} target="_blank" rel="noopener">Download CV ↓</a>
              <a className="btn ghost" href="#contact">Get in touch</a>
            </div>
          </div>
        </Float>
        <Float cls="c-photo" d={0.25}>
          <div className="card photo">
            <img src={heroPortrait} alt="Woman in a hijab seen from behind" />
            <p><b>HALA ATTAR</b><i /></p>
            <small>Full-stack developer · İzmir</small>
          </div>
        </Float>
        <Float cls="c-appr" d={0.35}>
          <div className="card appr">
            <p className="mono acc">MY APPROACH</p>
            {[['Plan first', 'User stories and epics'], ['Design screens', 'Then build screen by screen'], ['Ship and improve', 'Real clients, real feedback']].map(([t], i) => (
              <div key={t}><em>0{i + 1}.</em><span>{t}</span></div>
            ))}
          </div>
        </Float>
        <Float cls="c-ars" d={0.45}>
          <div className="card ars">
            <p className="mono acc">TECH ARSENAL</p>
            <div className="chips">{arsenal.map((a) => <span key={a}>{a}</span>)}</div>
          </div>
        </Float>
      </div>
      <div className="wrap langline mono">LANGUAGES &nbsp;/&nbsp; {C.languages.map((l) => `${l.name.toUpperCase()} (${l.level.toUpperCase()})`).join('  ·  ')}</div>
    </section>
  )
}

/* ---------- work ---------- */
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

function Visual({ w, big }: { w: Work; big?: boolean }) {
  if (w.visual === 'pos') return <div className="v-pos"><PosMock /></div>
  if (w.visual === 'oms') return big ? <><div className="gal">{C.omsGallery.map((g, k) => <img key={k} className="v-img" src={g} alt={`${w.title} screen ${k + 1}`} loading="lazy" />)}</div><div style={{ marginTop: 16 }}><OmsShowcase /></div></> : <img className="v-img" src={C.omsTabs[1].image} alt={w.title} loading="lazy" />
  if (big && w.gallery) return <div className="gal">{w.gallery.map((g, k) => <img key={k} className="v-img" src={g} alt={`${w.title} screen ${k + 1}`} loading="lazy" />)}</div>
  if (w.visual === 'img' && w.image) return <img className="v-img" src={w.image} alt={w.title} loading="lazy" />
  if (w.visual === 'habib') return <div className="v-type habib"><small>LEARNING MANAGEMENT SYSTEM</small><b>Habib Academy</b><span>habib-academy.tech</span></div>
  return <div className="v-type"><small>{w.kind.toUpperCase()}</small><b>{w.title.split(/[ :]/)[0]}</b></div>
}

export function Work({ open }: { open: (i: number) => void }) {
  const row = useRef<HTMLDivElement>(null)
  const [prog, setProg] = useState(0)
  const onScroll = () => {
    const el = row.current
    if (!el) return
    setProg(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth))
  }
  const go = (dir: number) => row.current?.scrollBy({ left: dir * Math.min(900, window.innerWidth * 0.8), behavior: 'smooth' })
  const drag = useRef({ down: false, x: 0, l: 0, moved: false })
  const hold = useRef(false)
  const seen = useRef(false)
  useEffect(() => {
    const el = row.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { seen.current = e.intersectionRatio >= 0.6 }, { threshold: [0, 0.6, 1] })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0, dir = 1, pos = 0, last = performance.now(), pause = 0
    const tick = (now: number) => {
      const el = row.current, dt = Math.min(50, now - last); last = now
      if (el && seen.current && !hold.current && !document.body.classList.contains('cs-open') && now > pause) {
        const max = el.scrollWidth - el.clientWidth
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft
        pos += dir * 0.011 * dt
        if (pos >= max) { pos = max; dir = -1; pause = now + 1500 }
        if (pos <= 0) { pos = 0; dir = 1; pause = now + 1500 }
        el.scrollLeft = pos
      } else if (el) pos = el.scrollLeft
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  return (
    <section className="sec work" id="work">
      <div className="wrap">
        <div className="work-head">
          <h2 className="big">SELECTED WORK<sup>({String(works.length).padStart(2, '0')})</sup></h2>
          <div className="hint mono">
            <span>SCROLL TO EXPLORE →</span> <b>CLICK A PROJECT TO OPEN THE CASE STUDY</b>
          </div>
        </div>
      </div>
      <div
        className="rail" ref={row} onScroll={onScroll} onMouseEnter={() => { hold.current = true }} onMouseLeave={() => { hold.current = false }} onTouchStart={() => { hold.current = true }} onTouchEnd={() => { setTimeout(() => { hold.current = false }, 2500) }} onWheel={() => { hold.current = true; setTimeout(() => { hold.current = false }, 2500) }}
        onPointerDown={(e) => { if (e.pointerType !== 'mouse') return; drag.current = { down: true, x: e.clientX, l: row.current!.scrollLeft, moved: false } }}
        onPointerMove={(e) => { const d = drag.current; if (!d.down) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 6) d.moved = true; row.current!.scrollLeft = d.l - dx }}
        onPointerUp={() => { drag.current.down = false }}
        onPointerLeave={() => { drag.current.down = false }}
      >
        {works.map((w, i) => (
          <article key={w.title} className="wc" onClick={() => { if (!drag.current.moved) open(i) }} tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') open(i) }}>
            <div className="wc-top mono"><span>{String(i + 1).padStart(2, '0')} / {String(works.length).padStart(2, '0')}</span><span>{w.kind.toUpperCase()}</span></div>
            <div className="wc-vis"><Visual w={w} /></div>
            <h3>{w.title}</h3>
            <p className="wc-tags mono">{w.tags.join('  ·  ')}</p>
            <p className="wc-d">{w.desc}</p>
          </article>
        ))}
      </div>
      <div className="wrap rail-ctl">
        <div className="bar"><i style={{ width: 12 + prog * 88 + '%' }} /></div>
        <div className="arrows"><button onClick={() => go(-1)} aria-label="Previous">←</button><button onClick={() => go(1)} aria-label="Next">→</button></div>
      </div>
    </section>
  )
}

export function CaseStudy({ i, close, go }: { i: number | null; close: () => void; go: (d: number) => void }) {
  const w = i === null ? null : works[i]
  useEffect(() => {
    if (i === null) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [i, close])
  return (
    <AnimatePresence>
      {w && i !== null && (
        <motion.div key="cs" className="cs" data-lenis-prevent initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }} transition={{ duration: 0.4 }}>
          <div className="cs-bar mono">
            <button onClick={close}>← BACK</button>
            <span>PROJECT {String(i + 1).padStart(2, '0')} / {String(works.length).padStart(2, '0')} &nbsp;→&nbsp; {w.title}</span>
            <button onClick={() => go(1)}>NEXT →</button>
          </div>
          <div className="cs-in">
            <p className="mono acc">{String(i + 1).padStart(2, '0')} / {w.kind.toUpperCase()}</p>
            <h2>{w.title}</h2>
            <div className="cs-meta">
              {[...w.meta, ['Stack', w.tags.join('\n')]].map(([k, v]) => (<div key={k}><small className="mono">{k.toUpperCase()}</small><p className={k === 'Stack' && w.tags.length > 5 ? 'stk2' : undefined}>{v}</p></div>))}
            </div>
            <div className="cs-btns">
              {w.link && <a className="btn" href={w.link} target="_blank" rel="noopener">{(w.linkLabel ?? 'Live demo').toUpperCase()} ↗</a>}
            </div>
            <div className="cs-vis"><Visual w={w} big /></div>
            <p className="cs-d">{w.desc}</p>
            {w.points && <ul className="cs-pts">{w.points.map((p) => <li key={p}>{p}</li>)}</ul>}
            {w.visual === 'pos' && <p className="mono cs-note">RECREATED INTERFACE WITH SAMPLE DATA. CLIENT DATA IS NEVER SHOWN.</p>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ---------- skills ---------- */
const Star = () => (<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M50 6C54 34 66 46 94 50C66 54 54 66 50 94C46 66 34 54 6 50C34 46 46 34 50 6Z" /></svg>)
const Cube = () => (<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M50 10 86 30V70L50 90 14 70V30Z" /><path d="M50 50 86 30M50 50 14 30M50 50V90" /><circle cx="50" cy="10" r="3" fill="currentColor" /><circle cx="86" cy="30" r="3" fill="currentColor" /><circle cx="86" cy="70" r="3" fill="currentColor" /><circle cx="50" cy="90" r="3" fill="currentColor" /><circle cx="14" cy="70" r="3" fill="currentColor" /><circle cx="14" cy="30" r="3" fill="currentColor" /></svg>)
const Diamonds = () => (<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M50 6 94 50 50 94 6 50Z" /><path d="M50 24 76 50 50 76 24 50Z" /><path d="M50 40 60 50 50 60 40 50Z" fill="currentColor" /></svg>)

function useMobile(bp = 900) {
  const [m, setM] = useState(typeof window !== 'undefined' && window.innerWidth <= bp)
  useEffect(() => {
    const f = () => setM(window.innerWidth <= bp)
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [bp])
  return m
}

const skillCards = [
  { t: 'FRONTEND', bg: 'lilac', ic: <Star />, sections: [{ h: '', items: C.skillGroups[0].items }] },
  { t: 'BACKEND', bg: 'blush', ic: <Cube />, sections: [{ h: '', items: C.skillGroups[1].items }] },
  { t: 'DATA, CLOUD & TOOLS', bg: 'butter', ic: <Diamonds />, sections: [2, 3, 4].map((k) => ({ h: C.skillGroups[k].title, items: C.skillGroups[k].items })) },
]

const mobileHeights = () => {
  const a = window.innerHeight < 740 ? 128 : 160
  const c = Math.max(250, Math.min(300, window.innerHeight - 118 - 84 - 2 * a - 24))
  return [a, a, c]
}

function PlayCard({ c, i, p, m }: { c: (typeof skillCards)[number]; i: number; p: MotionValue<number>; m: boolean }) {
  const d = m ? i : i - 1
  const gx = m ? 0 : Math.min(390, (window.innerWidth - 400) / 2)
  const mh = m ? mobileHeights() : [0, 0, 0]
  const gy = m ? 12 : 0
  const x = useTransform(p, [0, 0.22, 0.6, 1], [0, d * gx * 0.8, d * gx, d * gx])
  const off = m ? mh.slice(0, i).reduce((t, v) => t + v + gy, 0) : d * gy
  const y = useTransform(p, [0, 0.22, 0.6, 1], [0, off * 0.85 + (m ? 0 : d === 0 ? -8 : 10), off, off + (m ? 0 : [12, -8, 16][i])])
  const rz = useTransform(p, [0, 0.22, 0.6, 1], [[-2, 1, 3][i], m ? 0 : d * 7, m ? 0 : [-2, 0, 3][i], m ? 0 : [-3, 0, 4][i]])
  const ry = useTransform(p, [0, 0.22, 0.6, 1], [0, m ? 0 : -d * 24, 180, 180])
  const rx = useTransform(p, [0, 0.22, 0.6], [0, m ? -d * 14 : 0, 0])
  const sc = useTransform(p, [0, 0.22, 1], [0.96, 1, 1])
  return (
    <motion.div className={'pc ' + c.bg} style={{ x, y, rotateZ: rz, rotateY: ry, rotateX: rx, scale: sc, zIndex: 3 - i, ...(m ? { height: mh[i], bottom: 'auto' } : {}) }}>
      <div className="pc-front">
        <span className="pc-corner tl">{c.ic}</span>
        <span className="pc-corner br">{c.ic}</span>
        <span className="pc-dots l"><i /><i /><i /></span>
        <span className="pc-dots r"><i /><i /><i /></span>
        <div className="pc-ic">{c.ic}</div>
      </div>
      <div className="pc-back">
        <h3>{c.t}</h3>
        {c.sections.map((sec) => (
          <div key={sec.h || c.t} className="pc-sec">
            {sec.h && <small className="mono">{sec.h.toUpperCase()}</small>}
            <ul>{sec.items.map((it) => <li key={it}>{it}</li>)}</ul>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export function Skills() {
  const ref = useRef<HTMLElement>(null)
  const m = useMobile()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <section className="skills" id="skills" ref={ref}>
      <div className="sk-stick">
        <p className="mono acc lab sk-lab">— EXPERTISE</p>
        <div className="pcards" style={m ? { height: mobileHeights()[0] } : undefined}>
          {skillCards.map((c, i) => <PlayCard key={c.t} c={c} i={i} p={scrollYProgress} m={m} />)}
        </div>
      </div>
    </section>
  )
}

/* ---------- credentials ---------- */
export function Credentials() {
  const [openI, setOpenI] = useState<number | null>(null)
  const [hovI, setHovI] = useState<number | null>(null)
  const cs = [
    { t: 'Front-End Development Track', o: 'Mag Camp · Online', y: '2025 – 2026', tag: 'REACT · NEXT.JS · TS', rot: -6, det: ['Online front-end track, 2025 – 2026', 'Focus: React, Next.js and TypeScript', 'Provider: Mag Camp'] },
    { t: 'Full-Stack Developer Internship', o: 'Habib Academy · İzmir / Remote', y: '2026', tag: 'NODE · MONGODB', rot: 4, det: ['Built Habib Academy, the learning platform now live online', 'Stack: Node.js and MongoDB', 'İzmir / Remote, 2026'] },
    { t: 'High School Diploma', o: 'Açık Öğretim Lisesi', y: '2025', tag: 'EDUCATION', rot: -3, det: ['Açık Öğretim Lisesi (Open Education High School)', 'Completed in 2025'] },
  ]
  return (
    <section className="sec cred" id="credentials">
      <div className="wrap">
        <p className="mono acc lab">— CREDENTIALS</p>
        <h2 className="big">PROOF OF<br /><em>GROWTH.</em></h2>
        <p className="mono cred-hint">HOVER OR TAP A CARD TO OPEN IT</p>
      </div>
      <div className="wrap hang">
        <div className="wire" />
        {cs.map((c, i) => (
          <motion.div key={c.t} className="pol-w" initial={{ opacity: 0, y: -50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.15 }}>
            <div className={'pol' + (openI === i || hovI === i ? ' open' : '')} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHovI(i) }} onPointerLeave={() => setHovI(null)} style={{ ['--r' as string]: c.rot + 'deg' }} onClick={() => setOpenI(openI === i ? null : i)} tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpenI(openI === i ? null : i) } }}>
              <i className="clip" />
              <div className="pol-face">
                <small className="mono">CERTIFIED PATH</small>
                <b>{c.t}</b>
                <span>{c.o}</span>
              </div>
              <div className="pol-f mono"><span>{c.tag}</span><span className="acc">{c.y}</span></div>
              <div className="pol-fold"><div className="pol-det">
                <small className="mono">DETAILS</small>
                <ul>{c.det.map((d) => <li key={d}>{d}</li>)}</ul>
              </div></div>
              <span className="pol-open mono" aria-hidden>+</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/* ---------- journey ---------- */
function JNode({ s, i, p, pos, side, m }: { s: { n: string; t: string; s: string; y: string; d: string[] }; i: number; p: MotionValue<number>; pos: [number, number]; side: number; m: boolean }) {
  const k = [(i - 1) / 3, i / 3, (i + 1) / 3]
  const op = useTransform(p, k, [0.22, 1, 0.22], { clamp: true })
  const sc = useTransform(p, k, [0.86, 1, 0.86], { clamp: true })
  const keys = i === 0 ? [0, 1 / 3] : i === 3 ? [2 / 3, 1] : k
  const o = useTransform(p, keys, i === 0 ? [1, 0.22] : i === 3 ? [0.22, 1] : [0.22, 1, 0.22])
  const sk = useTransform(p, keys, i === 0 ? [1, 0.86] : i === 3 ? [0.86, 1] : [0.86, 1, 0.86])
  void op; void sc
  return (
    <motion.div className="jnode" style={{ x: pos[0], y: pos[1], opacity: o, scale: sk, width: side, height: side, marginLeft: -side / 2, marginTop: -side / 2 }}>
      <svg className="jd" viewBox="0 0 100 100" aria-hidden="true"><path className="jd-p" d="M99.00,50.00 L98.93,51.28 L98.71,52.55 L98.34,53.80 L97.83,55.03 L97.18,56.21 L96.39,57.35 L95.48,58.43 L94.43,59.44 L93.27,60.39 L91.99,61.25 L90.59,62.02 L89.07,62.69 L87.42,63.25 L85.60,63.67 L83.26,63.78 L84.84,65.51 L85.83,67.09 L86.60,68.65 L87.20,70.20 L87.64,71.73 L87.94,73.25 L88.10,74.74 L88.12,76.20 L88.00,77.61 L87.75,78.97 L87.38,80.27 L86.87,81.49 L86.24,82.63 L85.50,83.69 L84.65,84.65 L83.69,85.50 L82.63,86.24 L81.49,86.87 L80.27,87.38 L78.97,87.75 L77.61,88.00 L76.20,88.12 L74.74,88.10 L73.25,87.94 L71.73,87.64 L70.20,87.20 L68.65,86.60 L67.09,85.83 L65.51,84.84 L63.78,83.26 L63.67,85.60 L63.25,87.42 L62.69,89.07 L62.02,90.59 L61.25,91.99 L60.39,93.27 L59.44,94.43 L58.43,95.48 L57.35,96.39 L56.21,97.18 L55.03,97.83 L53.80,98.34 L52.55,98.71 L51.28,98.93 L50.00,99.00 L48.72,98.93 L47.45,98.71 L46.20,98.34 L44.97,97.83 L43.79,97.18 L42.65,96.39 L41.57,95.48 L40.56,94.43 L39.61,93.27 L38.75,91.99 L37.98,90.59 L37.31,89.07 L36.75,87.42 L36.33,85.60 L36.22,83.26 L34.49,84.84 L32.91,85.83 L31.35,86.60 L29.80,87.20 L28.27,87.64 L26.75,87.94 L25.26,88.10 L23.80,88.12 L22.39,88.00 L21.03,87.75 L19.73,87.38 L18.51,86.87 L17.37,86.24 L16.31,85.50 L15.35,84.65 L14.50,83.69 L13.76,82.63 L13.13,81.49 L12.62,80.27 L12.25,78.97 L12.00,77.61 L11.88,76.20 L11.90,74.74 L12.06,73.25 L12.36,71.73 L12.80,70.20 L13.40,68.65 L14.17,67.09 L15.16,65.51 L16.74,63.78 L14.40,63.67 L12.58,63.25 L10.93,62.69 L9.41,62.02 L8.01,61.25 L6.73,60.39 L5.57,59.44 L4.52,58.43 L3.61,57.35 L2.82,56.21 L2.17,55.03 L1.66,53.80 L1.29,52.55 L1.07,51.28 L1.00,50.00 L1.07,48.72 L1.29,47.45 L1.66,46.20 L2.17,44.97 L2.82,43.79 L3.61,42.65 L4.52,41.57 L5.57,40.56 L6.73,39.61 L8.01,38.75 L9.41,37.98 L10.93,37.31 L12.58,36.75 L14.40,36.33 L16.74,36.22 L15.16,34.49 L14.17,32.91 L13.40,31.35 L12.80,29.80 L12.36,28.27 L12.06,26.75 L11.90,25.26 L11.88,23.80 L12.00,22.39 L12.25,21.03 L12.62,19.73 L13.13,18.51 L13.76,17.37 L14.50,16.31 L15.35,15.35 L16.31,14.50 L17.37,13.76 L18.51,13.13 L19.73,12.62 L21.03,12.25 L22.39,12.00 L23.80,11.88 L25.26,11.90 L26.75,12.06 L28.27,12.36 L29.80,12.80 L31.35,13.40 L32.91,14.17 L34.49,15.16 L36.22,16.74 L36.33,14.40 L36.75,12.58 L37.31,10.93 L37.98,9.41 L38.75,8.01 L39.61,6.73 L40.56,5.57 L41.57,4.52 L42.65,3.61 L43.79,2.82 L44.97,2.17 L46.20,1.66 L47.45,1.29 L48.72,1.07 L50.00,1.00 L51.28,1.07 L52.55,1.29 L53.80,1.66 L55.03,2.17 L56.21,2.82 L57.35,3.61 L58.43,4.52 L59.44,5.57 L60.39,6.73 L61.25,8.01 L62.02,9.41 L62.69,10.93 L63.25,12.58 L63.67,14.40 L63.78,16.74 L65.51,15.16 L67.09,14.17 L68.65,13.40 L70.20,12.80 L71.73,12.36 L73.25,12.06 L74.74,11.90 L76.20,11.88 L77.61,12.00 L78.97,12.25 L80.27,12.62 L81.49,13.13 L82.63,13.76 L83.69,14.50 L84.65,15.35 L85.50,16.31 L86.24,17.37 L86.87,18.51 L87.38,19.73 L87.75,21.03 L88.00,22.39 L88.12,23.80 L88.10,25.26 L87.94,26.75 L87.64,28.27 L87.20,29.80 L86.60,31.35 L85.83,32.91 L84.84,34.49 L83.26,36.22 L85.60,36.33 L87.42,36.75 L89.07,37.31 L90.59,37.98 L91.99,38.75 L93.27,39.61 L94.43,40.56 L95.48,41.57 L96.39,42.65 L97.18,43.79 L97.83,44.97 L98.34,46.20 L98.71,47.45 L98.93,48.72Z" /></svg>
      <div className="jd-in" style={{ width: side * 0.74 }}>
        <em>{s.n}</em>
        <h4>{s.t}</h4>
        <small className="mono">{s.s} · {s.y}</small>
        <ul>{s.d.slice(0, m ? 1 : 2).map((q) => <li key={q}>{q}</li>)}</ul>
      </div>
    </motion.div>
  )
}

export function Journey() {
  const m = useMobile(700)
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const steps = [
    { n: '01', t: 'High school diploma', s: 'Açık Öğretim Lisesi', y: '2025', d: ['Completed high school diploma.'] },
    ...[...C.experience].slice(0, 3).reverse().map((j, i) => ({ n: '0' + (i + 2), t: j.title, s: j.org, y: j.period, d: j.points })),
  ]
  const side = m ? 250 : 420
  const h = side * 0.7071
  const R = h * 1.3125, D = h * 1.05
  const pos: [number, number][] = [[0, 0], [R, D], [0, 2 * D], [-R, D]]
  const cx = useTransform(scrollYProgress, [0, 1 / 3, 2 / 3, 1], pos.map((q) => -q[0]))
  const cy = useTransform(scrollYProgress, [0, 1 / 3, 2 / 3, 1], pos.map((q) => -q[1]))
  return (
    <section className="journey" id="journey">
      <div className="wrap jhead">
        <h2 className="mid">A journey shaped by what I've <em>learned, built,</em> and <em>become.</em></h2>
        <p className="jsub">A timeline of what I learned, what challenged me, and what I built along the way.</p>
      </div>
      <div className="jtrack" ref={ref}>
        <div className="jstick">
          <motion.div className="jcam" style={{ x: cx, y: cy }}>
            {steps.map((s, i) => <JNode key={s.n} s={s} i={i} p={scrollYProgress} pos={pos[i]} side={side} m={m} />)}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ---------- contact + footer ---------- */
function useLocalTime() {
  const f = () => new Date().toLocaleTimeString('en-GB', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit' })
  const [t, setT] = useState(f())
  useEffect(() => { const id = setInterval(() => setT(f()), 20000); return () => clearInterval(id) }, [])
  return t
}

const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M} .'’-]*$/u
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/
function validateContact(name: string, email: string, message: string) {
  const errs: Record<string, string> = {}
  const n = name.trim()
  if (n.length < 2 || !NAME_RE.test(n) || /\d/.test(n)) errs.name = 'Please enter your real name (letters only).'
  if (!EMAIL_RE.test(email.trim())) errs.email = 'Please enter a valid email address.'
  const m = message.trim()
  if (m.length < 15 || (m.match(/\p{L}/gu) ?? []).length < 8) errs.message = 'Please write a real message (at least 15 characters).'
  return errs
}

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle')
  const [errs, setErrs] = useState<Record<string, string>>({})
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = e.currentTarget
    const d = new FormData(f)
    if (String(d.get('website') ?? '')) return
    const v = validateContact(String(d.get('name') ?? ''), String(d.get('email') ?? ''), String(d.get('message') ?? ''))
    setErrs(v)
    if (Object.keys(v).length) { setStatus('idle'); f.querySelector<HTMLElement>(`[name="${Object.keys(v)[0]}"]`)?.focus(); return }
    setStatus('sending')
    const extra = `Topic: ${String(d.get('topic') ?? '')}\nCompany / role: ${String(d.get('company') ?? '') || '-'}\n\n`
    try {
      await sendContactEmail({ name: String(d.get('name') ?? '').trim(), email: String(d.get('email') ?? '').trim(), message: extra + String(d.get('message') ?? '').trim() })
      setStatus('ok')
      f.reset()
    } catch {
      setStatus('err')
    }
  }
  const time = useLocalTime()
  return (
    <section className="contact" id="contact">
      <div className="ct-glow" aria-hidden />
      <div className="wrap ct-grid">
        <div className="ct-l">
          <p className="mono acc lab">— CONTACT /06</p>
          <h2>Let's build something <em>worth shipping.</em></h2>
          <p className="ct-sub">Freelance projects, full-time roles or a collaboration. Send a message, or tap one of the links below and I will reply as soon as I can.</p>
          <div className="ct-avail"><b />Available for freelance projects and full-time roles</div>
          <div className="ct-list">
            <a className="ct-row wa" href={C.links.whatsapp} target="_blank" rel="noopener">
              <span className="ct-ic"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.100-.6.8-.8 1-.3.2-.6.1a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.200-.4.700-1.300.1-.1 0-.3 0-.4l-.8-1.900c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.200 5.200 5.200 0 0 0 1.100 2.800 11.900 11.900 0 0 0 4.600 4c1.700.7 2.400.8 3.200.7a2.700 2.700 0 0 0 1.800-1.300 2.200 2.200 0 0 0 .2-1.300c-.1-.1-.3-.2-.6-.3Z" /></svg></span>
              <span className="ct-tx"><small className="mono">WHATSAPP · TAP TO CHAT</small><b dir="ltr" className="ph">{C.links.phone}</b></span>
              <span className="ct-ar">→</span>
            </a>
            <a className="ct-row" href={'mailto:' + C.links.email}>
              <span className="ct-ic"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="5" width="18" height="14" rx="2.500" /><path d="m3.500 7 8.500 6 8.500-6" /></svg></span>
              <span className="ct-tx"><small className="mono">EMAIL</small><b>{C.links.email}</b></span>
              <span className="ct-ar">→</span>
            </a>
            <div className="ct-two">
              <a className="ct-chip" href={C.links.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
              <a className="ct-chip" href={C.links.github} target="_blank" rel="noopener">GitHub ↗</a>
              <span className="ct-chip st">İzmir · {time}</span>
            </div>
          </div>
        </div>
        <form className="form" onSubmit={submit} noValidate>
          <p className="ff-intro mono">SEND A MESSAGE</p>
          <label>Full name *<input name="name" required autoComplete="name" aria-invalid={!!errs.name} placeholder="Your name" />{errs.name && <span className="fe">{errs.name}</span>}</label>
          <label>Email address *<input name="email" type="email" required autoComplete="email" aria-invalid={!!errs.email} placeholder="you@company.com" />{errs.email && <span className="fe">{errs.email}</span>}</label>
          <label>Company / Role<input name="company" placeholder="Optional" /></label>
          <Select name="topic" label="Topic *" options={['Freelance project', 'Full-time role', 'Collaboration', 'Other']} />
          <label className="full">Message *<textarea name="message" required rows={5} aria-invalid={!!errs.message} placeholder="Tell me about your project or role..." />{errs.message && <span className="fe">{errs.message}</span>}</label>
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
          <div className="full ctr">
            <button className="send" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message  →'}</button>
            {status === 'ok' && <p className="ok">Thank you! Your message was sent.</p>}
            {status === 'err' && <p className="err">Could not send. Email me directly at {C.links.email}</p>}
          </div>
        </form>
      </div>
    </section>
  )
}

const embers = Array.from({ length: 26 }, (_, i) => ({ l: (i * 37 + 11) % 100, d: 6 + ((i * 7) % 9), s: 3 + ((i * 5) % 6), dl: -((i * 13) % 14) }))

export function Footer() {
  return (
    <footer className="ft">
      <div className="ft-fire" aria-hidden><i /><i /><i /></div>
      <div className="ft-embers" aria-hidden>{embers.map((e, i) => <span key={i} style={{ left: e.l + '%', width: e.s, height: e.s, animationDuration: e.d + 's', animationDelay: e.dl + 's' }} />)}</div>
      <div className="wrap ft-top">
        <div className="ft-name"><p className="mono">— THE END, FOR NOW</p><h2>Hala <em>Attar</em></h2></div>
        <a className="ft-cta" href={C.links.whatsapp} target="_blank" rel="noopener">Got an idea? <em>Let's talk</em> <span>↗</span></a>
      </div>
      <div className="wrap ft-in">
        <div><Logo cls="ft-lg" /><p className="mono">FRONT-END &amp; FULL-STACK DEVELOPER · İZMIR · © {new Date().getFullYear()}</p></div>
        <nav className="mono">
          <a href={C.links.github} target="_blank" rel="noopener">GITHUB</a>
          <a href={C.links.linkedin} target="_blank" rel="noopener">LINKEDIN</a>
          <a href={C.links.whatsapp} target="_blank" rel="noopener">WHATSAPP</a>
          <a href={'mailto:' + C.links.email}>EMAIL</a>
          <a className="ft-cv" href={C.links.cv} target="_blank" rel="noopener">RESUME / CV</a>
        </nav>
        <a className="mono top" href="#about">BACK TO TOP ↑</a>
      </div>
    </footer>
  )
}
