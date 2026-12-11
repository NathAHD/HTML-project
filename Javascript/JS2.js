window.onload = function () {

  scrollToTop();
};

function scrollToTop() {
  var h1Position = document.querySelector("h1").offsetTop;

  window.scrollTo({
    top: h1Position,
    behavior: "smooth",
  });
}

function Scroll(targetId) 
{
  var targetElement = document.getElementById(targetId);

  if (targetElement) {
      targetElement.scrollIntoView({
          behavior: 'smooth',
      });
  }
}