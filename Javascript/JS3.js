// Page 3 : bouton « Mode lecture »
// Il coupe le fond animé et rend les panneaux opaques, pour lire plus confortablement.
// (Theme() est appelée par onclick="Theme()" dans page3.html.)

var CLIQUE = false;

function Theme() {
    CLIQUE = !CLIQUE;
    document.body.classList.toggle("lecture", CLIQUE);
    document.getElementById("TH").textContent = CLIQUE ? "Mode univers" : "Mode lecture";
}
