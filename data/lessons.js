"use strict";

/*
=========================================
TERMUX ACADEMY SCHOOL
Fichier : data/lessons.js
Contenu pédagogique des leçons
=========================================
*/

const lessons = [
    {
        id: "termux-001-l01",
        courseSlug: "maitriser-termux-debutant",
        moduleId: "termux-001-m01",
        title: "Qu'est-ce que Termux ?",
        duration: "30 min",
        type: "theorie",

        introduction:
            "Bienvenue dans cette première leçon. Tu vas découvrir Termux, comprendre son fonctionnement et apprendre pourquoi cet outil est particulièrement intéressant pour travailler avec l'informatique directement depuis un téléphone Android.",

        objectives: [
            "Définir Termux avec des mots simples.",
            "Comprendre la différence entre une application classique et un terminal.",
            "Découvrir les possibilités offertes par Termux.",
            "Comprendre les notions de commande, paquet et répertoire.",
            "Identifier les précautions à prendre lorsqu'on utilise un terminal."
        ],

        sections: [
            {
                heading: "1. Définition de Termux",
                paragraphs: [
                    "Termux est une application Android qui fournit un environnement de terminal et un environnement Linux en espace utilisateur. Elle permet d'utiliser des outils informatiques et des commandes directement depuis un smartphone ou une tablette.",
                    "Contrairement à une application Android classique qui fonctionne principalement avec des boutons et des menus, Termux permet de communiquer avec le système à l'aide de commandes écrites.",
                    "Termux ne transforme pas ton téléphone en ordinateur Linux complet. Il fournit plutôt un environnement adapté à Android dans lequel tu peux installer et utiliser de nombreux outils."
                ]
            },
            {
                heading: "2. Qu'est-ce qu'un terminal ?",
                paragraphs: [
                    "Un terminal est une interface qui permet à un utilisateur de communiquer avec un système informatique en saisissant des instructions sous forme de texte.",
                    "Lorsque tu ouvres Termux, tu arrives dans une fenêtre où tu peux écrire une commande. Le système interprète cette commande et affiche un résultat.",
                    "Par exemple, tu peux demander au terminal d'afficher les fichiers d'un dossier, de créer un répertoire ou de lancer un programme."
                ],
                code: {
                    label: "Exemple de commande",
                    content: "pwd",
                    explanation: "Cette commande affiche le chemin du répertoire dans lequel tu te trouves actuellement."
                }
            },
            {
                heading: "3. À quoi sert Termux ?",
                paragraphs: [
                    "Termux peut être utilisé dans plusieurs domaines de l'informatique. Il constitue notamment un environnement d'apprentissage pratique pour les personnes qui souhaitent découvrir Linux, la programmation et l'administration système."
                ],
                bullets: [
                    "Linux : découvrir les commandes et les principes des systèmes de type Unix.",
                    "Programmation : écrire et exécuter des programmes en Python, C et dans d'autres langages compatibles.",
                    "Développement web : travailler avec certains outils de développement et tester des projets.",
                    "Réseaux : apprendre les bases des réseaux informatiques et utiliser des outils de diagnostic autorisés.",
                    "Automatisation : créer des scripts pour automatiser certaines tâches.",
                    "Cybersécurité : apprendre les fondamentaux de la sécurité informatique dans un cadre légal et contrôlé."
                ]
            },
            {
                heading: "4. Comment fonctionne Termux ?",
                paragraphs: [
                    "Termux fonctionne comme une application Android. Il utilise les ressources et les autorisations que le système Android lui accorde.",
                    "Il possède un environnement de fichiers propre et un gestionnaire de paquets qui permet d'installer des logiciels compatibles.",
                    "Un paquet est un ensemble de fichiers et de programmes installables. Le gestionnaire de paquets s'occupe de récupérer et d'installer ces outils ainsi que leurs dépendances.",
                    "Tu rencontreras notamment les commandes pkg et apt pour gérer les paquets."
                ],
                code: {
                    label: "Exemple de gestionnaire de paquets",
                    content: "pkg --help",
                    explanation: "Cette commande affiche l'aide du gestionnaire de paquets pkg. Elle permet de découvrir les opérations disponibles."
                }
            },
            {
                heading: "5. Termux nécessite-t-il le root ?",
                paragraphs: [
                    "Non. La plupart des utilisations courantes de Termux ne nécessitent pas que ton téléphone soit rooté.",
                    "Le root donne des privilèges très élevés sur Android. Termux peut déjà réaliser de nombreuses tâches sans ces privilèges.",
                    "Certaines opérations avancées restent toutefois limitées par les protections d'Android. Il ne faut jamais chercher à contourner ces protections sans comprendre les conséquences."
                ]
            },
            {
                heading: "6. Les notions essentielles à connaître",
                paragraphs: [
                    "Avant de continuer, retiens ces quelques notions. Elles reviendront régulièrement dans les prochaines leçons."
                ],
                bullets: [
                    "Commande : instruction écrite pour demander une opération au terminal.",
                    "Terminal : interface permettant de saisir des commandes.",
                    "Répertoire : autre nom utilisé pour désigner un dossier.",
                    "Fichier : élément qui contient des données, du texte ou du code.",
                    "Paquet : ensemble de fichiers installables correspondant à un logiciel ou un outil.",
                    "Script : fichier contenant des instructions que l'on peut exécuter."
                ]
            },
            {
                heading: "7. Sécurité et bonnes pratiques",
                paragraphs: [
                    "Un terminal est un outil puissant. Une commande mal comprise peut supprimer des fichiers, modifier des paramètres ou installer un logiciel indésirable.",
                    "Avant d'exécuter une commande trouvée sur Internet, cherche à comprendre ce qu'elle fait.",
                    "Télécharge Termux uniquement depuis ses sources officielles, notamment le dépôt F-Droid officiel ou les publications du projet Termux sur GitHub. Évite les sites inconnus qui proposent des APK modifiés.",
                    "N'exécute pas une commande simplement parce qu'une personne te l'a demandé. Vérifie son origine et ses conséquences."
                ],
                bullets: [
                    "Lis les commandes avant de les exécuter.",
                    "Ne partage jamais tes mots de passe ou clés privées.",
                    "Évite les scripts provenant de sources inconnues.",
                    "Fais des sauvegardes de tes fichiers importants.",
                    "Utilise les outils de cybersécurité uniquement sur des systèmes pour lesquels tu as une autorisation."
                ]
            }
        ],

        practicalWork: {
            title: "Première découverte de ton terminal",
            instructions: [
                "Ouvre Termux sur ton téléphone Android.",
                "Observe l'écran qui apparaît.",
                "Saisis la commande pwd.",
                "Appuie sur Entrée.",
                "Observe le chemin affiché par Termux."
            ],
            expectedResult:
                "Termux doit afficher le chemin du répertoire courant. Le résultat exact dépend de ton installation."
        },

        keyPoints: [
            "Termux est un environnement de terminal pour Android.",
            "Il permet d'utiliser des commandes et des outils informatiques.",
            "Il fonctionne sans root pour de nombreuses tâches.",
            "Les paquets permettent d'installer des logiciels compatibles.",
            "Il faut toujours comprendre une commande avant de l'exécuter."
        ],

        evaluation: [
            {
                question: "Qu'est-ce que Termux ?",
                options: [
                    "Un jeu Android",
                    "Un environnement de terminal pour Android",
                    "Un réseau social",
                    "Un système de paiement"
                ],
                answer: 1,
                explanation:
                    "Termux fournit un environnement de terminal et des outils compatibles avec Android."
            },
            {
                question: "À quoi sert principalement un terminal ?",
                options: [
                    "À regarder des vidéos",
                    "À communiquer avec un système à l'aide de commandes",
                    "À remplacer l'écran du téléphone",
                    "À augmenter automatiquement la mémoire"
                ],
                answer: 1,
                explanation:
                    "Le terminal permet de saisir des instructions textuelles et d'obtenir les résultats du système."
            },
            {
                question: "Faut-il obligatoirement rooter Android pour utiliser Termux ?",
                options: [
                    "Oui, toujours",
                    "Non, pas pour les usages courants",
                    "Oui, avant chaque commande",
                    "Seulement pour ouvrir l'application"
                ],
                answer: 1,
                explanation:
                    "La majorité des usages courants de Termux fonctionne sans accès root."
            },
            {
                question: "Que désigne un paquet dans Termux ?",
                options: [
                    "Un ensemble de fichiers installables",
                    "Un message téléphonique",
                    "Une photo",
                    "Un dossier de musique"
                ],
                answer: 0,
                explanation:
                    "Un paquet contient les fichiers nécessaires à l'installation d'un logiciel ou d'un outil."
            },
            {
                question: "Quelle commande affiche le répertoire courant ?",
                options: [
                    "hello",
                    "pwd",
                    "photo",
                    "screen"
                ],
                answer: 1,
                explanation:
                    "pwd affiche le chemin du répertoire courant."
            }
        ]
    }
];


/* Récupérer toutes les leçons */

function getAllLessons() {
    return lessons;
}


/* Rechercher une leçon par identifiant */

function getLessonById(id) {
    return lessons.find(lesson => lesson.id === id) || null;
}


/* Récupérer les leçons d'une formation */

function getLessonsByCourse(courseSlug) {
    return lessons.filter(
        lesson => lesson.courseSlug === courseSlug
    );
}


/* Export pour le navigateur */

if (typeof window !== "undefined") {
    window.lessons = lessons;
    window.getAllLessons = getAllLessons;
    window.getLessonById = getLessonById;
    window.getLessonsByCourse = getLessonsByCourse;
}


/* Export compatible Node.js */

if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        lessons,
        getAllLessons,
        getLessonById,
        getLessonsByCourse
    };
          }
              
