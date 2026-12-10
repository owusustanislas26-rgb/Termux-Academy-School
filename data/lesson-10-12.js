
(function () {
    "use strict";

    const lessonsModule4 = [

        // =====================================================
        // LEÇON 10 : COMPRENDRE LES PAQUETS
        // =====================================================

        {
            id: "termux-001-l10",
            courseSlug: "maitriser-termux-debutant",
            title: "Comprendre les paquets",
            duration: "2 heures 30 minutes",

            introduction:
                "Bienvenue dans le module 4 de Termux Academy School. Jusqu'ici, tu as appris à découvrir Termux, à configurer ton environnement et à utiliser les commandes essentielles de Linux. Tu vas maintenant découvrir une notion indispensable : les paquets. Un paquet est un ensemble organisé de fichiers permettant d'installer un logiciel, une bibliothèque ou un outil informatique. Dans cette leçon, tu vas comprendre le fonctionnement des paquets, leur utilité, les dépôts logiciels, les dépendances, les versions et le gestionnaire de paquets APT utilisé dans Termux. Ces connaissances te permettront de préparer ton environnement pour la programmation, l'administration Linux et tes futurs projets.",

            objectives: [
                "Définir un paquet informatique.",
                "Comprendre le rôle d'un gestionnaire de paquets.",
                "Découvrir APT et son fonctionnement dans Termux.",
                "Comprendre la notion de dépôt logiciel.",
                "Faire la différence entre un paquet et un programme.",
                "Comprendre les dépendances logicielles.",
                "Identifier les informations d'un paquet.",
                "Reconnaître les bonnes pratiques de gestion des logiciels."
            ],

            sections: [
                {
                    heading: "1. Qu'est-ce qu'un paquet informatique ?",
                    paragraphs: [
                        "Un paquet informatique est un ensemble de fichiers regroupés et préparés pour faciliter l'installation, la mise à jour et la suppression d'un logiciel.",
                        "Un paquet peut contenir des programmes exécutables, des bibliothèques, des fichiers de configuration, de la documentation et des informations nécessaires à son installation.",
                        "Dans un système Linux, les logiciels sont souvent distribués sous forme de paquets. Cette méthode évite de devoir télécharger et installer manuellement chaque fichier d'un programme.",
                        "Dans Termux, tu peux installer de nombreux outils grâce au gestionnaire de paquets APT. Par exemple, Python, Git, Nano et plusieurs autres outils sont disponibles sous forme de paquets.",
                        "Il faut distinguer le paquet du programme. Le programme est le logiciel que tu souhaites utiliser. Le paquet est la manière organisée dont ses fichiers et ses informations sont distribués pour faciliter son installation."
                    ],
                    bullets: [
                        "Paquet : ensemble organisé de fichiers et de métadonnées destiné à l'installation d'un logiciel.",
                        "Programme : logiciel qui réalise une tâche informatique.",
                        "Bibliothèque : ensemble de fonctions ou de composants réutilisables par des programmes.",
                        "Métadonnées : informations décrivant un paquet, notamment son nom, sa version et ses dépendances.",
                        "Installation : opération qui rend un logiciel disponible dans l'environnement."
                    ]
                },
                {
                    heading: "2. Pourquoi utiliser des paquets ?",
                    paragraphs: [
                        "Imagine que tu souhaites installer un outil de programmation. Sans gestionnaire de paquets, tu devrais trouver les fichiers nécessaires, vérifier leur compatibilité, les télécharger, les placer au bon endroit et parfois configurer manuellement plusieurs composants.",
                        "Le système de paquets simplifie ce travail. Il permet de retrouver un logiciel dans un catalogue, de télécharger les fichiers nécessaires et de réaliser une installation organisée.",
                        "Les paquets facilitent également les mises à jour. Lorsqu'une nouvelle version est disponible dans les dépôts, le gestionnaire peut identifier les logiciels concernés et proposer leur actualisation.",
                        "Ils facilitent enfin la suppression des logiciels. Le gestionnaire connaît les fichiers associés au paquet et peut organiser leur retrait.",
                        "Pour un utilisateur de Termux, les paquets représentent donc une méthode pratique pour construire progressivement un environnement de travail."
                    ],
                    bullets: [
                        "Installer plus facilement des outils.",
                        "Gérer les versions des logiciels.",
                        "Résoudre certaines dépendances automatiquement.",
                        "Centraliser les installations.",
                        "Faciliter les mises à jour et les suppressions."
                    ]
                },
                {
                    heading: "3. Comprendre APT dans Termux",
                    paragraphs: [
                        "APT signifie Advanced Package Tool. C'est un système de gestion des paquets utilisé pour rechercher, installer, mettre à jour et supprimer des logiciels.",
                        "Dans Termux, APT permet de communiquer avec les dépôts logiciels configurés. Il récupère les informations des paquets, vérifie les dépendances et organise les opérations demandées.",
                        "APT utilise notamment les commandes apt update, apt upgrade, apt search, apt show, apt install et apt remove.",
                        "La commande apt n'est pas un logiciel que tu dois installer séparément dans une installation normale de Termux : elle fait partie de l'environnement de gestion des paquets.",
                        "Il existe également la commande pkg dans Termux. Elle constitue une interface simplifiée adaptée à cet environnement. Dans cette formation, tu rencontreras les deux commandes."
                    ],
                    code: {
                        label: "Découvrir APT et PKG",
                        content: "apt --version\npkg --version\napt --help\npkg --help",
                        explanation: "Ces commandes affichent les versions et les aides disponibles. Elles permettent de découvrir les outils sans installer ni supprimer de logiciel."
                    }
                },
                {
                    heading: "4. Qu'est-ce qu'un dépôt logiciel ?",
                    paragraphs: [
                        "Un dépôt logiciel, également appelé repository ou dépôt de paquets, est un espace organisé dans lequel sont publiées des informations et des archives de logiciels.",
                        "APT consulte ces dépôts pour connaître les paquets disponibles, leurs versions et leurs dépendances.",
                        "Lorsqu'un utilisateur demande l'installation d'un paquet, le gestionnaire recherche les informations nécessaires dans les dépôts configurés, puis télécharge les éléments requis.",
                        "Les dépôts permettent de centraliser la distribution des logiciels et de faciliter leur maintenance.",
                        "La fiabilité des dépôts est importante. Installer des logiciels depuis des sources inconnues peut exposer ton environnement à des fichiers modifiés ou dangereux. Il faut privilégier les dépôts officiels et les sources reconnues."
                    ],
                    code: {
                        label: "Actualiser les informations des dépôts",
                        content: "pkg update",
                        explanation: "Cette commande actualise les informations locales concernant les paquets disponibles. Elle ne signifie pas que tous les logiciels installés sont déjà mis à jour."
                    }
                },
                {
                    heading: "5. Comprendre les dépendances",
                    paragraphs: [
                        "Une dépendance est un composant dont un logiciel a besoin pour fonctionner correctement.",
                        "Certains programmes utilisent des bibliothèques, des outils ou d'autres composants déjà présents dans le système. Lorsqu'un paquet dépend d'un autre paquet, le gestionnaire doit tenir compte de cette relation.",
                        "Par exemple, un programme peut avoir besoin d'une bibliothèque particulière pour lire certains fichiers ou effectuer des calculs.",
                        "APT analyse les dépendances déclarées et peut proposer d'installer les composants nécessaires en même temps que le logiciel demandé.",
                        "Il ne faut pas supprimer au hasard les bibliothèques ou les paquets système. Une suppression mal réfléchie peut empêcher d'autres logiciels de fonctionner."
                    ],
                    bullets: [
                        "Dépendance directe : paquet dont un logiciel a directement besoin.",
                        "Dépendance indirecte : composant nécessaire à une autre dépendance.",
                        "Conflit : situation dans laquelle deux paquets ou versions ne peuvent pas coexister correctement.",
                        "Résolution des dépendances : processus qui détermine les composants nécessaires à une installation."
                    ]
                },
                {
                    heading: "6. Comprendre les versions des paquets",
                    paragraphs: [
                        "Un logiciel évolue au cours du temps. Les développeurs corrigent des erreurs, ajoutent des fonctionnalités et améliorent parfois la sécurité.",
                        "Chaque publication peut être associée à un numéro de version. Ce numéro permet de distinguer différentes éditions du même logiciel.",
                        "Une mise à jour peut apporter des corrections importantes, mais elle peut également modifier certaines fonctionnalités ou certains comportements.",
                        "Il est donc utile de connaître la version d'un outil avant de suivre une documentation ou d'exécuter une commande qui dépend d'une fonctionnalité précise.",
                        "Les versions disponibles dans les dépôts peuvent varier selon leur date de publication et leur configuration."
                    ],
                    code: {
                        label: "Consulter les informations d'un logiciel",
                        content: "apt show python",
                        explanation: "Cette commande demande à APT d'afficher les informations disponibles sur le paquet Python. Le paquet peut afficher une version différente selon les dépôts configurés."
                    }
                },
                {
                    heading: "7. Paquet, dépôt, gestionnaire et dépendance : ne pas confondre",
                    paragraphs: [
                        "Ces quatre notions sont liées, mais elles ne désignent pas la même chose.",
                        "Le paquet est l'unité organisée qui contient les éléments d'un logiciel. Le dépôt est l'endroit où les informations et les paquets sont publiés. Le gestionnaire est l'outil qui consulte les dépôts et réalise les opérations. La dépendance est un composant nécessaire au fonctionnement d'un autre logiciel.",
                        "Comprendre cette distinction permet de mieux interpréter les messages affichés pendant une installation.",
                        "Lorsqu'APT indique qu'il doit installer plusieurs paquets, cela peut signifier que le programme demandé nécessite plusieurs dépendances."
                    ]
                },
                {
                    heading: "8. Les bonnes pratiques de sécurité",
                    paragraphs: [
                        "Un environnement informatique doit être entretenu avec prudence. Ne copie pas systématiquement une commande trouvée sur Internet sans comprendre son objectif.",
                        "Privilégie les dépôts officiels et les documentations reconnues. Méfie-toi des scripts inconnus qui demandent d'exécuter plusieurs commandes sans explication.",
                        "Avant de confirmer une installation ou une suppression, lis la liste des opérations proposées par le gestionnaire.",
                        "Ne supprime pas des paquets importants simplement parce que leur nom te paraît inutile. Certains composants sont utilisés par d'autres programmes.",
                        "Enfin, garde ton environnement à jour et évite de mélanger des fichiers d'installation provenant de sources incompatibles."
                    ]
                },
                {
                    heading: "9. Erreurs fréquentes des débutants",
                    paragraphs: [
                        "Erreur : croire qu'un paquet est toujours un seul fichier exécutable. Un paquet peut contenir plusieurs fichiers et des informations supplémentaires.",
                        "Erreur : confondre apt update et apt upgrade. La première actualise les informations des dépôts ; la seconde met à niveau les paquets installés.",
                        "Erreur : installer un logiciel depuis une source inconnue. Vérifie toujours la provenance du logiciel.",
                        "Erreur : supprimer une dépendance sans vérifier ses conséquences. Examine les opérations proposées avant de confirmer.",
                        "Erreur : penser qu'une installation réussie garantit que le programme est correctement configuré. Il faut parfois effectuer des vérifications supplémentaires."
                    ]
                }
            ],

            practicalWork: {
                title: "Atelier : explorer le système de paquets de Termux",
                instructions: [
                    "Ouvre Termux.",
                    "Affiche la version d'APT avec apt --version.",
                    "Affiche la version de PKG avec pkg --version.",
                    "Consulte l'aide avec apt --help.",
                    "Actualise les informations des dépôts avec pkg update.",
                    "Affiche les informations du paquet Python avec apt show python.",
                    "Observe le nom, la version et les dépendances affichées.",
                    "Explique avec tes propres mots la différence entre un paquet et un dépôt.",
                    "Explique pourquoi un programme peut avoir besoin de dépendances.",
                    "Note trois bonnes pratiques de sécurité à respecter avant une installation."
                ],
                expectedResult:
                    "Tu dois être capable d'expliquer le rôle d'APT, de PKG, des paquets, des dépôts et des dépendances. Tu dois également savoir consulter les informations d'un paquet sans effectuer de suppression."
            },

            keyPoints: [
                "Un paquet regroupe les fichiers et les informations nécessaires à la distribution d'un logiciel.",
                "APT est un gestionnaire de paquets.",
                "PKG est une interface adaptée à Termux.",
                "Un dépôt contient les informations et les paquets disponibles.",
                "Une dépendance est un composant nécessaire à un logiciel.",
                "Une version permet d'identifier une édition d'un logiciel.",
                "apt update actualise les informations des dépôts.",
                "apt show affiche les informations d'un paquet.",
                "Il faut privilégier les sources fiables.",
                "Il faut examiner les opérations avant de confirmer une installation ou une suppression."
            ],

            evaluation: [
                {
                    question: "Qu'est-ce qu'un paquet informatique ?",
                    options: [
                        "Un ensemble organisé de fichiers destiné à distribuer un logiciel",
                        "Un dossier personnel Android",
                        "Une commande de navigation",
                        "Un câble de connexion"
                    ],
                    answer: 0,
                    explanation: "Un paquet regroupe les fichiers et les métadonnées nécessaires à la distribution d'un logiciel."
                },
                {
                    question: "Que signifie APT ?",
                    options: [
                        "Android Package Terminal",
                        "Advanced Package Tool",
                        "Application Programming Test",
                        "Automatic Personal Tool"
                    ],
                    answer: 1,
                    explanation: "APT signifie Advanced Package Tool. Il permet de gérer les paquets logiciels."
                },
                {
                    question: "Quel est le rôle principal d'un dépôt logiciel ?",
                    options: [
                        "Stocker uniquement les photos",
                        "Contenir les informations et les paquets logiciels disponibles",
                        "Remplacer Android",
                        "Créer automatiquement des comptes"
                    ],
                    answer: 1,
                    explanation: "Le dépôt centralise les informations et les archives des paquets proposés."
                },
                {
                    question: "Qu'est-ce qu'une dépendance ?",
                    options: [
                        "Un fichier image",
                        "Un composant nécessaire au fonctionnement d'un logiciel",
                        "Un dossier caché",
                        "Une commande de suppression"
                    ],
                    answer: 1,
                    explanation: "Une dépendance est un composant dont un logiciel a besoin pour fonctionner."
                },
                {
                    question: "Que fait principalement apt update ?",
                    options: [
                        "Supprimer tous les logiciels",
                        "Actualiser les informations des dépôts",
                        "Créer un utilisateur",
                        "Éteindre Termux"
                    ],
                    answer: 1,
                    explanation: "apt update actualise les listes locales des paquets disponibles."
                },
                {
                    question: "Quelle commande affiche les informations d'un paquet ?",
                    options: [
                        "apt show",
                        "cd show",
                        "mkdir show",
                        "touch show"
                    ],
                    answer: 0,
                    explanation: "apt show affiche les informations disponibles sur un paquet."
                },
                {
                    question: "Pourquoi faut-il vérifier les sources d'un logiciel ?",
                    options: [
                        "Pour augmenter la taille des fichiers",
                        "Pour réduire les risques de logiciels modifiés ou dangereux",
                        "Pour supprimer les dépendances",
                        "Pour désactiver Android"
                    ],
                    answer: 1,
                    explanation: "Les sources fiables réduisent les risques liés aux paquets malveillants ou modifiés."
                },
                {
                    question: "Quelle affirmation est correcte ?",
                    options: [
                        "Un paquet et un dépôt désignent la même chose",
                        "Un dépôt est un endroit où des paquets sont publiés",
                        "APT est un système de fichiers",
                        "Une dépendance est toujours une image"
                    ],
                    
