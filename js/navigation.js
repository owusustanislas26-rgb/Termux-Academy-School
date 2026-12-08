/* =========================================
   TERMUX ACADEMY SCHOOL
   Fichier : navigation.js
   Gestion de la navigation
========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    // Sélection des éléments du menu
    const menuToggle = document.querySelector(
        ".menu-toggle, #menu-toggle, [data-menu-toggle]"
    );

    const navigation = document.querySelector(
        ".nav-links, .navigation, #navigation, [data-navigation]"
    );

    // Si le menu n'existe pas, on arrête proprement
    if (!menuToggle || !navigation) {
        return;
    }

    // Ouverture et fermeture du menu mobile
    menuToggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        document.body.classList.toggle("menu-open", isOpen);
    });

    // Fermer le menu après avoir cliqué sur un lien
    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navigation.classList.remove("active");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            document.body.classList.remove("menu-open");
        });
    });

    // Fermer le menu avec la touche Échap
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            navigation.classList.remove("active");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            document.body.classList.remove("menu-open");
        }
    });

    // Fermer le menu si l'écran devient grand
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            navigation.classList.remove("active");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            document.body.classList.remove("menu-open");
        }
    });

});
