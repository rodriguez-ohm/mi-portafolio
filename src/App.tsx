import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import About from './components/sections/About'
import Hero from './components/sections/Hero'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'
import Skills from './components/sections/Skills'

function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-sm bg-accent font-medium text-on-accent focus-ring focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:px-4 focus:py-3"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="pt-16 outline-none">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
