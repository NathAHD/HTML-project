window.onload = function () {
  scrollToTop();
};

function scrollToTop() {
  var SommairePosition = document.querySelector(".sommaire").offsetTop;

  window.scrollTo({
    top: SommairePosition,
    behavior: "smooth",
  });
}

// Menu hamburger : on bascule une classe (un seul clic suffit)
var menu_c = document.querySelector(".menu");
var vmenu = document.querySelector(".firstimg");

function click() {
  menu_c.classList.toggle("ouvert");
}

vmenu.addEventListener("click", click);

// Thème clair / sombre.
// Theme() est déjà appelée par onclick="Theme()" dans page3.html :
// on ne rajoute pas d'addEventListener, sinon le thème change deux fois par clic.
var CLIQUE = false;

function Theme() {
  var body = document.body;

  if (CLIQUE) {
    body.style.background = "";
    body.style.color = "";
  } else {
    body.style.background = "black";
    body.style.color = "white";
  }

  CLIQUE = !CLIQUE;
}
