/* =========================================
   TERMUX ACADEMY SCHOOL
   Fichier : data/courses.js
   Catalogue pédagogique des formations
========================================= */

"use strict";

const courses = [
    {
        id: "termux-001",
        categorySlug: "termux-android",
        slug: "maitriser-termux-debutant",
        title: "Maîtriser Termux sur Android",
        description: "Apprendre à utiliser Termux, découvrir le terminal Linux, gérer les fichiers, installer des outils et réaliser ses premiers projets sur Android.",
        level: "Débutant",
        duration: "20 heures",
        status: "en_construction",

        prerequisites: [
            "Posséder un téléphone Android",
            "Savoir utiliser les fonctions de base d'un smartphone",
            "Disposer d'une connexion Internet pour l'installation"
        ],

        objectives: [
            "Comprendre le fonctionnement de Termux",
            "Installer et configurer correctement Termux",
            "Maîtriser les commandes essentielles du terminal",
            "Gérer les fichiers et les dossiers",
            "Installer et mettre à jour des paquets",
            "Réaliser un premier mini-projet pratique"
        ],

        modules: [
            {
                id: "termux-001-m01",
                title: "Découverte de Termux et du terminal",
                description: "Comprendre Termux, son utilité et le fonctionnement d'un terminal.",
                lessons: [
                    {
                        id: "termux-001-l01",
                        title: "Qu'est-ce que Termux ?",
                        duration: "30 min",
                        type: "theorie"
                    },
                    {
                        id: "termux-001-l02",
                        title: "Découvrir le terminal et les commandes",
                        duration: "40 min",
                        type: "theorie_pratique"
                    },
                    {
                        id: "termux-001-l03",
                        title: "Télécharger Termux depuis les sources appropriées",
                        duration: "45 min",
                        type: "pratique"
                    }
                ]
            },

            {
                id: "termux-001-m02",
                title: "Installation et configuration",
                description: "Préparer un environnement Termux propre et fonctionnel.",
                lessons: [
                    {
                        id: "termux-001-l04",
                        title: "Installer et lancer Termux",
                        duration: "30 min",
                        type: "pratique"
                    },
                    {
                        id: "termux-001-l05",
                        title: "Configurer l'accès au stockage Android",
                        duration: "35 min",
                        type: "pratique"
                    },
                    {
                        id: "termux-001-l06",
                        title: "Mettre à jour les paquets",
                        duration: "35 min",
                        type: "pratique"
                    }
                ]
            },

            {
                id: "termux-001-m03",
                title: "Les commandes essentielles",
                description: "Apprendre à se déplacer et à utiliser les commandes fondamentales.",
                lessons: [
                    {
                        id: "termux-001-l07",
                        title: "Se repérer dans les dossiers",
                        duration: "40 min",
                        type: "pratique"
                    },
                    {
                        id: "termux-001-l08",
                        title: "Créer, copier, déplacer et supprimer des fichiers",
                        duration: "45 min",
                        type: "pratique"
                    },
                    {
                        id: "termux-001-l09",
                        title: "Comprendre les chemins et les répertoires",
                        duration: "40 min",
                        type: "theorie_pratique"
                    }
                ]
            },

            {
                id: "termux-001-m04",
                title: "Gestion des paquets et outils",
                description: "Découvrir le gestionnaire de paquets et installer des outils utiles.",
                lessons: [
                    {
                        id: "termux-001-l10",
                        title: "Comprendre les paquets",
                        duration: "30 min",
                        type: "theorie"
                    },
                    {
                        id: "termux-001-l11",
                        title: "Rechercher et installer un paquet",
                        duration: "40 min",
                        type: "pratique"
                    },
                    {
                        id: "termux-001-l12",
                        title: "Vérifier et gérer les installations",
                        duration: "35 min",
                        type: "pratique"
                    }
                ]
            },

            {
                id: "termux-001-m05",
                title: "Organisation et édition des fichiers",
                description: "Apprendre à organiser son espace de travail et modifier des fichiers.",
                lessons: [
                    {
                        id: "termux-001-l13",
                        title: "Organiser ses projets dans Termux",
                        duration: "35 min",
                        type: "pratique"
                    },
                    {
                        id: "termux-001-l14",
                        title: "Créer et modifier un fichier texte",
                        duration: "45 min",
                        type: "pratique"
                    },
                    {
                        id: "termux-001-l15",
                        title: "Découvrir les éditeurs de texte",
                        duration: "40 min",
                        type: "theorie_pratique"
                    }
                ]
            },

            {
                id: "termux-001-m06",
                title: "Premier mini-projet et évaluation",
                description: "Mettre en pratique les connaissances acquises.",
                lessons: [
                    {
                        id: "termux-001-l16",
                        title: "Préparer son espace de travail",
                        duration: "30 min",
                        type: "projet"
                    },
                    {
                        id: "termux-001-l17",
                        title: "Réaliser son premier mini-projet",
                        duration: "60 min",
                        type: "projet"
                    },
                    {
                        id: "termux-001-l18",
                        title: "Évaluation des connaissances",
                        duration: "45 min",
                        type: "evaluation"
                    }
                ]
            }
        ]
    }
];


/* Récupérer toutes les formations */

function getAllCourses() {
    return courses;
}


/* Rechercher une formation par son identifiant */

function getCourseById(id) {
    return courses.find(course => course.id === id) || null;
}


/* Rechercher une formation par son slug */

function getCourseBySlug(slug) {
    return courses.find(course => course.slug === slug) || null;
}


/* Récupérer les formations d'une catégorie */

function getCoursesByCategory(categorySlug) {
    return courses.filter(
        course => course.categorySlug === categorySlug
    );
}


/* Compter les formations d'une catégorie */

function getCoursesCount(categorySlug) {
    return getCoursesByCategory(categorySlug).length;
}


/* Export pour le navigateur */

if (typeof window !== "undefined") {
    window.courses = courses;
    window.getAllCourses = getAllCourses;
    window.getCourseById = getCourseById;
    window.getCourseBySlug = getCourseBySlug;
    window.getCoursesByCategory = getCoursesByCategory;
    window.getCoursesCount = getCoursesCount;
}


/* Export compatible Node.js */

if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        courses,
        getAllCourses,
        getCourseById,
        getCourseBySlug,
        getCoursesByCategory,
        getCoursesCount
    };
      }
          
