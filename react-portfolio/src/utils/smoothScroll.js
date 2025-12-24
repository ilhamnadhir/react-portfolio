import Lenis from "@studio-freight/lenis"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export const initSmoothScroll = () => {
  const lenis = new Lenis({
    duration: 1.2,
    smooth: true,
    easing: (t) => 1 - Math.pow(1 - t, 3),
  })

  function raf(time) {
    lenis.raf(time)
    ScrollTrigger.update()
    requestAnimationFrame(raf)
  }

  requestAnimationFrame(raf)

  // 🔴 CRITICAL LINE
  setTimeout(() => {
    ScrollTrigger.refresh()
  }, 500)
}
