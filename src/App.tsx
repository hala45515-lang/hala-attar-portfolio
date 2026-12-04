import { useCallback, useEffect, useState } from 'react'
import { Loader, Navbar, About, Work, CaseStudy, Skills, Credentials, Journey, Contact, Footer, works } from './components/Sections'
import { useLenis } from './hooks/useLenis'
import { useLang } from './lib/useLang'
import type { Lang } from './lib/i18n'
import { Cursor, WaFloat, Numbers } from './components/Extras'

export default function App() {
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
    else if (!loading && location.hash.startsWith('#project-')) history.replaceState(null, '', location.pathname)
  }, [cs, loading])
  const close = useCallback(() => setCs(null), [])
  const go = useCallback((d: number) => setCs((c) => (c === null ? c : (c + d + works.length) % works.length)), [])
  return (
    <>
      {loading && <Loader done={done} />}
      <Navbar dark={dark} toggle={() => setDark(!dark)} lang={lang} setLang={setLang} />
      <main>
        <About />
        <Numbers />
        <Work open={setCs} />
        <Skills />
        <Credentials />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <Cursor />
      <WaFloat hide={cs !== null || loading} />
      <CaseStudy i={cs} close={close} go={go} />
    </>
  )
}
