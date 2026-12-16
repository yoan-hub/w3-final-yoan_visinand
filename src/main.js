import './style.css'
import '@fontsource-variable/orbitron'
import { gsapAnimations } from "./gsap.js";
gsapAnimations();
import "./contact.js"
import "./barba.js"



const interrupteur = document.querySelector("#theme")
 
if (localStorage.getItem('theme') === 'nord') {
  interrupteur.checked = true
}
 
interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem('theme', 'nord')
  } else {
    localStorage.setItem('theme', 'aqua')
  }
})
 



