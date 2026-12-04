import { useCallback, useEffect, useState } from 'react'
import { Loader, Navbar, About, Work, CaseStudy, Skills, Credentials, Journey, Contact, Footer, works } from './components/Sections'
import { useLenis } from './hooks/useLenis'

export default function App() {
  useLenis()
  const [loading, setLoading] = useState(true)
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')
  const [cs, setCs] = useState<number | null>(null)
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])
  useEffect(() => {
    document.body.style.overflow = loading || cs !== null ? 'hidden' : ''
  }, [loading, cs])
  const done = useCallback(() => setLoading(false), [])
  const close = useCallback(() => setCs(null), [])
  const go = useCallback((d: number) => setCs((c) => (c === null ? c : (c + d + works.length) % works.length)), [])
  return (
    <>
      {loading && <Loader done={done} />}
      <Navbar dark={dark} toggle={() => setDark(!dark)} />
      <main>
        <About />
        <Work open={setCs} />
        <Skills />
        <Credentials />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <CaseStudy i={cs} close={close} go={go} />
    </>
  )
}
