import { useCallback, useEffect, useState } from 'react'
import { Loader, Navbar, About, Work, CaseStudy, Credentials, Journey, Contact, Footer, works } from '../components/Sections'
import { useLenis } from '../hooks/useLenis'
import { useLang } from '../lib/useLang'
import type { Lang } from '../lib/i18n'
import * as C from '../data/content'
import { Cursor, WaFloat, Numbers } from '../components/Extras'
import './pink.css'

const glyphs: Record<string, string> = {
  React: 'Re', 'Next.js': 'N▲', TypeScript: 'TS', JavaScript: 'JS', HTML: '5', CSS: '3',
  'Tailwind CSS': '≋', Bootstrap: 'B', 'shadcn/ui': 'sh', 'Framer Motion': 'Fm', Zustand: 'Zu',
  'React Hook Form': 'Rf', Zod: 'Z', Recharts: 'Rc', 'Node.js': 'No', 'Express.js': 'Ex',
  'REST APIs': '{}', JWT: 'J', bcrypt: 'bc', 'Role-based access': 'RB', Multer: 'Mu',
  MongoDB: 'M', Mongoose: 'Mg', 'MongoDB Atlas': 'At', Firebase: 'Fb', Cloudinary: 'Cl',
  Resend: 'Rs', EmailJS: 'EJ', iyzico: 'iy', Git: '⎇', GitHub: 'GH', Vercel: '▲',
  'Hostinger VPS': 'H', PM2: 'PM', DNS: 'DNS', Vite: 'V', 'VS Code': 'VS', 'Claude Code': 'CC',
  'Arabic RTL & multi-language UI': 'ع', 'Responsive design': 'Rd', 'Dark / light themes': '◐', 'Excel / PDF export': 'Xl',
}

function SkillsGrid() {
  return (
    <section className="pk-skills" id="skills">
      <div className="wrap">
        <p className="mono acc lab">— EXPERTISE</p>
        <h2>The tools I <em>build with.</em></h2>
        <div className="pk-sgroups">
          {C.skillGroups.map((g) => (
            <div className="pk-sgroup" key={g.title}>
              <p className="mono acc">{g.title}</p>
              <div className="pk-tiles">
                {g.items.map((it) => (
                  <div className="pk-tile" key={it}>
                    <span className="gl" aria-hidden>{glyphs[it] || it.slice(0, 2)}</span>
                    <span className="lb">{it}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function PinkApp() {
  useLenis()
  const [loading, setLoading] = useState(true)
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('lang') as Lang) || 'en')
  useLang(lang)
  const [cs, setCs] = useState<number | null>(null)
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])
  useEffect(() => {
    document.body.style.overflow = loading || cs !== null ? 'hidden' : ''
  }, [loading, cs])
  const done = useCallback(() => setLoading(false), [])
  const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  useEffect(() => {
    if (loading) return
    const h = (window as unknown as { __h?: string }).__h
    if (h && h.startsWith('#project-')) { const i = works.findIndex((w) => slug(w.title) === h.slice(9)); if (i >= 0) setCs(i) }
    ;(window as unknown as { __h?: string }).__h = undefined
  }, [loading])
  useEffect(() => {
    if (cs !== null) history.replaceState(null, '', '#project-' + slug(works[cs].title))
    else if (!loading && location.hash.startsWith('#project-')) history.replaceState(null, '', location.pathname + location.search)
  }, [cs, loading])
  const close = useCallback(() => setCs(null), [])
  const go = useCallback((d: number) => setCs((c) => (c === null ? c : (c + d + works.length) % works.length)), [])
  return (
    <div className="pk">
      {loading && <Loader done={done} />}
      <Navbar dark={dark} toggle={() => setDark(!dark)} lang={lang} setLang={setLang} />
      <main>
        <About />
        <Numbers />
        <Work open={setCs} />
        <SkillsGrid />
        <Credentials />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <Cursor />
      <WaFloat hide={cs !== null || loading} />
      <CaseStudy i={cs} close={close} go={go} />
    </div>
  )
}
