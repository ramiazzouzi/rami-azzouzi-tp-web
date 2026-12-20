const themeButton = document.getElementById("theme-button");
const backToTopButton = document.getElementById("back-to-top");
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

// Change le thème de la page sans modifier le contenu.
themeButton.addEventListener("click", function () {
    const darkModeIsActive = document.body.classList.toggle("dark-theme");
    themeButton.textContent = darkModeIsActive ? "Mode clair" : "Mode sombre";
    themeButton.setAttribute("aria-pressed", String(darkModeIsActive));
});

// Le bouton de retour en haut apparaît quand on descend dans la page.
window.addEventListener("scroll", function () {
    if (window.scrollY > 350) {
        backToTopButton.classList.add("visible");
    } else {
        backToTopButton.classList.remove("visible");
    }
});

backToTopButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Vérification simple des champs du formulaire côté navigateur.
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formFeedback.className = "form-feedback";

    if (!contactForm.checkValidity()) {
        formFeedback.textContent = "Vérifie les champs : le nom, l'e-mail et un message d'au moins 10 caractères sont nécessaires.";
        formFeedback.classList.add("error");
        contactForm.reportValidity();
        return;
    }

    formFeedback.textContent = "Merci ! Les champs sont valides. Le formulaire est une démonstration et le message n'a pas été envoyé.";
    formFeedback.classList.add("success");
});
