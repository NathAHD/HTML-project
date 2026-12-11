// =========================================================
// S-CLONE MACHINE — script commun à toutes les pages
// Fond étoilé animé, barre de progression, apparitions au défilement,
// chapitre actif dans la barre de navigation.
// =========================================================

(function () {
    var mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---------- Chapitre actif dans la navigation ----------
    var pageActuelle = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".chapitres a").forEach(function (lien) {
        if (lien.getAttribute("href") === pageActuelle) lien.classList.add("actif");
    });

    // ---------- Barre de progression de lecture ----------
    var barre = document.getElementById("progression");
    if (barre) {
        window.addEventListener("scroll", function () {
            var max = document.documentElement.scrollHeight - window.innerHeight;
            barre.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + "%";
        });
    }

    // ---------- Apparition des éléments quand ils entrent à l'écran ----------
    // La classe est ajoutée par le script : sans JavaScript, tout reste visible.
    var aAnimer = document.querySelectorAll(
        ".etiquette, h2, .bloc, .panneau, .citation, .replique, .narration, .saut, .carte, .galerie, .tableau-hud, .ecran, .suite"
    );
    if ("IntersectionObserver" in window && !mouvementReduit) {
        var observateur = new IntersectionObserver(function (entrees) {
            entrees.forEach(function (entree) {
                if (entree.isIntersecting) {
                    entree.target.classList.add("visible");
                    observateur.unobserve(entree.target);
                }
            });
        }, { threshold: 0.12 });

        aAnimer.forEach(function (el) {
            el.classList.add("apparait");
            observateur.observe(el);
        });
    }

    // ---------- Champ d'étoiles ----------
    // 3 couches de profondeur, une Voie lactée, des étoiles de couleurs différentes,
    // des étoiles filantes, et une parallaxe au défilement et à la souris.
    var canvas = document.getElementById("etoiles");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var largeur = 0, hauteur = 0;
    // Écrans haute densité (téléphones) : plus de pixels pour des étoiles nettes, plafonné à 2 pour rester fluide.
    var densitePixels = Math.min(window.devicePixelRatio || 1, 2);
    var etoiles = [];
    var filantes = [];
    var souris = { x: 0, y: 0 };

    var couleurs = ["255,255,255", "190,215,255", "160,200,255", "255,236,200", "255,200,170", "220,200,255"];

    var couches = [
        { densite: 1 / 2200, rMin: 0.2, rMax: 0.8, parallaxe: 0.03, vitesse: 0.02 },  // lointaines
        { densite: 1 / 9000, rMin: 0.6, rMax: 1.4, parallaxe: 0.08, vitesse: 0.05 },  // moyennes
        { densite: 1 / 60000, rMin: 1.4, rMax: 2.4, parallaxe: 0.18, vitesse: 0.1 }  // proches
    ];

    function hasard(min, max) { return min + Math.random() * (max - min); }

    function creerEtoile(c, x, y) {
        return {
            x: x, y: y,
            r: hasard(c.rMin, c.rMax),
            couleur: couleurs[Math.floor(Math.random() * couleurs.length)],
            phase: Math.random() * Math.PI * 2,
            rythme: hasard(400, 1400),
            couche: c
        };
    }

    function ajusterCanvas() {
        canvas.width = largeur * densitePixels;
        canvas.height = hauteur * densitePixels;
        canvas.style.width = largeur + "px";
        canvas.style.height = hauteur + "px";
        ctx.setTransform(densitePixels, 0, 0, densitePixels, 0, 0);
    }

    function redimensionner() {
        // Sur téléphone, la barre d'adresse qui se cache change seulement la hauteur :
        // on garde alors les mêmes étoiles au lieu de tout retirer au hasard.
        if (largeur === window.innerWidth && etoiles.length > 0) {
            hauteur = window.innerHeight;
            ajusterCanvas();
            return;
        }
        largeur = window.innerWidth;
        hauteur = window.innerHeight;
        ajusterCanvas();
        var aire = largeur * hauteur;
        etoiles = [];

        couches.forEach(function (c) {
            var nombre = Math.floor(aire * c.densite);
            for (var i = 0; i < nombre; i++) {
                etoiles.push(creerEtoile(c, Math.random() * largeur, Math.random() * hauteur));
            }
        });

        // Voie lactée : une bande diagonale très dense de petites étoiles
        var nombreBande = Math.floor(aire / 1500);
        for (var j = 0; j < nombreBande; j++) {
            var t = Math.random();
            var ecart = (Math.random() + Math.random() + Math.random() - 1.5) * hauteur * 0.16;
            var x = t * largeur * 1.2 - largeur * 0.1;
            var y = hauteur * 0.9 - t * hauteur * 0.8 + ecart;
            etoiles.push(creerEtoile(couches[0], x, y));
        }
    }

    function lancerFilante() {
        filantes.push({
            x: hasard(largeur * 0.2, largeur * 1.1),
            y: hasard(-50, hauteur * 0.4),
            vx: -hasard(9, 15),
            vy: hasard(3, 6),
            vie: 1
        });
    }

    function dessiner(t) {
        // Mode lecture : les étoiles sont cachées, inutile de les dessiner (économise la batterie).
        if (document.body.classList.contains("lecture")) {
            requestAnimationFrame(dessiner);
            return;
        }
        ctx.clearRect(0, 0, largeur, hauteur);
        var defilement = window.scrollY;

        for (var i = 0; i < etoiles.length; i++) {
            var e = etoiles[i];
            var c = e.couche;

            if (!mouvementReduit) e.x -= c.vitesse;
            if (e.x < -5) e.x = largeur + 5;

            var px = e.x + souris.x * c.parallaxe * 40;
            var py = (e.y - defilement * c.parallaxe) % hauteur;
            if (py < 0) py += hauteur;
            py += souris.y * c.parallaxe * 40;

            var eclat = mouvementReduit ? 0.8 : 0.55 + 0.45 * Math.sin(t / e.rythme + e.phase);
            var alpha = 0.35 + eclat * 0.65;

            if (e.r > 1.3) {
                var halo = ctx.createRadialGradient(px, py, 0, px, py, e.r * 6);
                halo.addColorStop(0, "rgba(" + e.couleur + "," + (alpha * 0.5) + ")");
                halo.addColorStop(1, "rgba(" + e.couleur + ",0)");
                ctx.fillStyle = halo;
                ctx.beginPath();
                ctx.arc(px, py, e.r * 6, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.beginPath();
            ctx.arc(px, py, e.r, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(" + e.couleur + "," + alpha + ")";
            ctx.fill();

            if (e.r > 1.9) {
                var l = e.r * 7 * eclat;
                ctx.strokeStyle = "rgba(" + e.couleur + "," + (alpha * 0.6) + ")";
                ctx.lineWidth = 0.7;
                ctx.beginPath();
                ctx.moveTo(px - l, py); ctx.lineTo(px + l, py);
                ctx.moveTo(px, py - l); ctx.lineTo(px, py + l);
                ctx.stroke();
            }
        }

        for (var k = filantes.length - 1; k >= 0; k--) {
            var f = filantes[k];
            f.x += f.vx; f.y += f.vy; f.vie -= 0.012;
            if (f.vie <= 0) { filantes.splice(k, 1); continue; }
            var trainee = ctx.createLinearGradient(f.x, f.y, f.x - f.vx * 10, f.y - f.vy * 10);
            trainee.addColorStop(0, "rgba(255,255,255," + f.vie + ")");
            trainee.addColorStop(0.3, "rgba(94,231,255," + (f.vie * 0.6) + ")");
            trainee.addColorStop(1, "rgba(139,108,255,0)");
            ctx.strokeStyle = trainee;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(f.x, f.y);
            ctx.lineTo(f.x - f.vx * 10, f.y - f.vy * 10);
            ctx.stroke();
        }

        requestAnimationFrame(dessiner);
    }

    window.addEventListener("resize", redimensionner);
    window.addEventListener("mousemove", function (ev) {
        souris.x = ev.clientX / window.innerWidth - 0.5;
        souris.y = ev.clientY / window.innerHeight - 0.5;
    });

    redimensionner();
    requestAnimationFrame(dessiner);

    // Une étoile filante toutes les 3 à 7 secondes
    function programmerFilante() {
        if (!mouvementReduit) lancerFilante();
        setTimeout(programmerFilante, hasard(3000, 7000));
    }
    setTimeout(programmerFilante, 1500);
})();
