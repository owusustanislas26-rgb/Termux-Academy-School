/* =========================================
   TERMUX ACADEMY SCHOOL
   SYSTÈME MULTILINGUE
   ========================================= */

"use strict";

/* LANGUES DISPONIBLES */

const SUPPORTED_LANGUAGES = {
    fr: "Français",
    en: "English",
    de: "Deutsch",
    es: "Español",
    pt: "Português",
    ar: "العربية",
    zh: "中文",
    it: "Italiano",
    nl: "Nederlands",
    sw: "Kiswahili",
    ba: "Baoulé",
    dy: "Dioula",
    bm: "Bambara",
    wo: "Wolof",
    yo: "Yorùbá",
    tw: "Twi"
};

/* TRADUCTIONS DE L'INTERFACE */

const TRANSLATIONS = {

    fr: {
        home: "Accueil",
        courses: "Formations",
        about: "À propos",
        contact: "Contact",
        welcome: "Bienvenue à Termux Academy School",
        discover: "Découvrir les formations",
        loading: "Chargement..."
    },

    en: {
        home: "Home",
        courses: "Courses",
        about: "About",
        contact: "Contact",
        welcome: "Welcome to Termux Academy School",
        discover: "Explore courses",
        loading: "Loading..."
    },

    de: {
        home: "Startseite",
        courses: "Kurse",
        about: "Über uns",
        contact: "Kontakt",
        welcome: "Willkommen bei Termux Academy School",
        discover: "Kurse entdecken",
        loading: "Wird geladen..."
    },

    es: {
        home: "Inicio",
        courses: "Formaciones",
        about: "Acerca de",
        contact: "Contacto",
        welcome: "Bienvenido a Termux Academy School",
        discover: "Descubrir formaciones",
        loading: "Cargando..."
    },

    pt: {
        home: "Início",
        courses: "Cursos",
        about: "Sobre nós",
        contact: "Contato",
        welcome: "Bem-vindo à Termux Academy School",
        discover: "Descobrir cursos",
        loading: "Carregando..."
    },

    ar: {
        home: "الرئيسية",
        courses: "الدورات",
        about: "من نحن",
        contact: "اتصل بنا",
        welcome: "مرحبًا بكم في Termux Academy School",
        discover: "اكتشف الدورات",
        loading: "جار التحميل..."
    },

    zh: {
        home: "首页",
        courses: "课程",
        about: "关于我们",
        contact: "联系我们",
        welcome: "欢迎来到 Termux Academy School",
        discover: "探索课程",
        loading: "加载中..."
    },

    it: {
        home: "Home",
        courses: "Corsi",
        about: "Chi siamo",
        contact: "Contatti",
        welcome: "Benvenuti a Termux Academy School",
        discover: "Scopri i corsi",
        loading: "Caricamento..."
    },

    nl: {
        home: "Home",
        courses: "Opleidingen",
        about: "Over ons",
        contact: "Contact",
        welcome: "Welkom bij Termux Academy School",
        discover: "Ontdek opleidingen",
        loading: "Laden..."
    },

    sw: {
        home: "Nyumbani",
        courses: "Kozi",
        about: "Kuhusu",
        contact: "Wasiliana",
        welcome: "Karibu Termux Academy School",
        discover: "Gundua kozi",
        loading: "Inapakia..."
    }

};

/* LANGUES QUI S'ÉCRIVENT DE DROITE À GAUCHE */

const RTL_LANGUAGES = ["ar"];

/* RÉCUPÉRER LA LANGUE ENREGISTRÉE */

function getSavedLanguage() {

    try {

        const savedLanguage = localStorage.getItem(
            "termux-academy-language"
        );

        if (
            savedLanguage &&
            Object.hasOwn(SUPPORTED_LANGUAGES, savedLanguage)
        ) {
            return savedLanguage;
        }

    } catch (error) {

        console.warn("Impossible de lire la langue enregistrée.");

    }

    return "fr";

}

/* ENREGISTRER LA LANGUE */

function saveLanguage(language) {

    if (!Object.hasOwn(SUPPORTED_LANGUAGES, language)) {
        return false;
    }

    try {

        localStorage.setItem(
            "termux-academy-language",
            language
        );

        return true;

    } catch (error) {

        console.warn("Impossible d'enregistrer la langue.");

        return false;

    }

}

/* TRADUIRE L'INTERFACE */

function applyLanguage(language) {

    if (!Object.hasOwn(SUPPORTED_LANGUAGES, language)) {
        language = "fr";
    }

    const translations = TRANSLATIONS[language] || TRANSLATIONS.fr;

    document.documentElement.lang = language;

    document.documentElement.dir =
        RTL_LANGUAGES.includes(language) ? "rtl" : "ltr";

    document.querySelectorAll("[data-translate]").forEach(element => {

        const key = element.dataset.translate;

        if (translations[key]) {
            element.textContent = translations[key];
        }

    });

    saveLanguage(language);

    document.dispatchEvent(
        new CustomEvent("languageChanged", {
            detail: { language }
        })
    );

}

/* CHANGER DE LANGUE */

function changeLanguage(language) {

    applyLanguage(language);

}

/* INITIALISATION */

document.addEventListener("DOMContentLoaded", () => {

    const language = getSavedLanguage();

    applyLanguage(language);

    const languageSelector = document.getElementById(
        "languageSelector"
    );

    if (languageSelector) {

        languageSelector.value = language;

        languageSelector.addEventListener("change", event => {

            changeLanguage(event.target.value);

        });

    }

    console.info("Système multilingue initialisé.");

});
  
