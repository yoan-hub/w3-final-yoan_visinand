import barba from "@barba/core"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { gsapAnimations } from "./gsap.js"

barba.init({
    transitions: [{

        leave(data) {
            return gsap.to(data.current.container, { y: -30, opacity: 0, duration: 0.4 })
        },

        enter(data) {
            data.current.container.remove() // Retire l'ancienne page (sinon elle pousse la nouvelle vers le bas)
            window.scrollTo(0, 0) // Retourne en haut de la page
            return gsap.from(data.next.container, { y: 30, opacity: 0, duration: 0.4 })
        },

        // 3. Met à jour le lien actif de la navbar ;)
        after(data) {
            ScrollTrigger.killAll()
            // Recréer ici les animations de la nouvelle page. Exemple : 
            gsapAnimations()

            document.querySelectorAll("header a").forEach((lien) => {
                lien.classList.toggle(
                    "bg-primary",
                    lien.dataset.navlink === data.next.namespace,
                )
                lien.classList.toggle(
                    "text-primary-content",
                    lien.dataset.navlink === data.next.namespace,
                )
            })
        }

    }]
})

gsapAnimations()