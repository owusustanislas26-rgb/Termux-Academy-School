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
                    answer: 1,
                    explanation: "Le dépôt héberge les informations et les paquets ; le paquet est l'unité distribuée."
                },
                {
                    question: "Pourquoi consulter les versions des logiciels ?",
                    options: [
                        "Pour connaître l'édition installée ou disponible",
                        "Pour modifier la luminosité",
                        "Pour supprimer les dossiers",
                        "Pour désactiver le réseau"
                    ],
                    answer: 0,
                    explanation: "La version permet d'identifier une édition et de vérifier sa compatibilité avec une documentation."
                },
                {
                    question: "Que faut-il faire avant de confirmer une suppression de paquets ?",
                    options: [
                        "Confirmer sans lire",
                        "Examiner la liste des paquets concernés et les conséquences possibles",
                        "Supprimer tous les fichiers personnels",
                        "Fermer immédiatement Termux"
                    ],
                    answer: 1,
                    explanation: "Il faut vérifier les opérations proposées afin d'éviter de supprimer des composants importants."
                }
            ]
        },

        // =====================================================
        // LEÇON 11 : RECHERCHER ET INSTALLER UN PAQUET
        // =====================================================

        {
            id: "termux-001-l11",
            courseSlug: "maitriser-termux-debutant",
            title: "Rechercher et installer un paquet",
            duration: "3 heures",

            introduction:
                "Dans cette leçon, tu vas apprendre à rechercher et à installer des outils dans Termux. Savoir installer un logiciel est une compétence fondamentale pour construire un environnement de programmation. Tu découvriras comment rechercher un paquet, consulter sa description, vérifier les informations disponibles, lancer une installation, comprendre les messages affichés et tester le logiciel après son installation. Nous utiliserons des outils adaptés à un environnement débutant, notamment Nano, Git et Python. Toutes les manipulations seront progressives et tu apprendras à contrôler chaque opération avant de la confirmer.",

            objectives: [
                "Rechercher un paquet avec APT et PKG.",
                "Consulter la description et la version d'un paquet.",
                "Comprendre la syntaxe d'une commande d'installation.",
                "Installer un logiciel depuis les dépôts configurés.",
                "Vérifier qu'un logiciel est correctement installé.",
                "Comprendre les messages et erreurs d'installation.",
                "Installer des outils utiles à la programmation.",
                "Respecter les règles de sécurité lors des installations."
            ],

            sections: [
                {
                    heading: "1. Pourquoi apprendre à installer des paquets ?",
                    paragraphs: [
                        "Termux fournit un environnement de base, mais tu auras besoin d'outils supplémentaires pour réaliser des projets plus avancés.",
                        "Un développeur peut avoir besoin d'un interpréteur Python, d'un éditeur de texte, d'un système de gestion de versions ou d'autres utilitaires.",
                        "L'installation de paquets permet d'ajouter ces outils à ton environnement sans devoir chercher manuellement chaque fichier.",
                        "Dans cette leçon, tu vas apprendre une méthode générale qui pourra être réutilisée lorsque tu découvriras de nouveaux outils."
                    ]
                },
                {
                    heading: "2. Actualiser les informations des dépôts avant une recherche",
                    paragraphs: [
                        "Avant de rechercher ou d'installer un logiciel, il est recommandé d'actualiser les informations des dépôts.",
                        "Cette opération permet à Termux de connaître les versions et les paquets récemment publiés dans les sources configurées.",
                        "Il faut comprendre que l'actualisation des informations n'est pas identique à la mise à niveau des logiciels déjà installés.",
                        "La commande pkg update est une interface pratique pour effectuer cette actualisation."
                    ],
                    code: {
                        label: "Actualiser les dépôts",
                        content: "pkg update",
                        explanation: "Lance cette commande et lis les messages affichés. Si Termux demande une confirmation, examine l'opération proposée avant de répondre."
                    }
                },
                {
                    heading: "3. Rechercher un paquet avec apt search",
                    paragraphs: [
                        "La commande apt search permet de rechercher des paquets dont le nom ou la description correspond à un terme.",
                        "Elle est utile lorsque tu connais le nom approximatif d'un outil ou lorsque tu souhaites découvrir les paquets associés à un domaine.",
                        "La recherche peut retourner plusieurs résultats. Il faut donc lire les noms et les descriptions avant de choisir un paquet.",
                        "Une recherche ne signifie pas que le logiciel est installé. Elle indique seulement que des résultats correspondants sont disponibles dans les informations des dépôts."
                    ],
                    code: {
                        label: "Rechercher des outils",
                        content: "apt search python\napt search git\napt search nano",
                        explanation: "Ces commandes recherchent les paquets associés à Python, Git et Nano. Les résultats exacts peuvent varier selon les dépôts."
                    }
                },
                {
                    heading: "4. Consulter les informations avant l'installation",
                    paragraphs: [
                        "Avant d'installer un paquet, il est préférable de consulter sa description et les informations disponibles.",
                        "La commande apt show permet d'obtenir des détails comme la version, la description et certaines dépendances.",
                        "Cette vérification évite de choisir un paquet uniquement sur la base de son nom.",
                        "Il est également utile de vérifier que le nom du paquet correspond bien au logiciel recherché et qu'il provient d'un dépôt fiable."
                    ],
                    code: {
                        label: "Examiner un paquet",
                        content: "apt show python\napt show git\napt show nano",
                        explanation: "Observe les informations retournées. Tu peux notamment identifier la description et la version proposée."
                    }
                },
                {
                    heading: "5. Syntaxe de la commande d'installation",
                    paragraphs: [
                        "La syntaxe générale d'installation avec APT est apt install nom_du_paquet.",
                        "Avec l'interface Termux, tu peux aussi utiliser pkg install nom_du_paquet.",
                        "Le nom_du_paquet doit être remplacé par le nom exact du logiciel que tu souhaites installer.",
                        "Après avoir lancé la commande, le gestionnaire peut afficher la liste des paquets à installer et la quantité de données à télécharger.",
                        "Lis toujours le résumé avant de confirmer. Si tu ne comprends pas une opération proposée, arrête-toi et demande une explication."
                    ],
                    code: {
                        label: "Syntaxe générale",
                        content: "pkg install nom_du_paquet",
                        explanation: "Cette ligne est un modèle. Ne la copie pas telle quelle : remplace nom_du_paquet par un véritable nom de paquet."
                    }
                },
                {
                    heading: "6. Installer Nano, un éditeur de texte",
                    paragraphs: [
                        "Nano est un éditeur de texte utilisable directement dans le terminal.",
                        "Il permet de créer et de modifier des fichiers de configuration, des notes et des fichiers de code.",
                        "Un éditeur de texte est particulièrement utile lorsque tu travailles sur des projets Python, HTML ou JavaScript dans Termux.",
                        "Nano est un outil adapté aux débutants, car ses principales commandes sont indiquées dans son interface."
                    ],
                    code: {
                        label: "Installer et tester Nano",
                        content: "pkg install nano\nnano --version",
                        explanation: "La première commande installe Nano. La seconde affiche sa version si l'installation s'est correctement déroulée."
                    }
                },
                {
                    heading: "7. Installer Git",
                    paragraphs: [
                        "Git est un système de gestion de versions. Il permet de suivre les modifications d'un projet, de conserver un historique et de collaborer avec d'autres développeurs.",
                        "Git est largement utilisé dans les projets de programmation et les plateformes d'hébergement de code.",
                        "Dans Termux, il peut être installé depuis les dépôts configurés.",
                        "Après l'installation, la commande git --version permet de vérifier que l'outil est accessible."
                    ],
                    code: {
                        label: "Installer Git",
                        content: "pkg install git\ngit --version",
                        explanation: "Installe Git puis affiche sa version. Si une version est affichée, la commande git est disponible."
                    }
                },
                {
                    heading: "8. Installer Python",
                    paragraphs: [
                        "Python est un langage de programmation polyvalent utilisé dans l'automatisation, le développement web, l'analyse de données et l'intelligence artificielle.",
                        "Dans Termux, le paquet Python permet d'obtenir un interpréteur afin d'exécuter des programmes Python.",
                        "Une fois l'installation terminée, la commande python --version permet de vérifier la version disponible.",
                        "Tu peux ensuite lancer l'interpréteur interactif avec python. Pour le quitter, utilise exit() ou le raccourci Ctrl+D lorsque celui-ci est disponible.",
                        "L'installation de Python ne signifie pas que toutes les bibliothèques Python sont déjà installées. Certaines bibliothèques s'ajoutent séparément selon les besoins du projet."
                    ],
                    code: {
                        label: "Installer et vérifier Python",
                        content: "pkg install python\npython --version\npython",
                        explanation: "Installe Python, vérifie sa version puis ouvre l'interpréteur interactif. Dans l'interpréteur, essaie print(\"Bonjour Termux\") puis quitte avec exit()."
                    }
                },
                {
                    heading: "9. Comprendre les confirmations d'installation",
                    paragraphs: [
                        "Lorsqu'un paquet est installé, le gestionnaire peut afficher plusieurs informations : les paquets supplémentaires nécessaires, l'espace disque utilisé, la taille des téléchargements et une demande de confirmation.",
                        "Ces informations ne doivent pas être ignorées. Elles permettent de savoir ce qui va être modifié dans ton environnement.",
                        "La lettre Y ou la réponse yes peut être demandée pour confirmer une opération, selon le message affiché.",
                        "Si tu n'es pas certain de l'opération, ne confirme pas immédiatement. Lis le résumé et demande une explication."
                    ]
                },
                {
                    heading: "10. Vérifier une installation",
                    paragraphs: [
                        "Après une installation, il faut vérifier que le logiciel est réellement disponible.",
                        "La première méthode consiste à afficher sa version lorsque le programme propose une option --version ou -v.",
                        "La commande command -v nom permet également de rechercher le chemin de la commande dans les emplacements connus du shell.",
                        "Une installation peut réussir alors que le logiciel nécessite encore une configuration. La vérification doit donc être adaptée à l'outil installé."
                    ],
                    code: {
                        label: "Vérifier plusieurs outils",
                        content: "command -v nano\ncommand -v git\ncommand -v python\nnano --version\ngit --version\npython --version",
                        explanation: "command -v indique si une commande est accessible. Les options de version permettent ensuite de vérifier que les outils répondent."
                    }
                },
                {
                    heading: "11. Comprendre les erreurs d'installation",
                    paragraphs: [
                        "Erreur : paquet introuvable. Actualise les dépôts avec pkg update, vérifie l'orthographe et consulte apt search.",
                        "Erreur : connexion impossible. Vérifie ta connexion Internet et réessaie lorsque le réseau fonctionne.",
                        "Erreur : téléchargement interrompu. Une connexion instable peut interrompre le transfert. Reprends l'opération après avoir vérifié le réseau.",
                        "Erreur : espace insuffisant. Vérifie l'espace libre de ton téléphone et évite d'installer des outils dont tu n'as pas besoin.",
                        "Erreur : commande introuvable après installation. Vérifie le nom exact de la commande, puis utilise command -v pour rechercher son emplacement.",
                        "Erreur : installation interrompue. Lis le message complet avant de recommencer. Ne supprime pas manuellement des fichiers système pour tenter de réparer le problème."
                    ],
                    code: {
                        label: "Vérifications de diagnostic",
                        content: "pkg update\ndf -h\ncommand -v python\ncommand -v git",
                        explanation: "Ces commandes actualisent les informations, affichent l'espace disponible et vérifient la présence de deux outils."
                    }
                },
                {
                    heading: "12. Bonnes pratiques pour un environnement propre",
                    paragraphs: [
                        "Installe uniquement les outils dont tu as réellement besoin. Un grand nombre de paquets inutilisés peut consommer de l'espace et compliquer la maintenance.",
                        "Privilégie les dépôts officiels et les documentations fiables.",
                        "Vérifie le nom du paquet avant de lancer une installation.",
                        "Lis les messages du gestionnaire et conserve une connexion stable pendant les téléchargements.",
                        "Après une installation, teste le logiciel avant de l'utiliser dans un projet important.",
                        "Enfin, évite de copier des commandes contenant des opérations destructrices sans comprendre leurs effets."
                    ]
                }
            ],

            practicalWork: {
                title: "Mini-projet : préparer un environnement de programmation",
                instructions: [
                    "Ouvre Termux et vérifie que ta connexion Internet fonctionne.",
                    "Actualise les informations des dépôts avec pkg update.",
                    "Recherche Python avec apt search python.",
                    "Consulte ses informations avec apt show python.",
                    "Installe Python avec pkg install python.",
                    "Vérifie Python avec python --version.",
                    "Recherche Nano avec apt search nano.",
                    "Installe Nano avec pkg install nano.",
                    "Vérifie Nano avec nano --version.",
                    "Recherche Git avec apt search git.",
                    "Installe Git avec pkg install git.",
                    "Vérifie Git avec git --version.",
                    "Utilise command -v python, command -v nano et command -v git.",
                    "Explique le rôle de chacun des trois outils installés.",
                    "Note les éventuelles difficultés rencontrées et les solutions utilisées."
                ],
                expectedResult:
                    "Ton environnement doit disposer de Python, Nano et Git si ton espace de stockage le permet. Tu dois savoir rechercher un paquet, consulter ses informations, l'installer et vérifier son fonctionnement."
            },

            keyPoints: [
                "apt search permet de rechercher des paquets.",
                "apt show affiche les informations d'un paquet.",
                "pkg install installe un paquet.",
                "pkg update actualise les informations des dépôts.",
                "Nano est un éditeur de texte.",
                "Git est un système de gestion de versions.",
                "Python est un langage de programmation.",
                "command -v vérifie si une commande est accessible.",
                "Une installation doit être vérifiée après son exécution.",
                "Il faut lire les messages avant de confirmer une opération."
            ],

            evaluation: [
                {
                    question: "Quelle commande permet de rechercher un paquet ?",
                    options: ["apt search", "mkdir", "pwd", "touch"],
                    answer: 0,
                    explanation: "apt search recherche les paquets correspondant au terme indiqué."
                },
                {
                    question: "Quelle commande affiche les informations d'un paquet ?",
                    options: ["apt show", "cd show", "rm show", "echo show"],
                    answer: 0,
                    explanation: "apt show présente les informations disponibles sur un paquet."
                },
                {
                    question: "Quelle commande permet d'installer Nano dans Termux ?",
                    options: ["pkg install nano", "nano remove", "cd nano", "mkdir nano"],
                    answer: 0,
                    explanation: "pkg install nano demande au gestionnaire d'installer le paquet Nano."
                },
                {
                    question: "Quel est le rôle principal de Nano ?",
                    options: [
                        "Gérer les connexions Wi-Fi",
                        "Modifier des fichiers texte",
                        "Remplacer Linux",
                        "Supprimer les dépôts"
                    ],
                    answer: 1,
                    explanation: "Nano est un éditeur de texte utilisable directement dans le terminal."
                },
                {
                    question: "À quoi sert Git ?",
                    options: [
                        "À gérer les versions d'un projet",
                        "À nettoyer l'écran",
                        "À modifier la luminosité",
                        "À remplacer Python"
                    ],
                    answer: 0,
                    explanation: "Git permet de suivre l'historique et les modifications des fichiers d'un projet."
                },
                {
                    question: "Quelle commande permet de vérifier la version de Python ?",
                    options: [
                        "python --version",
                        "python --delete",
                        "apt remove python",
                        "pwd python"
                    ],
                    answer: 0,
                    explanation: "python --version affiche la version de l'interpréteur Python disponible."
                },
                {
                    question: "Que signifie un message indiquant qu'un paquet est introuvable ?",
                    options: [
                        "Le paquet a forcément été installé",
                        "Le gestionnaire ne trouve pas le paquet demandé dans les informations disponibles",
                        "Le téléphone est éteint",
                        "Le dossier personnel a été supprimé"
                    ],
                    answer: 1,
                    explanation: "Il faut vérifier le nom, actualiser les dépôts et consulter les résultats de recherche."
                },
                {
                    question: "À quoi sert command -v python ?",
                    options: [
                        "À supprimer Python",
                        "À rechercher la commande Python dans les emplacements connus du shell",
                        "À installer une nouvelle version",
                        "À créer un fichier Python"
                    ],
                    answer: 1,
                    explanation: "command -v indique si une commande est accessible et peut afficher son chemin."
                },
                {
                    question: "Que faut-il faire avant de confirmer une installation ?",
                    options: [
                        "Lire le résumé des opérations proposées",
                        "Supprimer les fichiers personnels",
                        "Fermer le téléphone",
                        "Ignorer tous les messages"
                    ],
                    answer: 0,
                    explanation: "Le résumé permet de comprendre les paquets ajoutés et l'espace nécessaire."
                },
                {
                    question: "Pourquoi vérifier un logiciel après son installation ?",
                    options: [
                        "Pour confirmer qu'il est accessible et répond correctement",
                        "Pour supprimer automatiquement ses dépendances",
                        "Pour désactiver Internet",
                        "Pour remplacer le système Android"
                    ],
                    answer: 0,
                    explanation: "La vérification permet de confirmer que la commande est disponible et que l'outil fonctionne."
                }
            ]
        },

        // =====================================================
        // LEÇON 12 : VÉRIFIER ET GÉRER LES INSTALLATIONS
        // =====================================================

        {
            id: "termux-001-l12",
            courseSlug: "maitriser-termux-debutant",
            title: "Vérifier et gérer les installations",
            duration: "2 heures 45 minutes",

            introduction:
                "Installer un logiciel est une première étape, mais savoir gérer les logiciels installés est tout aussi important. Un utilisateur sérieux doit pouvoir identifier les paquets présents, consulter leurs versions, vérifier les commandes disponibles, mettre à jour son environnement et supprimer proprement un logiciel devenu inutile. Dans cette leçon, tu vas apprendre à contrôler les installations avec APT et PKG, à comprendre les mises à jour, à examiner l'espace de stockage et à réaliser un entretien raisonnable de ton environnement Termux. Tu découvriras également les précautions à prendre avant une suppression ou une mise à niveau.",

            objectives: [
                "Afficher les informations des paquets installés.",
                "Vérifier la disponibilité des commandes.",
                "Comprendre la différence entre actualisation et mise à niveau.",
                "Mettre à jour les logiciels avec prudence.",
                "Identifier les logiciels devenus inutiles.",
                "Supprimer un paquet proprement.",
                "Comprendre les dépendances après une suppression.",
                "Contrôler l'espace de stockage disponible.",
                "Établir une routine simple de maintenance."
            ],

            sections: [
                {
                    heading: "1. Pourquoi gérer les logiciels installés ?",
                    paragraphs: [
                        "Au fil de ton apprentissage, tu vas installer plusieurs outils dans Termux. Certains seront indispensables à tes projets, d'autres seront utilisés seulement pendant une courte période.",
                        "Sans organisation, tu risques de ne plus savoir quels logiciels sont présents, quelles versions sont utilisées ou quels outils peuvent être supprimés.",
                        "La gestion des installations permet de garder un environnement compréhensible, fonctionnel et mieux entretenu.",
                        "Elle permet aussi de détecter certains problèmes, comme une commande devenue inaccessible ou un logiciel dont la version ne correspond plus à la documentation utilisée."
                    ]
                },
                {
                    heading: "2. Afficher les informations des paquets installés",
                    paragraphs: [
                        "APT permet de consulter des informations sur les paquets. La commande apt list --installed affiche une liste des paquets installés connus du gestionnaire.",
                        "Cette liste peut être longue. Il est donc utile de rechercher un nom précis lorsque tu souhaites contrôler un logiciel.",
                        "La commande dpkg -l permet également d'afficher les informations relatives aux paquets gérés par le système de paquets.",
                        "Ces commandes servent à examiner l'état des installations. Elles ne modifient pas les logiciels."
                    ],
                    code: {
                        label: "Consulter les paquets installés",
                        content: "apt list --installed\ndpkg -l",
                        explanation: "Les commandes affichent des listes pouvant être longues. Lis les premières informations et repère les noms de paquets."
                    }
                },
                {
                    heading: "3. Vérifier la présence d'un programme",
                    paragraphs: [
                        "Un paquet installé et une commande accessible sont deux notions liées, mais différentes.",
                        "Un paquet peut installer plusieurs commandes, ou un logiciel peut être lancé avec un nom différent de celui du paquet.",
                        "La commande command -v permet de vérifier si le shell reconnaît un nom de commande.",
                        "La commande type peut également donner des informations sur la manière dont le shell interprète un nom.",
                        "Si une commande n'est pas trouvée, vérifie son nom, l'installation du paquet et la documentation du logiciel."
                    ],
                    code: {
                        label: "Vérifier les commandes",
                        content: "command -v python\ncommand -v git\ncommand -v nano\ntype python\ntype git",
                        explanation: "Ces commandes recherchent les outils dans l'environnement du shell et affichent des informations sur leur disponibilité."
                    }
                },
                {
                    heading: "4. Comprendre apt update et apt upgrade",
                    paragraphs: [
                        "Il est essentiel de distinguer deux opérations souvent confondues.",
                        "apt update actualise les informations locales concernant les paquets disponibles dans les dépôts. Cette opération permet au gestionnaire de connaître les versions publiées.",
                        "apt upgrade utilise ces informations pour mettre à niveau les paquets déjà installés lorsque des versions plus récentes sont disponibles.",
                        "Dans Termux, tu peux utiliser pkg update et pkg upgrade, qui constituent des interfaces adaptées à l'environnement.",
                        "Une actualisation des dépôts ne signifie donc pas que tous tes logiciels sont déjà mis à niveau.",
                        "Avant une mise à niveau, vérifie l'espace disponible, assure-toi que ta connexion est suffisamment stable et lis les opérations proposées."
                    ],
                    code: {
                        label: "Actualiser puis mettre à niveau",
                        content: "pkg update\npkg upgrade",
                        explanation: "La première commande actualise les informations. La seconde propose la mise à niveau des paquets installés. Examine les messages et les confirmations avant de poursuivre."
                    }
                },
                {
                    heading: "5. Consulter la version d'un outil",
                    paragraphs: [
                        "La version d'un programme permet d'identifier l'édition utilisée.",
                        "De nombreux outils proposent une option --version. D'autres utilisent -v ou une commande spécifique.",
                        "La syntaxe exacte dépend du logiciel. Il est donc préférable de consulter son aide ou sa documentation si l'option habituelle ne fonctionne pas.",
                        "Connaître les versions est utile lorsque tu reproduis un projet, suis un tutoriel ou cherches à comprendre une différence de comportement."
                    ],
                    code: {
                        label: "Vérifier les versions",
                        content: "python --version\ngit --version\nnano --version\napt --version",
                        explanation: "Les versions affichées dépendent des logiciels installés et de la date de leurs mises à jour."
                    }
                },
                {
                    heading: "6. Supprimer un paquet proprement",
                    paragraphs: [
                        "Lorsqu'un logiciel n'est plus nécessaire, tu peux le supprimer avec le gestionnaire de paquets.",
                        "La commande générale est pkg uninstall nom_du_paquet ou apt remove nom_du_paquet.",
                        "Le gestionnaire affiche normalement les paquets concernés et peut signaler que d'autres composants seront également modifiés.",
                        "Lis toujours ce résumé. Ne supprime pas un paquet si tu ne comprends pas les conséquences possibles.",
                        "La suppression d'un paquet ne doit pas être confondue avec la suppression manuelle d'un dossier. Il est préférable d'utiliser le gestionnaire pour retirer les logiciels installés par son intermédiaire."
                    ],
                    code: {
                        label: "Syntaxe de suppression",
                        content: "pkg uninstall nom_du_paquet",
                        explanation: "Cette ligne présente la syntaxe générale. Ne la copie pas telle quelle. Remplace le nom par un paquet que tu as identifié et dont tu n'as plus besoin. Lis le résumé avant de confirmer."
                    }
                },
                {
                    heading: "7. Différence entre remove et purge",
                    paragraphs: [
                        "Dans les systèmes utilisant APT, remove supprime les fichiers du paquet installé tout en pouvant conserver certains fichiers de configuration.",
                        "purge demande également le retrait des fichiers de configuration gérés par le paquet.",
                        "La disponibilité et le comportement précis peuvent dépendre du paquet et de l'environnement.",
                        "Pour un débutant, il est préférable de commencer par comprendre la suppression normale et de ne pas utiliser purge sans raison précise.",
                        "La suppression d'un paquet ne doit jamais être utilisée comme une méthode improvisée pour libérer de l'espace sans examiner les conséquences."
                    ],
                    code: {
                        label: "Comparer les commandes",
                        content: "apt remove nom_du_paquet\napt purge nom_du_paquet",
                        explanation: "Ce sont des exemples de syntaxe à comprendre, pas des commandes à exécuter immédiatement. Remplace le nom par un paquet identifié et vérifie les opérations proposées."
                    }
                },
                {
                    heading: "8. Comprendre les paquets devenus inutiles",
                    paragraphs: [
                        "Après certaines suppressions, des dépendances qui avaient été installées automatiquement peuvent ne plus être nécessaires.",
                        "APT peut proposer de retirer certains paquets devenus inutiles.",
                        "La commande apt autoremove permet de demander au gestionnaire d'identifier et de retirer des dépendances considérées comme inutilisées.",
                        "Cette opération doit être examinée avec attention. Lis la liste des paquets proposés avant de confirmer.",
                        "Ne considère jamais une commande de nettoyage comme une opération sans risque. Une vérification humaine reste importante."
                    ],
                    code: {
                        label: "Examiner les dépendances inutilisées",
                        content: "apt autoremove",
                        explanation: "Lis attentivement la liste proposée. Ne confirme pas si tu ne comprends pas pourquoi les paquets concernés seraient supprimés."
                    }
                },
                {
                    heading: "9. Contrôler l'espace de stockage",
                    paragraphs: [
                        "Les logiciels, les bibliothèques et les fichiers téléchargés utilisent de l'espace de stockage.",
                        "Sur un téléphone Android disposant d'un espace limité, il est important de surveiller régulièrement l'espace disponible.",
                        "La commande df -h affiche l'utilisation des systèmes de fichiers dans un format lisible.",
                        "La commande du -sh chemin permet d'estimer la taille occupée par un dossier donné.",
                        "Ces informations aident à comprendre où l'espace est utilisé avant de décider quoi supprimer.",
                        "Ne supprime pas des fichiers inconnus uniquement parce qu'ils occupent de l'espace. Identifie leur rôle avant toute intervention."
                    ],
                    code: {
                        label: "Examiner l'espace disponible",
                        content: "df -h\ndu -sh ~\ndu -sh $PREFIX",
                        explanation: "df -h affiche l'espace des systèmes de fichiers. du -sh estime la taille du répertoire personnel et de l'environnement Termux."
                    }
                },
                {
                    heading: "10. Résoudre quelques problèmes courants",
                    paragraphs: [
                        "Problème : une commande est introuvable. Vérifie le nom de la commande avec command -v, puis contrôle si le paquet correspondant est installé.",
                        "Problème : une mise à jour échoue. Vérifie la connexion Internet, l'espace disponible et le message exact affiché par le gestionnaire.",
                        "Problème : un téléchargement est interrompu. Vérifie la stabilité du réseau et relance l'opération lorsque la connexion est rétablie.",
                        "Problème : une suppression propose de retirer plusieurs paquets. Examine chaque élément. Si tu ne comprends pas la liste, annule l'opération.",
                        "Problème : l'espace disponible est faible. Utilise df -h et du -sh pour examiner la situation avant de supprimer quoi que ce soit.",
                        "Problème : un logiciel fonctionne différemment après une mise à niveau. Consulte sa version et sa documentation, puis vérifie si son comportement a changé."
                    ]
                },
                {
                    heading: "11. Construire une routine de maintenance",
                    paragraphs: [
                        "Une routine de maintenance consiste à effectuer régulièrement quelques vérifications simples pour conserver un environnement propre et fonctionnel.",
                        "Commence par vérifier que Termux dispose d'une connexion stable. Actualise ensuite les informations des dépôts.",
                        "Examine les mises à niveau proposées avant de les lancer. Vérifie que tu disposes d'assez d'espace et évite d'interrompre une installation en cours.",
                        "Après une mise à niveau, vérifie les versions des outils essentiels et teste les commandes dont tu as besoin.",
                        "Enfin, examine les logiciels installés et supprime uniquement ceux que tu as identifiés comme inutiles.",
                        "La maintenance doit être régulière, mais elle ne doit pas devenir une succession de commandes exécutées sans réflexion."
                    ],
                    code: {
                        label: "Routine de vérification",
                        content: "pkg update\ndf -h\ncommand -v python\ncommand -v git\npython --version\ngit --version",
                        explanation: "Cette séquence actualise les dépôts, examine l'espace disponible et vérifie deux outils. La mise à niveau complète peut être réalisée séparément après examen des opérations proposées."
                    }
                },
                {
                    heading: "12. Les règles essentielles à retenir",
                    paragraphs: [
                        "Utilise APT ou PKG pour gérer les logiciels installés depuis les dépôts.",
                        "Vérifie les commandes après une installation ou une mise à niveau.",
                        "Distingue l'actualisation des dépôts de la mise à niveau des logiciels.",
                        "Lis les listes de paquets avant une suppression ou un nettoyage.",
                        "Surveille l'espace de stockage de ton téléphone.",
                        "Évite les suppressions manuelles de fichiers dont tu ne connais pas le rôle.",
                        "Conserve une connexion stable pendant les opérations importantes et ne ferme pas Termux pendant une installation en cours."
                    ]
                }
            ],

            practicalWork: {
                title: "Mini-projet : réaliser un contrôle de maintenance de Termux",
                instructions: [
                    "Ouvre Termux.",
                    "Affiche la liste des paquets installés avec apt list --installed.",
                    "Vérifie la présence de Python avec command -v python.",
                    "Vérifie la présence de Git avec command -v git.",
                    "Affiche la version de Python avec python --version si Python est installé.",
                    "Affiche la version de Git avec git --version si Git est installé.",
                    "Contrôle l'espace disponible avec df -h.",
                    "Estime la taille de ton répertoire personnel avec du -sh ~.",
                    "Actualise les informations des dépôts avec pkg update.",
                    "Examine les éventuelles mises à niveau proposées avec pkg upgrade.",
                    "Ne confirme pas une opération dont tu ne comprends pas le contenu.",
                    "Identifie un paquet installé dont tu connais le rôle.",
                    "Explique pourquoi il ne faut pas supprimer un paquet système au hasard.",
                    "Rédige une petite fiche de maintenance indiquant les vérifications effectuées."
                ],
                expectedResult:
                    "Tu dois être capable d'examiner les paquets installés, de vérifier les commandes, de contrôler l'espace disponible et de comprendre les opérations de mise à jour et de suppression. Tu dois également savoir interrompre une opération lorsque ses conséquences ne sont pas claires."
            },

            keyPoints: [
                "apt list --installed affiche les paquets installés.",
                "dpkg -l permet de consulter les informations des paquets.",
                "command -v vérifie la disponibilité d'une commande.",
                "pkg update actualise les informations des dépôts.",
                "pkg upgrade met à niveau les paquets installés.",
                "pkg uninstall permet de désinstaller un paquet.",
                "apt remove supprime un paquet.",
                "apt purge demande également la suppression des configurations gérées par le paquet.",
                "apt autoremove examine les dépendances devenues inutiles.",
                "df -h affiche l'utilisation de l'espace disque.",
                "du -sh estime la taille d'un dossier.",
                "Il faut lire les opérations proposées avant toute confirmation."
            ],

            evaluation: [
                {
                    question: "Quelle commande affiche les paquets installés ?",
                    options: [
                        "apt list --installed",
                        "mkdir --installed",
                        "cd --installed",
                        "echo --installed"
                    ],
                    answer: 0,
                    explanation: "apt list --installed affiche la liste des paquets installés connus d'APT."
                },
                {
                    question: "Quelle commande vérifie si Python est accessible dans le shell ?",
                    options: [
                        "command -v python",
                        "rm python",
                        "mkdir python",
                        "touch python"
                    ],
                    answer: 0,
                    explanation: "command -v recherche le nom de commande dans les emplacements connus du shell."
                },
                {
                    question: "Quelle est la différence entre apt update et apt upgrade ?",
                    options: [
                        "Aucune différence",
                        "update actualise les informations des dépôts, upgrade met à niveau les paquets installés",
                        "update supprime les paquets, upgrade crée des dossiers",
                        "upgrade sert uniquement à afficher l'heure"
                    ],
                    answer: 1,
                    explanation: "Ces deux opérations sont différentes : l'une actualise les listes, l'autre met à niveau les logiciels."
                },
                {
                    question: "Quelle commande permet de désinstaller un paquet dans Termux ?",
                    options: [
                        "pkg uninstall nom_du_paquet",
                        "pkg create nom_du_paquet",
                        "pwd uninstall",
                        "cd uninstall"
                    ],
                    answer: 0,
                    explanation: "pkg uninstall demande au gestionnaire de supprimer le paquet indiqué."
                },
                {
                    question: "Pourquoi faut-il lire la liste des paquets avant une suppression ?",
                    options: [
                        "Pour vérifier les composants qui seront retirés",
                        "Pour augmenter automatiquement la mémoire",
                        "Pour changer le fond d'écran",
                        "Pour désactiver les dépôts"
                    ],
                    answer: 0,
                    explanation: "Une suppression peut concerner des dépendances utilisées par d'autres logiciels."
                },
                {
                    question: "À quoi sert apt autoremove ?",
                    options: [
                        "À rechercher des images",
                        "À examiner et retirer des dépendances devenues inutiles",
                        "À créer un fichier texte",
                        "À afficher le répertoire personnel"
                    ],
                    answer: 1,
                    explanation: "Cette commande permet de gérer les dépendances qui ne sont plus considérées comme nécessaires."
                },
                {
                    question: "Quelle commande affiche l'espace disponible dans un format lisible ?",
                    options: [
                        "df -h",
                        "cd -h",
                        "touch -h",
                        "nano -h"
                    ],
                    answer: 0,
                    explanation: "df -h affiche l'utilisation des systèmes de fichiers avec des unités faciles à lire."
                },
                {
                    question: "Que permet du -sh ~ ?",
                    options: [
                        "De supprimer le répertoire personnel",
                        "D'estimer la taille du répertoire personnel",
                        "De mettre à jour Python",
                        "De créer un nouveau compte"
                    ],
                    answer: 1,
                    explanation: "du -sh estime la taille totale du répertoire indiqué, ici le répertoire personnel."
                },
                {
                    question: "Quelle est une bonne pratique après une mise à niveau ?",
                    options: [
                        "Vérifier les versions et tester les outils essentiels",
                        "Supprimer tous les paquets",
                        "Effacer les dépôts",
                        "Ne jamais ouvrir Termux"
                    ],
                    answer: 0,
                    explanation: "Les vérifications permettent de confirmer que les outils importants restent accessibles et fonctionnels."
                },
                {
                    question: "Que faire si une commande propose de supprimer des paquets dont tu ne comprends pas le rôle ?",
                    options: [
                        "Confirmer immédiatement",
                        "Annuler ou ne pas confirmer, puis examiner les conséquences",
                        "Supprimer manuellement tous les dossiers",
                        "Désinstaller Termux"
                    ],
                    answer: 1,
                    explanation: "Il faut comprendre les conséquences avant de confirmer une suppression."
                }
            ]
        }
    ];

    if (typeof lessons !== "undefined" && Array.isArray(lessons)) {
        lessonsModule4.forEach(function (newLesson) {
            const existingIndex = lessons.findIndex(function (lesson) {
                return lesson.id === newLesson.id;
            });

            if (existingIndex >= 0) {
                lessons[existingIndex] = newLesson;
            } else {
                lessons.push(newLesson);
            }
        });
    }

    if (typeof window !== "undefined") {
        window.termuxLessonsModule4 = lessonsModule4;
    }

    if (typeof module !== "undefined" && module.exports) {
        module.exports = lessonsModule4;
    }

})();

