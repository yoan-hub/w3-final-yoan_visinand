import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { TextPlugin } from "gsap/TextPlugin"

gsap.registerPlugin(ScrollTrigger)
gsap.registerPlugin(TextPlugin)

export { gsap, ScrollTrigger, TextPlugin }


// tire hero (page acceuil)
export function gsapAnimations() {
    gsap.to("#titre-c31", {
      duration: 3,
      text: "Cobaye 31",
      ease: "none",
      repeat: -1,
      yoyo: true,
      repeatDelay: 1
    })
  }



gsap.from("#carte-sortie, #carte-plateformes", {
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.3,
    delay: 0.2,
    scrollTrigger: {
        trigger: "#lancement",
        start: "top 80%"
    },

});


// Controles (page jeu)
gsap.from(".kbd", {
    x: 50,
    opacity: 0,
    duration: 0.9,
    stagger: 0.3,
    scrollTrigger: {
        trigger: "#controles",
        start: "top 80%"
    },

});


