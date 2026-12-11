// Page d'accueil : formulaires
// (le fond étoilé et les animations sont dans univers.js)

// Date et heure locales pré-remplies, au format de <input type="datetime-local">
var maintenant = new Date();
maintenant.setMinutes(maintenant.getMinutes() - maintenant.getTimezoneOffset());
document.getElementById("date").value = maintenant.toISOString().slice(0, 16);

// Affiche un message sous le formulaire au lieu d'une fenêtre alert()
function afficher(id, texte, erreur) {
    var zone = document.getElementById(id);
    zone.textContent = texte;
    zone.classList.toggle("erreur", erreur);
}

// Formulaire 1 : nom, prénom, âge
function Form() {
    var nom = document.getElementById("NOM").value.trim();
    var prenom = document.getElementById("PRENOM").value.trim();
    var age = document.getElementById("AGE").value;

    if (nom === "" || prenom === "") {
        afficher("message1", "Entrez votre nom et votre prénom.", true);
        return false;
    }
    if (age === "" || age < 5 || age > 80) {
        afficher("message1", "Entrez un âge entre 5 et 80 ans.", true);
        return false;
    }

    afficher("message1", "Bienvenue à bord, " + prenom + ". Bonne lecture de S-CLONE MACHINE.", false);
    return false; // pas de serveur pour recevoir les données : on reste sur la page
}

// Formulaire 2 : date et genre
function validerFormulaire() {
    var date = document.getElementById("date").value;
    var genre = document.querySelector('input[name="choix"]:checked');

    if (date === "") {
        afficher("message2", "Remplissez le champ de date.", true);
        return false;
    }
    if (!genre) {
        afficher("message2", "Choisissez un genre.", true);
        return false;
    }

    afficher("message2", "Merci. Vous classez cette histoire dans le genre : " + genre.value + ".", false);
    return false;
}
