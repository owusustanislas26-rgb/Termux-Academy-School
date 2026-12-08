/* =========================================
   TERMUX ACADEMY SCHOOL
   Fichier principal : app.js
========================================= */

"use strict";

// Initialisation de l'application
document.addEventListener("DOMContentLoaded", () => {
    console.log("Termux Academy School est lancé.");

    // Mise à jour automatique de l'année du footer
    const yearElements = document.querySelectorAll("[data-year]");

    yearElements.forEach(element => {
        element.textContent = new Date().getFullYear();
    });

    // Animation des éléments à l'apparition
    const animatedElements = document.querySelectorAll(
        ".reveal, .feature-card, .course-card"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries, currentObserver) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        currentObserver.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        animatedElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        animatedElements.forEach(element => {
            element.classList.add("visible");
        });
    }

    // Effet visuel sur les boutons
    document.querySelectorAll("button, .btn").forEach(button => {
        button.addEventListener("click", () => {
            button.classList.add("button-clicked");

            window.setTimeout(() => {
                button.classList.remove("button-clicked");
            }, 180);
        });
    });
});
                         
