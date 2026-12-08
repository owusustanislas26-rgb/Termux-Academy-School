/* =========================================
   TERMUX ACADEMY SCHOOL
   CONFIGURATION DES 16 LANGUES
   ========================================= */

"use strict";

const LANGUAGES = [

    {
        code: "fr",
        name: "Français",
        nativeName: "Français",
        direction: "ltr",
        default: true,
        status: "available"
    },

    {
        code: "en",
        name: "Anglais",
        nativeName: "English",
        direction: "ltr",
        default: false,
        status: "available"
    },

    {
        code: "de",
        name: "Allemand",
        nativeName: "Deutsch",
        direction: "ltr",
        default: false,
        status: "planned"
    },

    {
        code: "es",
        name: "Espagnol",
        nativeName: "Español",
        direction: "ltr",
        default: false,
        status: "planned"
    },

    {
        code: "pt",
        name: "Portugais",
        nativeName: "Português",
        direction: "ltr",
        default: false,
        status: "planned"
    },

    {
        code: "ar",
        name: "Arabe",
        nativeName: "العربية",
        direction: "rtl",
        default: false,
        status: "planned"
    },

    {
        code: "zh",
        name: "Chinois",
        nativeName: "中文",
        direction: "ltr",
        default: false,
        status: "planned"
    },

    {
        code: "it",
        name: "Italien",
        nativeName: "Italiano",
        direction: "ltr",
        default: false,
        status: "planned"
    },

    {
        code: "nl",
        name: "Néerlandais",
        nativeName: "Nederlands",
        direction: "ltr",
        default: false,
        status: "planned"
    },

    {
        code: "sw",
        name: "Swahili",
        nativeName: "Kiswahili",
        direction: "ltr",
        default: false,
        status: "planned"
    },

    {
        code: "ba",
        name: "Baoulé",
        nativeName: "Baoulé",
        direction: "ltr",
        default: false,
        status: "planned"
    },

    {
        code: "dy",
        name: "Dioula",
        nativeName: "Dioula",
        direction: "ltr",
        default: false,
        status: "planned"
    },

    {
        code: "bm",
        name: "Bambara",
        nativeName: "Bamanankan",
        direction: "ltr",
        default: false,
        status: "planned"
    },

    {
        code: "wo",
        name: "Wolof",
        nativeName: "Wolof",
        direction: "ltr",
        default: false,
        status: "planned"
    },

    {
        code: "yo",
        name: "Yoruba",
        nativeName: "Yorùbá",
        direction: "ltr",
        default: false,
        status: "planned"
    },

    {
        code: "tw",
        name: "Twi",
        nativeName: "Twi",
        direction: "ltr",
        default: false,
        status: "planned"
    }

];

/* RÉCUPÉRER TOUTES LES LANGUES */

function getAllLanguages() {
    return LANGUAGES;
}

/* RECHERCHER UNE LANGUE */

function getLanguageByCode(code) {

    return LANGUAGES.find(
        language => language.code === code
    ) || null;

}

/* RÉCUPÉRER LA LANGUE PAR DÉFAUT */

function getDefaultLanguage() {

    return LANGUAGES.find(
        language => language.default
    ) || LANGUAGES[0];

}

/* RÉCUPÉRER LES LANGUES DISPONIBLES */

function getAvailableLanguages() {

    return LANGUAGES.filter(
        language => language.status === "available"
    );

}

/* CONSTRUIRE UN SÉLECTEUR DE LANGUES */

function populateLanguageSelector(selector) {

    if (!selector) {
        return;
    }

    selector.innerHTML = "";

    LANGUAGES.forEach(language => {

        const option = document.createElement("option");

        option.value = language.code;

        option.textContent = language.nativeName;

        option.dir = language.direction;

        selector.appendChild(option);

    });

}

/* EXPORT DES DONNÉES */

if (typeof module !== "undefined" && module.exports) {

    module.exports = {
        LANGUAGES,
        getAllLanguages,
        getLanguageByCode,
        getDefaultLanguage,
        getAvailableLanguages,
        populateLanguageSelector
    };

}
