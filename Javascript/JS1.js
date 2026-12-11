// Au chargement : on remonte en haut de la page et on pré-remplit la date
window.onload = function () {
  scrollToTop();

  // Date et heure locales au format attendu par <input type="datetime-local">
  var maintenant = new Date();
  maintenant.setMinutes(maintenant.getMinutes() - maintenant.getTimezoneOffset());
  document.getElementById("date").value = maintenant.toISOString().slice(0, 16);
};

function scrollToTop() {
  var menuPosition = document.querySelector("#button-menu").offsetTop;

  window.scrollTo({
    top: menuPosition,
    behavior: "smooth",
  });
}

// Menu hamburger : on bascule une classe au lieu de lire style.visibility
// (qui est vide au départ, ce qui obligeait à cliquer deux fois)
var menu_c = document.querySelector(".menu-content");
var vmenu = document.querySelector(".menu-bar");

function click() {
  menu_c.classList.toggle("ouvert");
}

vmenu.addEventListener("click", click);

// Formulaire 1 : nom, prénom, âge
function Form() {
  var nom = document.getElementById("NOM").value.trim();
  var prenom = document.getElementById("PRENOM").value.trim();

  if (nom === "" || prenom === "") {
    alert("Veuillez entrer votre nom et votre prénom.");
    return false;
  }

  alert("Merci " + prenom + " ! Bonne lecture de S-CLONE MACHINE.");
  return false; // pas de serveur pour recevoir les données : on reste sur la page
}

// Formulaire 2 : date et genre
function validerFormulaire() {
  var champDate = document.getElementById("date");
  var genre = document.querySelector('input[name="choix"]:checked');

  if (champDate.value === "") {
    alert("Veuillez remplir le champ de date.");
    return false;
  }
  if (!genre) {
    alert("Veuillez choisir un genre.");
    return false;
  }

  alert("Merci ! Vous classez cette histoire dans le genre : " + genre.value + ".");
  return false;
}
