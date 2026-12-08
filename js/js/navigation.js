/* =========================================
   TERMUX ACADEMY SCHOOL
   SYSTÈME DE NAVIGATION
   ========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* 1. IDENTIFIER LA PAGE ACTUELLE */

    const currentPath = window.location.pathname;

    const navigationLinks = document.querySelectorAll(
        ".navigation a"
    );

    /* 2. METTRE EN ÉVIDENCE LA PAGE ACTIVE */

    navigationLinks.forEach(link => {

        const linkUrl = new URL(
            link.href,
            window.location.origin
        );

        const isCurrentPage =
            linkUrl.pathname === currentPath;

        if (isCurrentPage) {

            link.classList.add("active-link");

            link.setAttribute("aria-current", "page");

        } else {

            link.classList.remove("active-link");

            link.removeAttribute("aria-current");

        }

    });

    /* 3. GESTION DES LIENS INTERNES */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });

    /* 4. RETOUR EN HAUT DE PAGE */

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

        window.addEventListener("scroll", () => {

            backToTop.hidden = window.scrollY < 300;

        });

    }

    /* 5. LIENS EXTERNES SÉCURISÉS */

    document.querySelectorAll('a[target="_blank"]').forEach(link => {

        link.rel = "noopener noreferrer";

    });

    console.info("Navigation Termux Academy initialisée.");

});
                          
