import { Navbar, Hero, About, Skills, Experience, Projects, Contact, Footer } from './components/Sections'
import { useLenis } from './hooks/useLenis'

export default function App() {
  useLenis()
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
