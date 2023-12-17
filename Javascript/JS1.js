window.onload = function () {
  window.location.href = "#";
  scrollToTop(); 
};

function scrollToTop() {
  var menuPosition = document.querySelector(".button-menu").offsetTop;
  
  window.scrollTo({
    top: menuPosition,
    behavior: "smooth",
  });
}
var menu_c= document.querySelector(".menu-content");
var vmenu= document.querySelector(".menu-bar");
function click(){
  if(menu_c.style.visibility === "hidden"){
    menu_c.style.visibility = "visible";
  }
  else
     menu_c.style.visibility = "hidden";

}

vmenu.addEventListener("click",click);

var acceuil = document.querySelector(".box");
function acceuil() {
    acceuil.classList.add("visible") = 1;
}