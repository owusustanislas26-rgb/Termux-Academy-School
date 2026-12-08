/* =========================================
   TERMUX ACADEMY SCHOOL
   Fichier : language.js
   Système multilingue
========================================= */

"use strict";

const NovaLanguage = (() => {

    const STORAGE_KEY = "tas_selected_language";

    // Langues disponibles
    const languages = {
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
        di: "Dioula",
        bm: "Bamanankan",
        wo: "Wolof",
        yo: "Yorùbá",
        tw: "Twi"
    };

    // Traductions de l'interface
    const translations = {
        fr: {
            home: "Accueil",
            courses: "Formations",
            library: "Bibliothèque",
            about: "À propos",
            contact: "Contact",
            login: "Connexion",
            register: "Créer un compte",
            search: "Rechercher...",
            welcome: "Bienvenue à Termux Academy School",
            learn: "Apprenez les technologies de demain",
            start: "Commencer à apprendre",
            loading: "Chargement...",
            language: "Langue"
        },

        en: {
            home: "Home",
            courses: "Courses",
            library: "Library",
            about: "About",
            contact: "Contact",
            login: "Login",
            register: "Create an account",
            search: "Search...",
            welcome: "Welcome to Termux Academy School",
            learn: "Learn the technologies of tomorrow",
            start: "Start learning",
            loading: "Loading...",
            language: "Language"
        },

        de: {
            home: "Startseite",
            courses: "Kurse",
            library: "Bibliothek",
            about: "Über uns",
            contact: "Kontakt",
            login: "Anmelden",
            register: "Konto erstellen",
            search: "Suchen...",
            welcome: "Willkommen bei Termux Academy School",
            learn: "Lerne die Technologien von morgen",
            start: "Jetzt lernen",
            loading: "Wird geladen...",
            language: "Sprache"
        },

        es: {
            home: "Inicio",
            courses: "Cursos",
            library: "Biblioteca",
            about: "Acerca de",
            contact: "Contacto",
            login: "Iniciar sesión",
            register: "Crear una cuenta",
            search: "Buscar...",
            welcome: "Bienvenido a Termux Academy School",
            learn: "Aprende las tecnologías del futuro",
            start: "Comenzar a aprender",
            loading: "Cargando...",
            language: "Idioma"
        },

        pt: {
            home: "Início",
            courses: "Cursos",
            library: "Biblioteca",
            about: "Sobre",
            contact: "Contato",
            login: "Entrar",
            register: "Criar uma conta",
            search: "Pesquisar...",
            welcome: "Bem-vindo à Termux Academy School",
            learn: "Aprenda as tecnologias do futuro",
            start: "Começar a aprender",
            loading: "Carregando...",
            language: "Idioma"
        },

        ar: {
            home: "الرئيسية",
            courses: "الدورات",
            library: "المكتبة",
            about: "حول",
            contact: "اتصل بنا",
            login: "تسجيل الدخول",
            register: "إنشاء حساب",
            search: "بحث...",
            welcome: "مرحبًا بك في Termux Academy School",
            learn: "تعلم تقنيات المستقبل",
            start: "ابدأ التعلم",
            loading: "جار التحميل...",
            language: "اللغة"
        },

        zh: {
            home: "首页",
            courses: "课程",
            library: "图书馆",
            about: "关于我们",
            contact: "联系我们",
            login: "登录",
            register: "创建账户",
            search: "搜索...",
            welcome: "欢迎来到 Termux Academy School",
            learn: "学习未来的技术",
            start: "开始学习",
            loading: "加载中...",
            language: "语言"
        },

        it: {
            home: "Home",
            courses: "Corsi",
            library: "Biblioteca",
            about: "Chi siamo",
            contact: "Contatti",
            login: "Accedi",
            register: "Crea un account",
            search: "Cerca...",
            welcome: "Benvenuto in Termux Academy School",
            learn: "Impara le tecnologie del futuro",
            start: "Inizia a imparare",
            loading: "Caricamento...",
            language: "Lingua"
        },

        nl: {
            home: "Home",
            courses: "Cursussen",
            library: "Bibliotheek",
            about: "Over ons",
            contact: "Contact",
            login: "Inloggen",
            register: "Account aanmaken",
            search: "Zoeken...",
            welcome: "Welkom bij Termux Academy School",
            learn: "Leer de technologieën van morgen",
            start: "Begin met leren",
            loading: "Laden...",
            language: "Taal"
        },

        sw: {
            home: "Nyumbani",
            courses: "Kozi",
            library: "Maktaba",
            about: "Kuhusu",
            contact: "Mawasiliano",
            login: "Ingia",
            register: "Fungua akaunti",
            search: "Tafuta...",
            welcome: "Karibu Termux Academy School",
            learn: "Jifunze teknolojia za kesho",
            start: "Anza kujifunza",
            loading: "Inapakia...",
            language: "Lugha"
        },

        ba: {
            home: "Accueil",
            courses: "Formations",
            library: "Bibliothèque",
            about: "À propos",
            contact: "Contact",
            login: "Connexion",
            register: "Créer un compte",
            search: "Rechercher...",
            welcome: "Bienvenue à Termux Academy School",
            learn: "Apprenez les technologies de demain",
            start: "Commencer à apprendre",
            loading: "Chargement...",
            language: "Langue"
        },

        di: {
            home: "Accueil",
            courses: "Formations",
            library: "Bibliothèque",
            about: "À propos",
            contact: "Contact",
            login: "Connexion",
            register: "Créer un compte",
            search: "Rechercher...",
            welcome: "Bienvenue à Termux Academy School",
            learn: "Apprenez les technologies de demain",
            start: "Commencer à apprendre",
            loading: "Chargement...",
            language: "Langue"
        },

        bm: {
            home: "Accueil",
            courses: "Formations",
            library: "Bibliothèque",
            about: "À propos",
            contact: "Contact",
            login: "Connexion",
            register: "Créer un compte",
            search: "Rechercher...",
            welcome: "Bienvenue à Termux Academy School",
            learn: "Apprenez les technologies de demain",
            start: "Commencer à apprendre",
            loading: "Chargement...",
            language: "Langue"
        },

        wo: {
            home: "Accueil",
            courses: "Formations",
            library: "Bibliothèque",
            about: "À propos",
            contact: "Contact",
            login: "Connexion",
            register: "Créer un compte",
            search: "Rechercher...",
            welcome: "Bienvenue à Termux Academy School",
            learn: "Apprenez les technologies de demain",
            start: "Commencer à apprendre",
            loading: "Chargement...",
            language: "Langue"
        },

        yo: {
            home: "Ilé",
            courses: "Àwọn ẹ̀kọ́",
            library: "Ilé ìkàwé",
            about: "Nípa wa",
            contact: "Kàn sí wa",
            login: "Wọlé",
            register: "Ṣẹ̀dá àkọọ́lẹ̀",
            search: "Wá...",
            welcome: "Ẹ káàbọ̀ sí Termux Academy School",
            learn: "Kọ́ ẹ̀kọ́ ìmọ̀ ẹ̀rọ ọjọ́ iwájú",
            start: "Bẹ̀rẹ̀ sí í kọ́ ẹ̀kọ́",
            loading: "Ó ń kó...",
            language: "Èdè"
        },

        tw: {
            home: "Fie",
            courses: "Adesua",
            library: "Nhoma",
            about: "Yɛn ho nsɛm",
            contact: "Yɛn nkitahodi",
            login: "Kɔ mu",
            register: "Bɔ akonta",
            search: "Hwehwɛ...",
            welcome: "Akwaaba wɔ Termux Academy School",
            learn: "Sua daakye mfiridwuma",
            start: "Fi ase sua ade",
            loading: "Ɛrekɔ so...",
            language: "Kasa"
        }
    };

    // Langue actuelle
    function getCurrentLanguage() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return languages[saved] ? saved : "fr";
        } catch (error) {
            return "fr";
        }
    }

    // Appliquer une langue
    function setLanguage(languageCode) {
        if (!languages[languageCode]) {
            console.warn("Langue non disponible :", languageCode);
            return false;
        }

        try {
            localStorage.setItem(STORAGE_KEY, languageCode);
        } catch (error) {
            console.warn("Impossible de sauvegarder la langue.");
        }

        document.documentElement.lang = languageCode;

        if (languageCode === "ar") {
            document.documentElement.dir = "rtl";
        } else {
            document.documentElement.dir = "ltr";
        }

        translatePage(languageCode);

        document.dispatchEvent(
            new CustomEvent("languageChanged", {
                detail: { language: languageCode }
            })
        );

        return true;
    }

    // Traduire les éléments de la page
    function translatePage(languageCode) {
        const dictionary = translations[languageCode] || translations.fr;

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.getAttribute("data-i18n");

            if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
                element.textContent = dictionary[key];
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
            const key = element.getAttribute("data-i18n-placeholder");

            if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
                element.setAttribute("placeholder", dictionary[key]);
            }
        });

        document.querySelectorAll("[data-i18n-title]").forEach(element => {
            const key = element.getAttribute("data-i18n-title");

            if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
                element.setAttribute("title", dictionary[key]);
            }
        });
    }

    // Initialiser le système
    function init() {
        const language = getCurrentLanguage();
        setLanguage(language);

        document.querySelectorAll("[data-language-select]").forEach(select => {
            select.value = language;

            select.addEventListener("change", () => {
                setLanguage(select.value);
            });
        });
    }

    return {
        languages,
        translations,
        getCurrentLanguage,
        setLanguage,
        translatePage,
        init
    };

})();

// Démarrage automatique
document.addEventListener("DOMContentLoaded", () => {
    NovaLanguage.init();
});

// Accès global au système de langues
window.NovaLanguage = NovaLanguage;
      
