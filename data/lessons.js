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
    },

    /* =====================================
       LEÇON 2
       ===================================== */

    {
        id: "termux-001-l02",
        courseSlug: "maitriser-termux-debutant",
        moduleId: "termux-001-m01",
        title: "Installer Termux depuis une source officielle",
        duration: "40 min",
        type: "pratique",

        introduction:
            "Dans cette deuxième leçon, tu vas découvrir comment installer Termux de manière sûre sur Android. Tu apprendras à reconnaître les sources officielles, à éviter les applications modifiées et à vérifier que ton installation fonctionne correctement.",

        objectives: [
            "Identifier les sources officielles de téléchargement de Termux.",
            "Comprendre pourquoi il faut éviter les APK provenant de sites inconnus.",
            "Découvrir les étapes générales d'installation depuis F-Droid.",
            "Comprendre pourquoi il ne faut pas mélanger les sources d'installation.",
            "Effectuer des tests simples après l'installation."
        ],

        sections: [
            {
                heading: "1. Pourquoi la source de téléchargement est-elle importante ?",
                paragraphs: [
                    "Une application Android peut être distribuée sous la forme d'un fichier APK. Ce fichier contient l'application que le téléphone va installer.",
                    "Cependant, tous les fichiers APK disponibles sur Internet ne sont pas fiables. Certains peuvent avoir été modifiés, contenir des composants indésirables ou ne pas provenir du véritable projet.",
                    "Pour Termux, il est donc important de choisir une source reconnue et officielle. Cela permet de réduire les risques liés aux applications modifiées et aux mises à jour provenant de sources douteuses."
                ]
            },
            {
                heading: "2. Les sources officielles de Termux",
                paragraphs: [
                    "Le projet Termux propose plusieurs moyens officiels de distribution. Parmi eux, on trouve F-Droid et les publications officielles du projet sur GitHub.",
                    "F-Droid est un catalogue d'applications Android libres. Il permet de rechercher Termux, de consulter sa fiche et de gérer ses mises à jour.",
                    "GitHub héberge également le code et les publications officielles du projet Termux. Cette source est notamment utile pour consulter les versions publiées par les développeurs.",
                    "Pour cette formation, nous utiliserons principalement F-Droid comme méthode d'installation."
                ],
                bullets: [
                    "F-Droid officiel : https://f-droid.org/",
                    "Projet Termux sur GitHub : https://github.com/termux/termux-app",
                    "Évite les sites de téléchargement APK inconnus.",
                    "Vérifie toujours le nom de l'application et l'origine de sa publication."
                ]
            },
            {
                heading: "3. Installer Termux depuis F-Droid",
                paragraphs: [
                    "Commence par ouvrir le site officiel de F-Droid dans ton navigateur Android.",
                    "Télécharge l'application F-Droid depuis ce site si elle n'est pas déjà installée sur ton téléphone.",
                    "Android peut demander l'autorisation d'installer des applications provenant de cette source. Si nécessaire, autorise temporairement ton navigateur à installer le fichier que tu viens de télécharger. Cette autorisation dépend de la version d'Android.",
                    "Ouvre ensuite F-Droid et laisse son catalogue se charger. La première actualisation peut prendre un peu de temps selon ta connexion Internet.",
                    "Utilise la recherche de F-Droid pour trouver Termux. Vérifie que la fiche correspond bien au projet Termux, puis lance l'installation.",
                    "Lorsque l'installation est terminée, ouvre Termux depuis ton écran d'accueil ou le tiroir des applications."
                ]
            },
            {
                heading: "4. Une précaution importante : ne mélange pas les sources",
                paragraphs: [
                    "Les versions de Termux distribuées par différentes sources peuvent utiliser des signatures de publication différentes.",
                    "Android vérifie la signature d'une application avant d'autoriser certaines mises à jour. Si tu essaies de remplacer une version installée depuis une source par une version provenant d'une autre source, l'installation peut échouer.",
                    "Pour éviter les conflits, conserve une seule source de distribution pour Termux et ses extensions. Si tu dois changer de source, renseigne-toi d'abord sur la procédure officielle et sauvegarde tes données importantes.",
                    "Ne désinstalle pas une installation fonctionnelle simplement pour essayer une autre méthode sans avoir compris les conséquences."
                ]
            },
            {
                heading: "5. Premier démarrage de Termux",
                paragraphs: [
                    "Lors du premier démarrage, Termux peut effectuer une préparation initiale de son environnement. Attends que l'écran du terminal soit prêt.",
                    "Tu devrais voir une interface sombre avec du texte et un curseur. Cet écran est l'endroit où tu écriras les commandes.",
                    "Il est normal que l'apparence exacte varie selon la version de Termux et les réglages de ton téléphone.",
                    "Ne t'inquiète pas si tu ne comprends pas encore toutes les informations affichées. Nous les étudierons progressivement."
                ]
            },
            {
                heading: "6. Vérifier que Termux fonctionne",
                paragraphs: [
                    "Après l'ouverture de Termux, tu peux effectuer quelques tests très simples. Ils permettent de vérifier que le terminal reçoit les commandes et affiche les résultats.",
                    "Commence par la commande pwd. Elle affiche le répertoire dans lequel tu te trouves.",
                    "Ensuite, utilise echo pour afficher un message. Cette commande permet de vérifier que le terminal exécute correctement une instruction simple."
                ],
                code: {
                    label: "Test numéro 1 : afficher le répertoire courant",
                    content: "pwd",
                    explanation: "Le terminal affiche le chemin du répertoire courant."
                }
            },
            {
                heading: "7. Effectuer un deuxième test",
                paragraphs: [
                    "Saisis maintenant la commande suivante dans Termux. Respecte les espaces et les caractères."
                ],
                code: {
                    label: "Test numéro 2 : afficher un message",
                    content: "echo \"Termux fonctionne correctement\"",
                    explanation: "Si tout fonctionne, le terminal affiche le message : Termux fonctionne correctement."
                }
            },
            {
                heading: "8. Les erreurs à éviter",
                paragraphs: [
                    "Une installation correcte commence par de bonnes habitudes. Même si Termux est un outil d'apprentissage, il faut le traiter comme un environnement informatique réel.",
                    "Ne télécharge pas un APK simplement parce qu'un site promet une version plus rapide ou modifiée. Ne désactive pas les protections d'Android sans raison précise.",
                    "Évite également d'installer plusieurs versions de Termux depuis différentes sources. Cela peut provoquer des conflits de signature et compliquer les mises à jour.",
                    "Enfin, ne copie jamais une commande inconnue dans ton terminal sans en comprendre le rôle."
                ],
                bullets: [
                    "Utilise les sources officielles.",
                    "Vérifie l'identité de l'application avant l'installation.",
                    "Conserve une source cohérente pour les mises à jour.",
                    "Ne partage pas les données privées de ton téléphone.",
                    "Prends le temps de lire les messages d'Android."
                ]
            }
        ],

        practicalWork: {
            title: "Mission pratique : vérifier ton installation Termux",
            instructions: [
                "Ouvre Termux sur ton téléphone Android.",
                "Vérifie que l'application démarre normalement.",
                "Saisis la commande pwd puis appuie sur Entrée.",
                "Observe le chemin affiché.",
                "Saisis ensuite : echo \"Termux fonctionne correctement\"",
                "Appuie sur Entrée.",
                "Vérifie que le message s'affiche correctement."
            ],
       
