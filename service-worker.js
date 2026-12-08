"use strict";

// Version du cache
const CACHE_NAME = "tas-cache-v4";

// Fichiers essentiels de TAS
const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./manifest.json",

    // Styles
    "./css/style.css",
    "./css/responsive.css",
    "./css/animations.css",

    // JavaScript
    "./js/app.js",
    "./js/navigation.js",
    "./js/language.js",

    // Données
    "./data/categories.js",

    // Pages
    "./pages/courses.html",
    "./pages/category.html",
    "./pages/about.html",
    "./pages/contact.html",

    // Icônes
    "./icons/icon-192.png",
    "./icons/icon-512.png"
];

// INSTALLATION
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(FILES_TO_CACHE))
            .then(() => self.skipWaiting())
    );
});

// ACTIVATION
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(cacheNames =>
            Promise.all(
                cacheNames
                    .filter(name => name !== CACHE_NAME)
                    .map(name => caches.delete(name))
            )
        ).then(() => self.clients.claim())
    );
});

// GESTION DES REQUÊTES
self.addEventListener("fetch", event => {

    const request = event.request;

    if (request.method !== "GET") {
        return;
    }

    const url = new URL(request.url);

    // Ignorer les ressources externes
    if (url.origin !== self.location.origin) {
        return;
    }

    // Gestion des pages HTML
    if (request.mode === "navigate") {

        event.respondWith(
            fetch(request)
                .then(response => {

                    if (response.ok) {
                        const copy = response.clone();

                        caches.open(CACHE_NAME)
                            .then(cache =>
                                cache.put(request, copy)
                            );
                    }

                    return response;
                })
                .catch(async () => {

                    // Retirer les paramètres de l'URL
                    // Exemple : category.html?slug=python
                    const cleanUrl = new URL(url.href);
                    cleanUrl.search = "";
                    cleanUrl.hash = "";

                    // Chercher la page sans ses paramètres
                    const cachedPage = await caches.match(
                        cleanUrl.href
                    );

                    if (cachedPage) {
                        return cachedPage;
                    }

                    // En dernier recours, afficher l'accueil
                    const homePage = await caches.match(
                        new URL("./index.html", self.registration.scope).href
                    );

                    if (homePage) {
                        return homePage;
                    }

                    return new Response(
                        "Cette page n'est pas disponible hors connexion.",
                        {
                            status: 503,
                            headers: {
                                "Content-Type": "text/plain; charset=utf-8"
                            }
                        }
                    );
                })
        );

        return;
    }

    // Gestion des autres fichiers
    event.respondWith(
        caches.match(request).then(cachedResponse => {
            return cachedResponse || fetch(request);
        })
    );

});
