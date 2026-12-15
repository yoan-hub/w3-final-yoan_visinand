import './style.css'
import '@fontsource-variable/orbitron'
import './gsap.js'
import "./contact.js"



const interrupteur = document.querySelector("#theme")
 
if (localStorage.getItem('theme') === 'luxury') {
  interrupteur.checked = true
}
 
interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem('theme', 'luxury')
  } else {
    localStorage.setItem('theme', 'bumblebee')
  }
})
 



