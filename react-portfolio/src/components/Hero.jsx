import { useEffect } from "react"
import gsap from "gsap"
import "./hero.css"

function Hero() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero h1",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1 }
      )

      gsap.fromTo(
        ".hero p",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, delay: 0.3 }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="hero">
      <h1>Hi, I’m Ilham</h1>
      <p>Computer Science Student</p>
    </section>
  )
}

export default Hero
