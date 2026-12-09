"use strict";

/* =========================================
   TERMUX ACADEMY SCHOOL
   Fichier : data/lessons.js
   Contenu pédagogique des leçons
========================================= */

const lessons = [
    {
        id: "termux-001-l01",
        courseSlug: "maitriser-termux-debutant",
        title: "Qu'est-ce que Termux ?",
        duration: "30 minutes",

        introduction:
            "Bienvenue dans cette première leçon. Tu vas découvrir Termux, comprendre son utilité et apprendre pourquoi cet outil est important pour programmer et travailler dans un environnement Linux depuis Android.",

        objectives: [
            "Définir Termux avec des mots simples.",
            "Comprendre le rôle d'un terminal.",
            "Découvrir les possibilités offertes par Termux.",
            "Identifier les domaines dans lesquels Termux est utilisé.",
            "Comprendre les précautions à prendre lors de son utilisation."
        ],

        sections: [
            {
                heading: "1. Définition de Termux",
                paragraphs: [
                    "Termux est une application Android qui fournit un environnement de terminal Linux. Elle permet d'exécuter des commandes et d'utiliser de nombreux outils informatiques directement depuis un téléphone.",
                    "Contrairement à une application Android classique, Termux permet de travailler avec des commandes textuelles pour contrôler différentes opérations."
                ],
                bullets: [
                    "Exécuter des commandes Linux.",
                    "Installer des outils informatiques.",
                    "Écrire et exécuter des programmes.",
                    "Apprendre la programmation.",
                    "Créer des scripts et des projets."
                ]
            },
            {
                heading: "2. Qu'est-ce qu'un terminal ?",
                paragraphs: [
                    "Un terminal est une interface qui permet de communiquer avec un système informatique en écrivant des commandes.",
                    "Au lieu de cliquer uniquement sur des boutons, tu écris une instruction. Le système interprète cette instruction et exécute l'action demandée."
                ],
                code: {
                    label: "Exemple de commande",
                    content: "echo Bonjour Termux",
                    explanation:
                        "Cette commande demande au terminal d'afficher le texte Bonjour Termux."
                }
            },
            {
                heading: "3. À quoi sert Termux ?",
                paragraphs: [
                    "Termux peut être utilisé pour apprendre plusieurs disciplines informatiques. Il constitue un environnement pratique pour expérimenter et développer des compétences."
                ],
                bullets: [
                    "Programmation : Python, Bash et d'autres langages.",
                    "Administration système : commandes et gestion des fichiers.",
                    "Développement : création de scripts et de petits projets.",
                    "Cybersécurité : apprentissage des outils et des concepts dans un cadre légal.",
                    "Automatisation : exécution de tâches répétitives."
                ]
            },
            {
                heading: "4. Termux transforme-t-il Android en ordinateur Linux ?",
                paragraphs: [
                    "Termux fournit un environnement Linux en espace utilisateur. Il ne transforme pas complètement Android en une distribution Linux classique et ne donne pas automatiquement accès à toutes les fonctions du système.",
                    "Certaines opérations restent limitées par les permissions et les protections d'Android."
                ]
            },
            {
                heading: "5. Les bonnes pratiques",
                paragraphs: [
                    "Il faut télécharger Termux depuis une source fiable, comprendre les commandes avant de les exécuter et éviter les scripts inconnus.",
                    "En cybersécurité, utilise les outils uniquement sur tes propres appareils ou avec une autorisation explicite."
                ]
            }
        ],

        practicalWork: {
            title: "Mission pratique : découvrir le terminal",
            instructions: [
                "Ouvre Termux sur ton téléphone Android.",
                "Attends l'apparition de l'invite de commande.",
                "Saisis la commande : echo Bonjour Termux",
                "Appuie sur Entrée.",
                "Observe le texte affiché.",
                "Essaie ensuite : pwd",
                "Observe le résultat de cette deuxième commande."
            ],
            expectedResult:
                "Tu dois voir le message Bonjour Termux, puis un chemin de dossier affiché par la commande pwd."
        },

        keyPoints: [
            "Termux est un environnement de terminal Linux pour Android.",
            "Le terminal permet de communiquer avec le système grâce aux commandes.",
            "Termux peut servir à programmer et à apprendre Linux.",
            "Les commandes doivent être utilisées avec prudence.",
            "Les activités de cybersécurité doivent rester légales et autorisées."
        ],

        evaluation: [
            {
                question: "Qu'est-ce que Termux ?",
                options: [
                    "Un environnement de terminal Linux pour Android",
                    "Un réseau social",
                    "Un jeu vidéo",
                    "Un navigateur Internet"
                ],
                answer: 0,
                explanation:
                    "Termux fournit un environnement de terminal Linux sur Android."
            },
            {
                question: "À quoi sert principalement un terminal ?",
                options: [
                    "À regarder des vidéos",
                    "À exécuter des commandes",
                    "À prendre des photos",
                    "À envoyer uniquement des messages"
                ],
                answer: 1,
                explanation:
                    "Le terminal permet d'envoyer des instructions au système."
            },
            {
                question: "Quelle commande affiche un texte dans Termux ?",
                options: [
                    "photo",
                    "video",
                    "echo",
                    "camera"
                ],
                answer: 2,
                explanation:
                    "La commande echo affiche le texte fourni."
            },
            {
                question: "Termux permet-il d'apprendre Python ?",
                options: [
                    "Non, jamais",
                    "Oui",
                    "Uniquement sur ordinateur",
                    "Seulement sans Internet"
                ],
                answer: 1,
                explanation:
                    "Python peut être installé et utilisé dans Termux."
            },
            {
                question: "Quelle est une bonne pratique en cybersécurité ?",
                options: [
                    "Tester les appareils des autres sans autorisation",
                    "Exécuter tous les scripts inconnus",
                    "Utiliser les outils uniquement dans un cadre autorisé",
                    "Partager ses mots de passe"
                ],
                answer: 2,
                explanation:
                    "Les tests doivent être réalisés sur ses propres systèmes ou avec une autorisation."
            }
        ]
    },

    {
        id: "termux-001-l02",
        courseSlug: "maitriser-termux-debutant",
        title: "Découvrir le terminal et les commandes",
        duration: "40 minutes",

        introduction:
            "Dans cette leçon, tu vas apprendre à reconnaître les éléments du terminal et à comprendre comment fonctionnent les commandes. Tu vas également découvrir plusieurs commandes simples que tu pourras utiliser quotidiennement dans Termux.",

        objectives: [
            "Reconnaître l'invite de commande.",
            "Comprendre la structure d'une commande.",
            "Utiliser les commandes pwd, ls et whoami.",
            "Afficher un message avec echo.",
            "Comprendre pourquoi les espaces et les majuscules sont importants."
        ],

        sections: [
            {
                heading: "1. Comprendre l'invite de commande",
                paragraphs: [
                    "Lorsque tu ouvres Termux, tu arrives sur une interface textuelle. Cette interface attend que tu saisisses une instruction.",
                    "Le curseur indique généralement l'endroit où tu peux écrire. Une fois ta commande saisie, appuie sur Entrée pour demander son exécution."
                ]
            },
            {
                heading: "2. Comprendre une commande",
                paragraphs: [
                    "Une commande est une instruction envoyée au système. Elle peut être composée d'un nom, d'options et d'arguments.",
                    "Le nom indique l'action à exécuter. Les options modifient parfois son comportement et les arguments précisent les éléments sur lesquels elle doit agir."
                ],
                code: {
                    label: "Exemple",
                    content: "echo Bonjour",
                    explanation:
                        "echo est le nom de la commande et Bonjour est le texte à afficher."
                }
            },
            {
                heading: "3. Découvrir quatre commandes essentielles",
                paragraphs: [
                    "Voici quatre commandes simples pour commencer à utiliser le terminal."
                ],
                bullets: [
                    "pwd : affiche le chemin du dossier dans lequel tu te trouves.",
                    "ls : affiche le contenu du dossier actuel.",
                    "whoami : affiche le nom de l'utilisateur courant.",
                    "echo : affiche un texte dans le terminal."
                ],
                code: {
                    label: "À essayer dans Termux",
                    content: "pwd\nls\nwhoami\necho Je commence à maîtriser Termux",
                    explanation:
                        "Saisis chaque commande séparément et appuie sur Entrée après chacune."
                }
            },
            {
                heading: "4. Les erreurs de saisie",
                paragraphs: [
                    "Le terminal exige une écriture précise. Une faute de frappe peut empêcher une commande de fonctionner.",
                    "Vérifie notamment l'orthographe de la commande, les espaces et les caractères utilisés. Les majuscules et les minuscules peuvent également faire une différence."
                ],
                bullets: [
                    "Ne supprime pas les espaces nécessaires.",
                    "Respecte l'orthographe des commandes.",
                    "Lis les messages d'erreur.",
                    "Ne copie pas une commande inconnue sans la comprendre."
                ]
            },
            {
                heading: "5. Pourquoi apprendre les commandes ?",
                paragraphs: [
                    "Les commandes constituent une base importante pour travailler avec Linux. Elles te permettront ensuite de gérer les fichiers, installer des logiciels, programmer et organiser tes projets.",
                    "La maîtrise du terminal vient progressivement avec la pratique."
                ]
            }
        ],

        practicalWork: {
            title: "Mission pratique : explorer ton terminal",
            instructions: [
                "Ouvre Termux sur ton téléphone Android.",
                "Saisis pwd puis appuie sur Entrée.",
                "Observe le chemin affiché.",
                "Saisis ls puis appuie sur Entrée.",
                "Observe les éléments affichés.",
                "Saisis whoami puis appuie sur Entrée.",
                "Termine avec echo Je progresse avec Termux."
            ],
            expectedResult:
                "Tu dois obtenir un chemin de dossier, éventuellement une liste de fichiers, un nom d'utilisateur et enfin ton message personnalisé."
        },

        keyPoints: [
            "Le terminal reçoit et exécute des commandes.",
            "Entrée permet de lancer la commande saisie.",
            "pwd affiche le dossier actuel.",
            "ls affiche le contenu du dossier.",
            "whoami affiche l'utilisateur courant.",
            "echo affiche un texte.",
            "Une commande doit être saisie correctement."
        ],

        evaluation: [
            {
                question: "Quelle commande affiche le dossier actuel ?",
                options: [
                    "ls",
                    "pwd",
                    "echo",
                    "whoami"
                ],
                answer: 1,
                explanation:
                    "pwd affiche le chemin du répertoire courant."
            },
            {
                question: "Quelle commande affiche les fichiers d'un dossier ?",
                options: [
                    "ls",
                    "pwd",
                    "whoami",
                    "print"
                ],
                answer: 0,
                explanation:
                    "ls liste le contenu du dossier actuel."
            },
            {
                question: "À quoi sert whoami ?",
                options: [
                    "À supprimer un fichier",
                    "À afficher l'utilisateur courant",
                    "À installer Python",
                    "À changer la couleur du terminal"
                ],
                answer: 1,
                explanation:
                    "whoami affiche le nom de l'utilisateur courant."
            },
            {
                question: "Quelle commande permet d'afficher un message ?",
                options: [
                    "pwd",
                    "ls",
                    "echo",
                    "cd"
                ],
                answer: 2,
                explanation:
                    "echo affiche le texte qui lui est transmis."
            },
            {
                question: "Que faut-il faire après avoir saisi une commande ?",
                options: [
                    "Fermer le téléphone",
                    "Appuyer sur Entrée",
                    "Désinstaller Termux",
                    "Effacer le clavier"
                ],
                answer: 1,
                explanation:
                    "Entrée permet de transmettre la commande au terminal."
            }
        ]
    }
];


/* =========================================
   FONCTIONS DE GESTION DES LEÇONS
========================================= */

function getAllLessons() {
    return lessons;
}

function getLessonById(id) {
    return lessons.find(lesson => lesson.id === id) || null;
}

function getLessonsByCourse(courseSlug) {
    return lessons.filter(
        lesson => lesson.courseSlug === courseSlug
    );
}

function getLessonsCount() {
    return lessons.length;
}


/* =========================================
   EXPORT POUR LE NAVIGATEUR
========================================= */

if (typeof window !== "undefined") {
    window.lessons = lessons;
    window.getAllLessons = getAllLessons;
    window.getLessonById = getLessonById;
    window.getLessonsByCourse = getLessonsByCourse;
    window.getLessonsCount = getLessonsCount;
}


/* =========================================
   EXPORT COMPATIBLE NODE.JS
========================================= */

if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        lessons,
        getAllLessons,
        getLessonById,
        getLessonsByCourse,
        getLessonsCount
    };
                    }
            
