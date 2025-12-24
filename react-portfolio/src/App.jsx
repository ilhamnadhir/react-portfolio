import { useEffect } from "react"
import { initSmoothScroll } from "./utils/smoothScroll"
import { animateSections } from "./animations/scrollAnimations"

import Navbar from "./components/navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Contact from "./components/Contact"


function App() {
  useEffect(() => {
    initSmoothScroll()
    animateSections()
  }, [])

  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  )
}

export default App


