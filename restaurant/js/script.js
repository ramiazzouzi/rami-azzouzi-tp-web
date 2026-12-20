const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");
const reservationForm = document.getElementById("reservation-form");
const reservationDate = document.getElementById("reservation-date");
const reservationFeedback = document.getElementById("reservation-feedback");

// Ouvre ou ferme le menu sur les petits écrans.
menuToggle.addEventListener("click", function () {
    const menuIsOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(menuIsOpen));
    menuToggle.setAttribute("aria-label", menuIsOpen ? "Fermer le menu" : "Ouvrir le menu");
});

// Ferme le menu après le choix d'une rubrique.
mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Ouvrir le menu");
    });
});

// Empêche de choisir une date déjà passée.
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
reservationDate.min = localToday;

// Vérifie les trois informations demandées dans le sujet.
reservationForm.addEventListener("submit", function (event) {
    event.preventDefault();
    reservationFeedback.className = "feedback";

    if (!reservationForm.checkValidity()) {
        reservationFeedback.textContent = "Merci de remplir le nom, la date et le nombre de personnes correctement.";
        reservationFeedback.classList.add("error");
        reservationForm.reportValidity();
        return;
    }

    const guestName = document.getElementById("guest-name").value.trim();
    const people = document.getElementById("guest-count").value;
    const date = reservationDate.value;

    reservationFeedback.textContent = "Merci " + guestName + " ! Votre demande de " + people + " personne(s) pour le " + date + " est valide (simulation).";
    reservationFeedback.classList.add("success");
});
