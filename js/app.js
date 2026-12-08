/* =========================================
   TERMUX ACADEMY SCHOOL
   APPLICATION PRINCIPALE
   ========================================= */

"use strict";

/* ATTENDRE LE CHARGEMENT DU DOCUMENT */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. MENU DE NAVIGATION MOBILE
       ===================================== */

    const menuButton = document.getElementById("menuButton");
    const navigation = document.querySelector(".navigation");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("active");

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuButton.textContent = isOpen ? "✕" : "☰";

        });

        /* FERMER LE MENU APRÈS UN CLIC */

        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navigation.classList.remove("active");

                menuButton.textContent = "☰";

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }

    /* =====================================
       2. ANIMATIONS AU DÉFILEMENT
       ===================================== */

    const animatedElements = document.querySelectorAll(
        ".feature-card, .section-heading, .visual-card"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, currentObserver) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("slide-up");

                        currentObserver.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        animatedElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        animatedElements.forEach(element => {
            element.classList.add("fade-in");
        });

    }

    /* =====================================
       3. ANNÉE AUTOMATIQUE DU FOOTER
       ===================================== */

    const footer = document.querySelector(".footer");

    if (footer) {

        const currentYear = new Date().getFullYear();

        const yearText = footer.querySelector("[data-year]");

        if (yearText) {
            yearText.textContent = currentYear;
        }

    }

    /* =====================================
       4. ANIMATION DES BOUTONS
       ===================================== */

    const buttons = document.querySelectorAll(
        ".btn-primary, .btn-secondary"
    );

    buttons.forEach(button => {

        button.addEventListener("pointerdown", () => {
            button.style.transform = "scale(0.97)";
        });

        button.addEventListener("pointerup", () => {
            button.style.transform = "";
        });

        button.addEventListener("pointerleave", () => {
            button.style.transform = "";
        });

    });

    /* =====================================
       5. MESSAGE DE DÉMARRAGE
       ===================================== */

    console.info(
        "Termux Academy School : interface initialisée."
    );

});
