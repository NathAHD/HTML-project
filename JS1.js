window.onload = function () {
  window.location.href = "#";
  scrollToTop(); 
};

function scrollToTop() {
  var DIVPosition = document.querySelector(".box").offsetTop;
  
  window.scrollTo({
    top: DIVPosition,
    behavior: "smooth",
  });
}

