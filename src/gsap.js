import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { TextPlugin } from "gsap/TextPlugin"


gsap.registerPlugin(ScrollTrigger)
gsap.registerPlugin(TextPlugin)

export { gsap, ScrollTrigger, TextPlugin }


// tire hero (page acceuil)
export function gsapAnimations() {
    if (document.querySelector("#titre-c31")) {
        gsap.to("#titre-c31", {
            duration: 3,
            text: "Cobaye 31",
            ease: "none",
            repeat: -1,
            yoyo: true,
            repeatDelay: 1
        })
    }

    // carte lacement et plateformes (page acceuil)
    if (document.querySelector("#lancement")) {
        gsap.fromTo("#carte-sortie, #carte-plateformes",
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.3,
                delay: 0.2,
                scrollTrigger: {
                    trigger: "#lancement",
                    start: "top 80%"
                },
            }
        );
    }

    // Controles (page jeu)
    if (document.querySelector("#controles")) {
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
    }

    // animations timeline
    if (document.querySelector("#concept")) {
        gsap
            .timeline()
            .from("#concept-titre", { x: -30, opacity: 0 })
            .from("#histoire-titre", { x: 30, opacity: 0 })
            .from("#videoC31", { scale: 0.5, opacity: 0 })
            .from("#concept p", { x: -30, opacity: 0 })
            .from("#parcours-titre", { x: 30, opacity: 0 })
            .from("#carte-salle1", { y: -30, opacity: 0 })
            .from("#carte-salle2", { y: 30, opacity: 0 }, "<0.2")
            .from("#carte-salle3", { y: -30, opacity: 0 }, "<0.2");
    }
}