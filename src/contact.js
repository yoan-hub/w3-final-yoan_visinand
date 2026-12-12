import emailjs from "@emailjs/browser"

const formulaire = document.querySelector("#formulaire-contact")

if (formulaire) {
  // Initialisation
  emailjs.init({ publicKey: "xcYtjnEGA8uWN3Akl" })

  const SERVICE_ID = "service_bpqe01k"
  const TEMPLATE_ID = "template_bb9obbh"

  const bouton = formulaire.querySelector("button[type='submit']")
  const retour = document.querySelector("#retour-envoi")

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault() // évite le rechargement de la page
    bouton.disabled = true // évite les envois en double

    const templateParams = {
      mon_sujet: formulaire.sujet.value,     // <input name="sujet">
      mon_message: formulaire.message.value, // <textarea name="message">
      email: formulaire.courriel.value,      // <input name="courriel">
    }

    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then(() => {
        // ✅ Succès
        retour.className = "alert alert-success"
        retour.textContent = "Merci ! Votre message a bien été envoyé."
        formulaire.reset()
        // + son, animation 🤷
      })
      .catch(() => {
        // ❌ Erreur
        retour.className = "alert alert-error"
        retour.textContent = "Oups ! L'envoi a échoué. Veuillez réessayer plus tard."
      })
      .finally(() => {
        bouton.disabled = false
      })
  })
}