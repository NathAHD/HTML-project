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


// ----- Canvas -----
var canvas = document.getElementById("canvas");
var ctx = canvas.getContext("2d");

// On récupère explicitement chaque contrôle (au lieu de compter sur les id globaux)
var colorri = document.getElementById("color");
var valeurManuelle = document.getElementById("valeurManuelle");
var slider = document.getElementById("slider");
var choix = document.getElementById("choix");
var bouton = document.getElementById("bouton");

var MOT = "Brids";
var texte = MOT;   // texte affiché au centre du dessin
var check = true;  // reliefs (ombre) activés ou non

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = colorri.value;
  ctx.strokeStyle = "#d46aa1";
  ctx.lineWidth = choix.value;

  ctx.shadowColor = "rgba(0, 0, 0, 0.5)";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetX = slider.value;
  ctx.shadowOffsetY = slider.value;

  if (!check)
    ctx.shadowColor = "transparent";

  ctx.beginPath();
  ctx.moveTo(400 - 20, 500 - 20);
  ctx.lineTo(20, 500 - 20);
  ctx.lineTo(500 / 2, 20);
  ctx.bezierCurveTo(700 - 40, 50, 500 / 2, 400 - 20, 650 - 40, 300 - 60);
  ctx.lineTo(20, 500 - 20);
  ctx.fill();
  ctx.stroke();
  ctx.closePath();

  ctx.fillStyle = "#f22891";
  ctx.beginPath();
  ctx.moveTo(400 - 20, 500 - 20);
  ctx.lineTo(20, 500 - 20);
  ctx.bezierCurveTo(500 / 2, 20, 20, 500 - 20, 500 - 20, 500 - 20);
  ctx.lineTo(20, 500 - 20);
  ctx.fill();
  ctx.stroke();
  ctx.closePath();

  ctx.fillStyle = "#ffffff";
  ctx.font = Math.floor((500 / 3) - (500 / 10)) + "px serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(texte, 580 / 2, 550 / 2);
}
draw();

colorri.addEventListener("input", draw);
slider.addEventListener("input", draw);
choix.addEventListener("change", draw);

// "Laisser une lettre" : si la lettre tapée fait partie de "Brids",
// on n'affiche qu'elle ; sinon (champ vide ou autre lettre) on affiche le mot entier.
valeurManuelle.addEventListener("input", function () {
  var lettre = valeurManuelle.value.trim();

  if (lettre.length === 1 && MOT.toLowerCase().indexOf(lettre.toLowerCase()) !== -1)
    texte = lettre;
  else
    texte = MOT;

  draw();
});

bouton.addEventListener("click", function () {
  check = !check;
  bouton.textContent = check ? "Désactiver" : "Activer";
  draw();
});

// Règle le volume de l'audio
function Vol(volume) {
  var audio = document.getElementById("audio");
  audio.volume = volume;
}
