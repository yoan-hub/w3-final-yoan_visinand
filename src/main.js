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
const son_action = document.querySelector("#son-action");
const toggleLecture = document.querySelector("#toggle-musique");

toggleLecture.addEventListener("click", clickPlay);

function clickPlay() {
  if (musique.paused) {
    musique.play();
    son_action.currentTime = 0;
    son_action.play();
    musique.volume = 0.8;
    son_action.volume = 2;
  } else {
    musique.pause();
    son_action.currentTime = 0;
    son_action.play();
    son_action.volume = 2;
  }
}


