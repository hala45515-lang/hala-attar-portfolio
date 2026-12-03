import { Navbar, Hero, About, Work, Skills, Experience, Contact, Footer } from './components/Sections'
import { useLenis } from './hooks/useLenis'

export default function App() {
  useLenis()
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Work />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
