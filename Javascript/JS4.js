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
