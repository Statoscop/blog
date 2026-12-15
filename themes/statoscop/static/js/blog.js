/* Statoscop — petits comportements du blog, sans dépendance */

document.addEventListener("DOMContentLoaded", function () {
    var nav = document.getElementById("mainNav");

    // En-tête : se resserre quand on descend dans la page (comme sur le site)
    function shrinkNav() {
        nav.classList.toggle("navbar-shrink", window.scrollY > 100);
    }
    shrinkNav();
    window.addEventListener("scroll", shrinkNav, { passive: true });

    // En-tête : bouton du menu sur mobile
    var toggler = nav.querySelector(".navbar-toggler");
    toggler.addEventListener("click", function () {
        var open = nav.classList.toggle("is-open");
        toggler.setAttribute("aria-expanded", open);
    });

    // En-tête mobile : les sous-menus (Prestations, langue) restent repliés
    // et s'ouvrent au toucher ; sur grand écran ils s'ouvrent au survol (CSS).
    nav.querySelectorAll(".dropdown-toggle").forEach(function (link) {
        link.setAttribute("aria-expanded", "false");
        link.addEventListener("click", function (event) {
            if (window.matchMedia("(min-width: 992px)").matches) return;
            event.preventDefault();
            var expanded = link.parentElement.classList.toggle("is-expanded");
            link.setAttribute("aria-expanded", expanded);
        });
    });

    tableOfContents();
    copyButtons();
    copyLink();
});

/* Table des matières : déplacée dans la colonne de droite, et l'entrée de la
   partie en cours de lecture est mise en évidence. */
function tableOfContents() {
    var toc = document.querySelector(".post-content .toc");
    var rail = document.getElementById("toc-rail");
    if (!toc || !rail) return;
    rail.appendChild(toc);

    var links = Array.prototype.slice.call(toc.querySelectorAll("a[href^='#']"));
    var targets = links.map(function (link) {
        return document.getElementById(decodeURIComponent(link.hash.slice(1)));
    });

    var current = null;
    function update() {
        var offset = window.innerHeight * 0.25;
        var active = null;
        targets.forEach(function (target, i) {
            if (target && target.getBoundingClientRect().top - offset <= 0) active = links[i];
        });
        if (active === current) return;
        if (current) current.classList.remove("is-active");
        if (active) {
            active.classList.add("is-active");
            // Garde l'entrée active visible si le sommaire défile
            var box = toc.getBoundingClientRect();
            var item = active.getBoundingClientRect();
            if (toc.scrollHeight > toc.clientHeight && (item.top < box.top || item.bottom > box.bottom)) {
                toc.scrollTop += item.top - box.top - box.height / 2;
            }
        }
        current = active;
    }

    var ticking = false;
    window.addEventListener("scroll", function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () { update(); ticking = false; });
    }, { passive: true });
    update();
}

/* Bouton « Copier » sur chaque bloc de code */
function copyButtons() {
    if (!navigator.clipboard) return;
    document.querySelectorAll(".post-content .highlight").forEach(function (block) {
        var code = block.querySelector("pre");
        if (!code) return;
        var button = document.createElement("button");
        button.type = "button";
        button.className = "copy-btn";
        button.textContent = "Copier";
        button.setAttribute("aria-label", "Copier le code");
        button.addEventListener("click", function () {
            navigator.clipboard.writeText(code.innerText.replace(/\n$/, "")).then(function () {
                button.textContent = "Copié !";
                button.classList.add("is-done");
                setTimeout(function () {
                    button.textContent = "Copier";
                    button.classList.remove("is-done");
                }, 1800);
            });
        });
        block.appendChild(button);
    });
}

/* Bouton « Copier le lien » en bas des articles */
function copyLink() {
    var button = document.querySelector("[data-copy-url]");
    if (!button || !navigator.clipboard) {
        if (button) button.hidden = true;
        return;
    }
    button.addEventListener("click", function () {
        navigator.clipboard.writeText(location.href.split("#")[0]).then(function () {
            button.textContent = "Lien copié !";
            setTimeout(function () { button.textContent = "Copier le lien"; }, 1800);
        });
    });
}
