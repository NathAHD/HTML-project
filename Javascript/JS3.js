var welcome = document.getElementsByClassName("box")
window.onload = function () {
  window.location.href = "#";
  scrollToTop();
};

function scrollToTop() {
  var h1Position = document.querySelector("h1").offsetTop;

  window.scrollTo({
    top: h1Position,
    behavior: "smooth",
  });
}

