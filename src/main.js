import './style.css'
import '@fontsource-variable/orbitron'
import { gsapAnimations } from "./gsap.js";
gsapAnimations();
import "./contact.js"
import "./barba.js"


//theme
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
 //musique
const musique = document.querySelector("#musique");
 
const toggleLecture = document.querySelector("#toggle-musique");
 
toggleLecture.addEventListener("click", clickPlay);
 
function clickPlay() {
  if (musique.paused) {
    musique.play();
    musique.volume = 0.8;
  } else {
    musique.pause();
  }
}



