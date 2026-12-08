/* =========================================
   TERMUX ACADEMY SCHOOL
   Fichier : data/categories.js
   Catalogue officiel des 30 catégories
========================================= */

"use strict";

const categories = [
    {
        id: 1,
        slug: "termux-android",
        title: "Termux et environnement Android",
        description: "Découvrir Termux et transformer Android en environnement de développement.",
        level: "Débutant",
        icon: "terminal"
    },
    {
        id: 2,
        slug: "linux-administration",
        title: "Linux et administration système",
        description: "Maîtriser Linux, les utilisateurs, les permissions et l'administration système.",
        level: "Débutant à avancé",
        icon: "server"
    },
    {
        id: 3,
        slug: "shell-bash",
        title: "Shell, Bash et automatisation",
        description: "Apprendre les commandes, scripts Bash et automatisations.",
        level: "Débutant à avancé",
        icon: "code"
    },
    {
        id: 4,
        slug: "reseaux-informatiques",
        title: "Réseaux informatiques",
        description: "Comprendre Internet, les protocoles, les adresses IP et les réseaux.",
        level: "Débutant à avancé",
        icon: "network"
    },
    {
        id: 5,
        slug: "systemes-exploitation",
        title: "Systèmes d’exploitation",
        description: "Étudier le fonctionnement des systèmes informatiques.",
        level: "Débutant à avancé",
        icon: "monitor"
    },
    {
        id: 6,
        slug: "python",
        title: "Programmation Python",
        description: "Apprendre Python et développer des programmes et applications.",
        level: "Débutant à avancé",
        icon: "code"
    },
    {
        id: 7,
        slug: "javascript",
        title: "Programmation JavaScript",
        description: "Créer des applications interactives avec JavaScript.",
        level: "Débutant à avancé",
        icon: "braces"
    },
    {
        id: 8,
        slug: "html-css",
        title: "HTML et CSS",
        description: "Construire et styliser des pages web modernes.",
        level: "Débutant",
        icon: "palette"
    },
    {
        id: 9,
        slug: "frontend",
        title: "Développement Web Front-end",
        description: "Créer des interfaces web modernes, rapides et responsives.",
        level: "Débutant à avancé",
        icon: "layout"
    },
    {
        id: 10,
        slug: "backend",
        title: "Développement Web Back-end",
        description: "Développer les serveurs, les applications et la logique métier.",
        level: "Intermédiaire à avancé",
        icon: "database"
    },
    {
        id: 11,
        slug: "bases-donnees-sql",
        title: "Bases de données et SQL",
        description: "Concevoir, organiser et interroger des bases de données.",
        level: "Débutant à avancé",
        icon: "database"
    },
    {
        id: 12,
        slug: "api-integration",
        title: "API et intégration de services",
        description: "Créer et utiliser des API pour connecter différentes applications.",
        level: "Intermédiaire à avancé",
        icon: "plug"
    },
    {
        id: 13,
        slug: "git-versions",
        title: "Git et gestion de versions",
        description: "Gérer les projets, les versions et le travail collaboratif.",
        level: "Débutant à avancé",
        icon: "git-branch"
    },
    {
        id: 14,
        slug: "algorithmique",
        title: "Algorithmique et structures de données",
        description: "Développer la logique et résoudre des problèmes informatiques.",
        level: "Débutant à avancé",
        icon: "brain"
    },
    {
        id: 15,
        slug: "developpement-logiciel",
        title: "Développement logiciel",
        description: "Concevoir, développer, tester et maintenir des logiciels.",
        level: "Intermédiaire à avancé",
        icon: "laptop"
    },
    {
        id: 16,
        slug: "cybersecurite",
        title: "Fondamentaux de la cybersécurité",
        description: "Comprendre les menaces et protéger les systèmes informatiques.",
        level: "Débutant à avancé",
        icon: "shield"
    },
    {
        id: 17,
        slug: "securite-linux",
        title: "Sécurité des systèmes Linux",
        description: "Sécuriser Linux, les comptes, les services et les permissions.",
        level: "Intermédiaire à avancé",
        icon: "lock"
    },
    {
        id: 18,
        slug: "pentest-ethique",
        title: "Tests d’intrusion éthiques",
        description: "Découvrir les méthodes de test de sécurité dans un cadre autorisé.",
        level: "Intermédiaire à avancé",
        icon: "bug"
    },
    {
        id: 19,
        slug: "securite-reseaux",
        title: "Sécurité des réseaux",
        description: "Analyser et protéger les infrastructures et communications réseau.",
        level: "Intermédiaire à avancé",
        icon: "shield-check"
    },
    {
        id: 20,
        slug: "cryptographie",
        title: "Cryptographie et protection des données",
        description: "Étudier le chiffrement, les clés et la confidentialité des données.",
        level: "Intermédiaire à avancé",
        icon: "key"
    },
    {
        id: 21,
        slug: "intelligence-artificielle",
        title: "Intelligence artificielle",
        description: "Comprendre et construire des solutions basées sur l’intelligence artificielle.",
        level: "Débutant à avancé",
        icon: "brain-circuit"
    },
    {
        id: 22,
        slug: "ia-generative",
        title: "IA générative et prompt engineering",
        description: "Utiliser les modèles génératifs et concevoir de bonnes instructions.",
        level: "Débutant à avancé",
        icon: "sparkles"
    },
    {
        id: 23,
        slug: "machine-learning-data",
        title: "Machine Learning et Data Science",
        description: "Analyser les données et entraîner des modèles d’apprentissage automatique.",
        level: "Intermédiaire à avancé",
        icon: "chart-no-axes-combined"
    },
    {
        id: 24,
        slug: "cloud-devops",
        title: "Cloud Computing et DevOps",
        description: "Déployer, automatiser et superviser des infrastructures cloud.",
        level: "Intermédiaire à avancé",
        icon: "cloud"
    },
    {
        id: 25,
        slug: "bots-automatisation",
        title: "Automatisation et création de bots",
        description: "Créer des bots et automatiser des tâches avec différents langages.",
        level: "Débutant à avancé",
        icon: "bot"
    },
    {
        id: 26,
        slug: "android-mobile",
        title: "Développement Android et applications mobiles",
        description: "Concevoir des applications pour smartphones et tablettes.",
        level: "Débutant à avancé",
        icon: "smartphone"
    },
    {
        id: 27,
        slug: "design-ui-ux",
        title: "Design UI/UX et conception numérique",
        description: "Créer des interfaces accessibles, intuitives et esthétiques.",
        level: "Débutant à avancé",
        icon: "figma"
    },
    {
        id: 28,
        slug: "marketing-numerique",
        title: "Communication digitale et marketing numérique",
        description: "Développer une présence numérique et des stratégies de communication.",
        level: "Débutant à avancé",
        icon: "megaphone"
    },
    {
        id: 29,
        slug: "bureautique-competences",
        title: "Bureautique et compétences numériques",
        description: "Maîtriser les outils numériques et les logiciels de productivité.",
        level: "Débutant à avancé",
        icon: "file-text"
    },
    {
        id: 30,
        slug: "gestion-projets",
        title: "Gestion de projets technologiques et entrepreneuriat numérique",
        description: "Organiser des projets technologiques et développer des activités numériques.",
        level: "Intermédiaire à avancé",
        icon: "rocket"
    }
];

// Récupérer toutes les catégories
function getAllCategories() {
    return categories;
}

// Récupérer une catégorie par son identifiant
function getCategoryById(id) {
    return categories.find(category => category.id === Number(id)) || null;
}

// Récupérer une catégorie par son identifiant URL
function getCategoryBySlug(slug) {
    return categories.find(category => category.slug === slug) || null;
}

// Rechercher des catégories
function searchCategories(query) {
    const search = String(query || "").trim().toLowerCase();

    if (!search) {
        return categories;
    }

    return categories.filter(category =>
        category.title.toLowerCase().includes(search) ||
        category.description.toLowerCase().includes(search)
    );
}

// Récupérer le nombre de catégories
function getCategoriesCount() {
    return categories.length;
}

// Export compatible navigateur et Node.js
if (typeof window !== "undefined") {
    window.categories = categories;
    window.getAllCategories = getAllCategories;
    window.getCategoryById = getCategoryById;
    window.getCategoryBySlug = getCategoryBySlug;
    window.searchCategories = searchCategories;
    window.getCategoriesCount = getCategoriesCount;
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        categories,
        getAllCategories,
        getCategoryById,
        getCategoryBySlug,
        searchCategories,
        getCategoriesCount
    };
      }
      
