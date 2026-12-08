"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(
    "#menuButton, .menu-toggle, [data-menu-toggle]"
  );

  const navigation = document.querySelector(
    "#navigation, .navigation, .nav-links, [data-navigation]"
  );

  if (!menuButton || !navigation) {
    console.warn("TAS : menu ou navigation introuvable.");
    return;
  }

  // Ouvrir ou fermer le menu
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("active");

    menuButton.classList.toggle("active", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Fermer le menu" : "Ouvrir le menu"
    );
  });

  // Fermer le menu après avoir sélectionné une page
  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("active");
      menuButton.classList.remove("active");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Ouvrir le menu");
    });
  });

  // Fermer le menu avec la touche Échap
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      navigation.classList.remove("active");
      menuButton.classList.remove("active");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Ouvrir le menu");
    }
  });

});
     
