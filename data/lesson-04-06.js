"use strict";

/* =========================================================
   TERMUX ACADEMY SCHOOL
   MODULE 2 : INSTALLATION ET CONFIGURATION DE TERMUX
   Fichier : data/lesson-04-06.js
========================================================= */

(function () {
    const lessonsModule2 = [

        /* =====================================================
           LEÇON 4 : INSTALLER ET LANCER TERMUX
        ===================================================== */

        {
            id: "termux-001-l04",
            courseSlug: "maitriser-termux-debutant",
            title: "Installer et lancer Termux",
            duration: "2 heures 30 minutes",

            introduction:
                "Bienvenue dans cette quatrième leçon de Termux Academy School. Tu vas maintenant passer de la découverte théorique de Termux à son installation et à sa préparation pratique sur ton téléphone Android. Cette étape est fondamentale : un environnement mal installé ou téléchargé depuis une source non fiable peut provoquer des erreurs, des problèmes de mise à jour et des risques de sécurité. Nous allons donc étudier les sources de téléchargement, les conditions nécessaires, la procédure d'installation, le premier lancement, la reconnaissance de l'interface et les vérifications indispensables. À la fin de cette leçon, tu devras être capable d'installer Termux correctement, de l'ouvrir et de vérifier que ton environnement fonctionne.",

            objectives: [
                "Comprendre les conditions nécessaires à l'installation de Termux.",
                "Identifier les sources fiables de téléchargement.",
                "Comprendre pourquoi certaines versions de Termux peuvent être incompatibles entre elles.",
                "Installer Termux sur Android.",
                "Effectuer le premier lancement de l'application.",
                "Reconnaître l'interface et l'invite de commande.",
                "Vérifier le fonctionnement de l'environnement.",
                "Identifier les erreurs courantes d'installation.",
                "Appliquer les bonnes pratiques de sécurité."
            ],

            sections: [
                {
                    heading: "1. Pourquoi l'installation doit être réalisée correctement",
                    paragraphs: [
                        "Termux est un environnement de travail. Il permet d'utiliser des outils informatiques, d'exécuter des programmes et de développer des projets directement sur Android. Comme pour tout logiciel, la qualité de l'installation influence la stabilité de l'environnement.",
                        "Une installation provenant d'une source inconnue peut contenir une version modifiée, obsolète ou dangereuse. Elle peut également ne pas recevoir correctement les mises à jour. Il est donc important de vérifier l'origine de l'application avant de l'installer.",
                        "Tu dois aussi comprendre que Termux possède plusieurs composants et extensions. Certaines extensions doivent provenir de la même source que l'application principale. Mélanger des versions provenant de sources différentes peut provoquer des problèmes de signature et d'installation.",
                        "Dans cette formation, nous privilégions les sources reconnues et les versions maintenues. Nous évitons les fichiers APK distribués par des sites inconnus."
                    ],
                    bullets: [
                        "Une installation fiable améliore la sécurité.",
                        "Une version récente facilite l'accès aux mises à jour.",
                        "Les extensions doivent être compatibles avec l'application principale.",
                        "Il faut éviter les versions modifiées et les téléchargements douteux."
                    ]
                },

                {
                    heading: "2. Comprendre les sources officielles et reconnues",
                    paragraphs: [
                        "Termux est distribué par plusieurs canaux reconnus, notamment F-Droid et les publications du projet sur GitHub. Ces sources permettent d'obtenir des versions identifiables et de consulter les informations relatives au développement.",
                        "F-Droid est un catalogue d'applications Android libres et open source. Il permet de télécharger Termux et de recevoir les mises à jour proposées par son dépôt.",
                        "GitHub héberge le code source et les publications du projet Termux. Les utilisateurs avancés peuvent y consulter les versions publiées et les informations techniques. Il faut toutefois savoir choisir le bon fichier correspondant à son appareil.",
                        "Ne télécharge pas Termux depuis un site qui promet une version premium, une version piratée ou des fonctionnalités prétendument secrètes. Termux est un outil libre : tu n'as pas besoin d'une version modifiée pour apprendre."
                    ],
                    code: {
                        label: "Sources à connaître",
                        content: "https://f-droid.org/packages/com.termux/\nhttps://github.com/termux/termux-app",
                        explanation:
                            "Ces adresses permettent de retrouver les pages du projet Termux. Vérifie toujours le nom du projet et l'adresse du site avant de télécharger."
                    }
                },

                {
                    heading: "3. Vérifier son téléphone avant l'installation",
                    paragraphs: [
                        "Avant d'installer une application, vérifie que ton téléphone dispose d'un espace de stockage suffisant. Même si Termux n'est pas particulièrement volumineux au départ, les outils que tu installeras ensuite occuperont progressivement de l'espace.",
                        "Vérifie également la version d'Android et la compatibilité indiquée par la source de téléchargement. Les exigences peuvent évoluer avec les versions de l'application.",
                        "Une connexion Internet stable est recommandée pour télécharger l'application. Une fois installée, certaines fonctions de base restent utilisables sans connexion, mais les téléchargements de paquets et les mises à jour nécessitent Internet.",
                        "Enfin, évite d'interrompre une installation en cours. Si Android affiche une demande de confirmation, lis-la avant de poursuivre."
                    ],
                    bullets: [
                        "Vérifier l'espace libre.",
                        "Vérifier la compatibilité Android.",
                        "Utiliser une connexion Internet stable.",
                        "Éviter les téléchargements interrompus.",
                        "Ne pas désactiver les protections Android sans raison."
                    ]
                },

                {
                    heading: "4. Télécharger Termux depuis F-Droid",
                    paragraphs: [
                        "F-Droid constitue une méthode accessible pour obtenir Termux. Ouvre le site officiel de F-Droid ou son catalogue, puis recherche l'application Termux.",
                        "Vérifie que la fiche correspond bien au projet Termux. Consulte le nom du développeur, la description et les informations de version. Ensuite, utilise le bouton de téléchargement proposé par la source.",
                        "Selon la configuration de ton téléphone, Android peut demander l'autorisation d'installer une application provenant de cette source. Cette autorisation doit être accordée uniquement à une application dont tu as vérifié l'origine.",
                        "Après le téléchargement, ouvre le fichier proposé et suis les instructions d'Android. Une fois l'installation terminée, tu peux lancer Termux depuis ton écran d'applications."
                    ],
                    code: {
                        label: "Adresse de téléchargement",
                        content: "https://f-droid.org/packages/com.termux/",
                        explanation:
                            "Ouvre cette adresse dans ton navigateur Android pour accéder à la fiche Termux sur F-Droid."
                    }
                },

                {
                    heading: "5. Comprendre les fichiers APK et les signatures",
                    paragraphs: [
                        "Un fichier APK est un format de paquet utilisé pour distribuer et installer des applications Android. Il contient les éléments nécessaires à l'installation d'une application.",
                        "Android vérifie notamment la signature numérique des applications. Cette signature permet d'identifier l'origine d'un paquet et de vérifier sa cohérence avec une application déjà installée.",
                        "Si tu installes une version de Termux provenant d'une source différente de celle d'une version déjà présente, Android peut refuser la mise à jour à cause d'une signature différente. Ce comportement est une protection, pas nécessairement un défaut de ton téléphone.",
                        "Ne tente pas de contourner cette protection en installant des fichiers au hasard. Si tu dois changer de source, renseigne-toi sur la procédure officielle et sauvegarde d'abord les données importantes."
                    ],
                    bullets: [
                        "APK : paquet d'installation Android.",
                        "Signature : mécanisme permettant d'identifier l'origine d'une application.",
                        "Mise à jour : remplacement d'une version par une version compatible.",
                        "Source : canal depuis lequel l'application est distribuée."
                    ]
                },

                {
                    heading: "6. Effectuer le premier lancement",
                    paragraphs: [
                        "Après l'installation, recherche Termux dans la liste des applications de ton téléphone. Touche son icône pour l'ouvrir.",
                        "Au premier lancement, l'application prépare son environnement. Elle peut télécharger ou initialiser certains éléments nécessaires. Patiente jusqu'à l'apparition de l'interface du terminal.",
                        "Tu verras généralement un écran sombre avec du texte et une zone dans laquelle tu peux saisir des commandes. Cette interface peut sembler inhabituelle si tu utilises habituellement des applications graphiques, mais elle constitue ton espace de travail.",
                        "Le curseur indique l'endroit où le texte sera saisi. Le clavier Android permet d'écrire les commandes. Certaines touches spéciales peuvent être accessibles depuis une barre supplémentaire de Termux ou depuis les paramètres du clavier."
                    ],
                    code: {
                        label: "Premier test",
                        content: "echo \"Termux est lancé correctement\"",
                        explanation:
                            "Saisis cette commande dans le terminal puis appuie sur Entrée. Si le message apparaît, tu viens de réaliser ton premier test."
                    }
                },

                {
                    heading: "7. Identifier les éléments de l'interface",
                    paragraphs: [
                        "L'interface de Termux est principalement composée d'une zone de sortie et d'une ligne de commande. La zone de sortie affiche les résultats des programmes. La ligne de commande reçoit tes instructions.",
                        "L'invite de commande, souvent appelée prompt, indique que le terminal attend une nouvelle instruction. Sa présentation peut varier selon la configuration.",
                        "Le clavier est un élément important sur Android. Certaines commandes utilisent des caractères comme le tiret, la barre oblique, les guillemets ou le symbole dollar. Tu dois apprendre à les retrouver sur ton clavier.",
                        "Tu peux également consulter les paramètres de Termux pour découvrir les options d'affichage, de clavier et de comportement. Évite toutefois de modifier des paramètres que tu ne comprends pas."
                    ]
                },

                {
                    heading: "8. Vérifier que l'installation fonctionne",
                    paragraphs: [
                        "Après le lancement, réalise plusieurs tests simples. Ces tests permettent de vérifier que le terminal répond correctement et que les commandes fondamentales sont disponibles.",
                        "Commence par afficher un message, puis demande le chemin du répertoire actuel. Affiche ensuite le contenu du dossier et vérifie l'identité de l'utilisateur courant.",
                        "Si ces commandes produisent des résultats cohérents, ton environnement de base fonctionne. Si une commande ne répond pas comme prévu, relève le message affiché et vérifie son orthographe.",
                        "Ne commence pas immédiatement par installer de nombreux outils. Il vaut mieux confirmer le bon fonctionnement de l'environnement avant d'ajouter des logiciels."
                    ],
                    code: {
                        label: "Série de vérification",
                        content: "echo \"Test de Termux\"\npwd\nls\nwhoami",
                        explanation:
                            "Exécute chaque ligne séparément. Tu dois obtenir un message, un chemin, le contenu du répertoire et le nom de l'utilisateur courant."
                    }
                },

                {
                    heading: "9. Les problèmes fréquents lors de l'installation",
                    paragraphs: [
                        "Un premier problème possible est le refus d'installation par Android. Cela peut être lié à la compatibilité, à une signature différente ou à une version déjà installée.",
                        "Un autre problème est l'absence de téléchargement. Dans ce cas, vérifie la connexion Internet, l'espace de stockage et l'adresse utilisée.",
                        "Si Termux se ferme immédiatement après son lancement, redémarre le téléphone et vérifie si une mise à jour est disponible depuis la même source. Évite de supprimer les données de l'application sans sauvegarde, car tu pourrais perdre ton travail.",
                        "Si l'écran reste bloqué pendant la préparation initiale, patiente quelques instants. Si le problème persiste, relève le message d'erreur exact avant d'entreprendre une réparation."
                    ],
                    bullets: [
                        "Installation refusée : vérifier la compatibilité et la signature.",
                        "Téléchargement impossible : vérifier Internet et le stockage.",
                        "Application qui se ferme : vérifier la version et redémarrer.",
                        "Préparation bloquée : patienter et relever les erreurs.",
                        "Données importantes : sauvegarder avant toute réinitialisation."
                    ]
                },

                {
                    heading: "10. Sécurité et méthode de travail",
                    paragraphs: [
                        "Un environnement de développement doit être entretenu avec méthode. Installe uniquement les applications nécessaires et vérifie régulièrement les mises à jour.",
                        "Ne donne pas à Termux des permissions inutiles. Une permission doit correspondre à une fonction que tu souhaites réellement utiliser.",
                        "Évite de copier des commandes provenant de vidéos ou de sites sans comprendre leur rôle. Une commande d'installation peut télécharger plusieurs fichiers, modifier des répertoires ou exécuter un script.",
                        "Conserve une trace des étapes importantes. Si tu rencontres une difficulté, cette documentation t'aidera à retrouver ce que tu as fait."
                    ]
                },

                {
                    heading: "11. Préparer ton environnement pour les prochaines leçons",
                    paragraphs: [
                        "Tu disposes maintenant d'une installation fonctionnelle de Termux. La prochaine étape sera de relier correctement l'environnement Termux à certains fichiers de ton téléphone Android.",
                        "Cette opération est utile lorsque tu veux accéder à des documents, créer des projets dans un espace partagé ou récupérer des fichiers depuis la mémoire du téléphone.",
                        "Avant de continuer, assure-toi que Termux s'ouvre normalement et que les commandes de vérification fonctionnent. Ne passe pas à la configuration du stockage si ton installation présente encore une erreur."
                    ]
                }
            ],

            practicalWork: {
                title: "Atelier : installer et vérifier Termux",
                instructions: [
                    "Ouvre le navigateur de ton téléphone.",
                    "Accède à la fiche officielle de Termux sur F-Droid.",
                    "Vérifie le nom de l'application et sa source.",
                    "Télécharge et installe Termux.",
                    "Ouvre Termux depuis la liste des applications.",
                    "Patiente jusqu'à l'apparition de l'invite de commande.",
                    "Exécute echo \"Mon installation fonctionne\".",
                    "Exécute pwd.",
                    "Exécute ls.",
                    "Exécute whoami.",
                    "Note les résultats dans ton carnet de formation."
                ],
                expectedResult:
                    "Termux doit être installé et s'ouvrir normalement. Les commandes de vérification doivent produire des résultats. Tu dois pouvoir expliquer d'où vient ton application et pourquoi une source fiable est importante."
            },

            keyPoints: [
                "Télécharger Termux depuis une source reconnue.",
                "F-Droid et GitHub sont des canaux du projet à connaître.",
                "Éviter les APK provenant de sites inconnus.",
                "Les signatures Android protègent l'installation.",
                "Le premier lancement prépare l'environnement.",
                "Le prompt indique que le terminal attend une commande.",
                "Les commandes echo, pwd, ls et whoami permettent de vérifier l'installation.",
                "Il faut sauvegarder les données avant une réinstallation.",
                "Les permissions doivent être accordées avec discernement."
            ],

            evaluation: [
                {
                    question: "Pourquoi faut-il télécharger Termux depuis une source fiable ?",
                    options: [
                        "Pour augmenter automatiquement la mémoire du téléphone",
                        "Pour réduire les risques de versions modifiées ou dangereuses",
                        "Pour obtenir les droits root",
                        "Pour supprimer Android"
                    ],
                    answer: 1,
                    explanation:
                        "Une source reconnue permet de réduire le risque de télécharger une application modifiée ou malveillante."
                },
                {
                    question: "Quel est le rôle d'un fichier APK ?",
                    options: [
                        "Stocker les contacts",
                        "Installer une application Android",
                        "Remplacer le système Android",
                        "Créer une connexion Wi-Fi"
                    ],
                    answer: 1,
                    explanation:
                        "APK est le format de paquet utilisé pour distribuer et installer des applications Android."
                },
                {
                    question: "Pourquoi Android peut-il refuser une mise à jour de Termux ?",
                    options: [
                        "À cause d'une signature différente",
                        "Parce que le terminal est sombre",
                        "Parce que le clavier est ouvert",
                        "Parce que pwd a été exécuté"
                    ],
                    answer: 0,
                    explanation:
                        "Android vérifie les signatures. Des versions provenant de sources différentes peuvent être incompatibles."
                },
                {
                    question: "Que fait la commande echo ?",
                    options: [
                        "Elle affiche un texte",
                        "Elle installe Termux",
                        "Elle supprime les dossiers",
                        "Elle redémarre Android"
                    ],
                    answer: 0,
                    explanation:
                        "echo affiche le texte qui lui est transmis."
                },
                {
                    question: "Que signifie le prompt dans Termux ?",
                    options: [
                        "Le téléphone est éteint",
                        "Le terminal attend une instruction",
                        "Le stockage est plein",
                        "Termux est désinstallé"
                    ],
                    answer: 1,
                    explanation:
                        "L'invite de commande indique que le terminal est prêt à recevoir une instruction."
                },
                {
                    question: "Quelle commande affiche le répertoire actuel ?",
                    options: ["ls", "pwd", "echo", "clear"],
                    answer: 1,
                    explanation:
                        "pwd affiche le chemin du répertoire de travail actuel."
                },
                {
                    question: "Que faut-il faire avant de supprimer les données de Termux ?",
                    options: [
                        "Créer une sauvegarde des données importantes",
                        "Désactiver toutes les protections",
                        "Supprimer Android",
                        "Changer de clavier"
                    ],
                    answer: 0,
                    explanation:
                        "La suppression des données peut faire perdre les fichiers et les configurations de l'environnement."
                },
                {
                    question: "Faut-il installer immédiatement tous les outils disponibles ?",
                    options: [
                        "Oui, sans vérification",
                        "Non, il faut d'abord vérifier l'environnement",
                        "Oui, même si le stockage est insuffisant",
                        "Non, Termux ne peut installer aucun outil"
                    ],
                    answer: 1,
                    explanation:
                        "Il faut vérifier le fonctionnement de base avant d'ajouter des logiciels."
                }
            ]
        },

        /* =====================================================
           LEÇON 5 : CONFIGURER L'ACCÈS AU STOCKAGE ANDROID
        ===================================================== */

        {
            id: "termux-001-l05",
            courseSlug: "maitriser-termux-debutant",
            title: "Configurer l'accès au stockage Android",
            duration: "2 heures 30 minutes",

            introduction:
                "Dans cette cinquième leçon, tu vas apprendre à comprendre et à configurer l'accès de Termux au stockage partagé de ton téléphone Android. Cette compétence est essentielle pour travailler avec des documents, récupérer des fichiers, sauvegarder des projets ou échanger des données entre Termux et les autres applications. Nous allons étudier la différence entre le répertoire privé de Termux et le stockage partagé Android, découvrir le rôle des permissions, utiliser la commande termux-setup-storage, comprendre les dossiers créés et apprendre à résoudre les problèmes courants. Tu vas également réaliser un atelier pratique pour vérifier que Termux peut accéder au stockage autorisé.",

            objectives: [
                "Comprendre la notion de stockage Android.",
                "Distinguer le répertoire privé de Termux du stockage partagé.",
                "Comprendre le fonctionnement des permissions Android.",
                "Utiliser termux-setup-storage.",
                "Identifier le répertoire ~/storage.",
                "Comprendre les liens symboliques créés par Termux.",
                "Vérifier l'accès aux fichiers.",
                "Respecter les bonnes pratiques de sécurité."
            ],

            sections: [
                {
                    heading: "1. Pourquoi donner accès au stockage à Termux ?",
                    paragraphs: [
                        "Termux possède son propre espace de fichiers. Cet espace privé est utilisé pour stocker les programmes, les configurations, les scripts et les projets créés dans l'environnement.",
                        "Cependant, tu peux avoir besoin d'utiliser des fichiers situés dans les dossiers habituels d'Android. Par exemple, tu peux vouloir lire un document téléchargé, créer un fichier dans un dossier partagé ou récupérer une image depuis la mémoire du téléphone.",
                        "Android protège les données des applications. Une application ne peut pas accéder librement à tous les fichiers de ton appareil. Elle doit respecter les permissions et les règles de stockage du système.",
                        "La configuration du stockage permet donc à Termux d'accéder aux emplacements partagés autorisés. Elle ne signifie pas que Termux obtient un accès illimité à toutes les données privées des autres applications."
                    ],
                    bullets: [
                        "Le stockage privé contient les données propres à Termux.",
                        "Le stockage partagé contient des fichiers accessibles selon les règles Android.",
                        "Les permissions déterminent les accès autorisés.",
                        "L'accès doit être configuré seulement lorsque cela est nécessaire."
                    ]
                },

                {
                    heading: "2. Comprendre le stockage privé de Termux",
                    paragraphs: [
                        "Lorsque tu installes Termux, l'application dispose d'un répertoire privé. Ce répertoire appartient à son environnement et contient notamment les fichiers de configuration, les programmes installés et les projets de l'utilisateur.",
                        "Le répertoire personnel est souvent appelé home. Dans le terminal, le symbole tilde représente généralement ce répertoire. Tu peux utiliser pwd pour afficher son chemin exact.",
                        "Le stockage privé est utile pour conserver les scripts et les fichiers nécessaires au fonctionnement de Termux. Il est distinct des dossiers visibles dans l'application Gestionnaire de fichiers d'Android.",
                        "Ne confonds donc pas le répertoire home de Termux avec le dossier Téléchargements de ton téléphone. Ce sont deux emplacements différents."
                    ],
                    code: {
                        label: "Afficher le répertoire personnel",
                        content: "pwd\necho $HOME",
                        explanation:
                            "pwd affiche le répertoire courant. echo $HOME affiche la variable qui contient le chemin du répertoire personnel."
                    }
                },

                {
                    heading: "3. Comprendre le stockage partagé Android",
                    paragraphs: [
                        "Le stockage partagé est l'espace dans lequel Android et les applications autorisées peuvent retrouver certains fichiers communs. On y trouve généralement des dossiers tels que Download, Documents, Pictures, Movies et Music.",
                        "Le dossier Download correspond habituellement aux fichiers téléchargés. Documents peut contenir des documents personnels. Pictures accueille généralement des images et Movies des vidéos.",
                        "L'organisation exacte peut varier selon la version d'Android, le fabricant et la configuration du téléphone. Certains appareils disposent également d'une carte mémoire ou de plusieurs espaces de stockage.",
                        "Termux ne doit pas être considéré comme une application disposant automatiquement d'un accès complet à tous ces emplacements. Android applique ses propres règles de sécurité."
                    ],
                    bullets: [
                        "Download : fichiers téléchargés.",
                        "Documents : documents personnels.",
                        "Pictures : images.",
                        "Movies : vidéos.",
                        "Music : fichiers audio."
                    ]
                },

                {
                    heading: "4. Comprendre les permissions Android",
                    paragraphs: [
                        "Une permission est une autorisation accordée à une application pour utiliser une ressource ou accéder à certaines données. Android utilise ces permissions afin de limiter les accès non nécessaires.",
                        "Lorsqu'une application demande une permission, Android peut afficher une fenêtre de confirmation. Tu dois lire le message et comprendre ce que tu autorises.",
                        "La gestion du stockage a évolué au fil des versions Android. Les anciennes applications utilisaient parfois des autorisations générales, tandis que les versions récentes appliquent des mécanismes plus précis.",
                        "Il est donc normal que les écrans et les formulations varient selon ton téléphone. Si Android affiche une demande relative aux fichiers ou au stockage, vérifie qu'elle provient bien de Termux avant de l'accepter."
                    ]
                },

                {
                    heading: "5. Utiliser termux-setup-storage",
                    paragraphs: [
                        "Termux fournit une commande spécialement destinée à préparer l'accès au stockage partagé : termux-setup-storage.",
                        "Lorsque tu exécutes cette commande, Termux demande à Android l'autorisation nécessaire. Si tu acceptes la demande, l'application prépare généralement un répertoire storage dans ton espace personnel.",
                        "Ce répertoire contient des raccourcis vers plusieurs emplacements partagés. Ces raccourcis permettent d'accéder plus facilement aux dossiers autorisés depuis le terminal.",
                        "La commande ne doit être exécutée que dans Termux. Écris-la exactement comme indiqué, avec les tirets et sans ajouter de caractères."
                    ],
                    code: {
                        label: "Commande de configuration",
                        content: "termux-setup-storage",
                        explanation:
                            "Exécute cette commande. Si Android affiche une demande d'autorisation, lis-la puis accepte l'accès demandé si tu souhaites utiliser les fichiers partagés."
                    }
                },

                {
                    heading: "6. Comprendre le répertoire ~/storage",
                    paragraphs: [
                        "Après la configuration, Termux peut créer un répertoire nommé storage dans ton espace personnel. Le symbole ~ représente ton répertoire personnel.",
                        "Tu peux consulter ce répertoire avec la commande ls. Les noms affichés correspondent généralement à des raccourcis vers les dossiers partagés.",
                        "Parmi les emplacements courants, tu peux trouver shared, downloads, documents, pictures, movies et music. Leur disponibilité dépend de la version et de la configuration.",
                        "Ces éléments sont généralement des liens symboliques. Un lien symbolique est une référence qui permet d'accéder à un autre emplacement sans dupliquer les fichiers."
                    ],
                    code: {
                        label: "Explorer les raccourcis",
                        content: "ls ~/storage",
                        explanation:
                            "Cette commande affiche les raccourcis de stockage préparés par Termux. Les noms exacts peuvent varier."
                    }
                },

                {
                    heading: "7. Accéder au dossier Téléchargements",
                    paragraphs: [
                        "Le dossier Téléchargements est particulièrement utile pour travailler avec des fichiers récupérés sur Internet. Après avoir configuré le stockage, tu peux essayer d'afficher son contenu depuis Termux.",
                        "Le raccourci downloads permet généralement d'accéder au dossier partagé Download. Tu peux utiliser ls pour consulter les fichiers présents.",
                        "Si le dossier ne contient aucun fichier, la commande peut ne rien afficher. Cela ne signifie pas forcément que la configuration a échoué.",
                        "Lorsque tu travailles avec des documents importants, évite de les déplacer ou de les supprimer sans vérifier leur emplacement. Une mauvaise manipulation peut entraîner une perte de données."
                    ],
                    code: {
                        label: "Afficher les téléchargements",
                        content: "ls ~/storage/downloads",
                        explanation:
                            "La commande affiche le contenu du dossier Téléchargements lorsque le raccourci est disponible et autorisé."
                    }
                },

                {
                    heading: "8. Créer un fichier de test dans le stockage partagé",
                    paragraphs: [
                        "Pour vérifier l'accès au stockage, tu peux créer un petit fichier texte dans un dossier autorisé. Cette manipulation permet de confirmer que Termux peut écrire dans l'emplacement concerné.",
                        "Nous allons utiliser la commande echo avec une redirection. Le symbole supérieur à permet d'envoyer le résultat d'une commande vers un fichier. Si le fichier n'existe pas, il est généralement créé. S'il existe déjà, son contenu peut être remplacé.",
                        "Pour cette raison, choisis un nom de fichier de test qui ne risque pas d'écraser un document personnel.",
                        "Après la création, utilise ls pour vérifier la présence du fichier. Tu peux ensuite l'ouvrir depuis le gestionnaire de fichiers Android."
                    ],
                    code: {
                        label: "Créer un fichier de démonstration",
                        content: "echo \"Mon premier fichier créé avec Termux\" > ~/storage/downloads/test-termux.txt\nls ~/storage/downloads",
                        explanation:
                            "La première commande crée le fichier test-termux.txt dans Téléchargements. La deuxième vérifie sa présence. N'utilise cette méthode que pour un fichier de test."
                    }
                },

                {
                    heading: "9. Lire un fichier depuis Termux",
                    paragraphs: [
                        "Après avoir créé un fichier, tu peux afficher son contenu directement dans le terminal. La commande cat permet de lire le contenu d'un fichier texte.",
                        "Cette commande est pratique pour vérifier rapidement le résultat d'un exercice. Elle ne modifie pas le fichier lorsqu'elle est utilisée simplement pour l'afficher.",
                        "Si le fichier n'existe pas, si son chemin est incorrect ou si l'accès est refusé, Termux affichera un message d'erreur.",
                        "Apprends à vérifier le chemin exact avant d'accuser le système. Une grande partie des erreurs des débutants vient d'un nom de fichier mal écrit ou d'un mauvais emplacement."
                    ],
                    code: {
                        label: "Lire le fichier de test",
                        content: "cat ~/storage/downloads/test-termux.txt",
                        explanation:
                            "Le terminal doit afficher le texte enregistré dans le fichier."
                    }
                },

                {
                    heading: "10. Résoudre les problèmes d'accès au stockage",
                    paragraphs: [
                        "Si la commande termux-setup-storage ne semble pas fonctionner, commence par vérifier si elle a été saisie correctement. Le nom de la commande doit être exact.",
                        "Si Android n'affiche pas de demande, vérifie les permissions de Termux dans les paramètres de ton téléphone. Selon la version Android, les intitulés peuvent être différents.",
                        "Si le répertoire storage n'apparaît pas, tu peux relancer la commande de configuration. Vérifie ensuite le résultat avec ls ~/storage.",
                        "Si un dossier est vide, cela peut simplement signifier qu'aucun fichier n'y est présent. Si un message Permission denied apparaît, examine les autorisations et le chemin utilisé.",
                        "Ne supprime pas les données de Termux pour résoudre un problème de permission sans avoir d'abord sauvegardé tes projets."
                    ],
                    bullets: [
                        "Vérifier l'orthographe de la commande.",
                        "Contrôler les permissions dans Android.",
                        "Relancer termux-setup-storage si nécessaire.",
                        "Vérifier l'existence de ~/storage.",
                        "Distinguer un dossier vide d'un accès refusé.",
                        "Sauvegarder les fichiers importants."
                    ]
                },

                {
                    heading: "11. Les limites et les bonnes pratiques",
                    paragraphs: [
                        "L'accès au stockage partagé ne donne pas automatiquement accès à toutes les données privées des applications. Android protège les espaces internes de nombreuses applications.",
                        "Certains dossiers peuvent être soumis à des restrictions supplémentaires. Le comportement dépend de la version Android et des mécanismes de stockage utilisés.",
                        "Évite de travailler directement sur tes documents importants lorsque tu apprends une nouvelle commande. Utilise des fichiers de test et conserve une copie de sauvegarde.",
                        "Ne partage pas inutilement des fichiers sensibles dans des dossiers accessibles à plusieurs applications. Les documents personnels, les identifiants et les informations confidentielles doivent être protégés."
                    ]
                },

                {
                    heading: "12. Préparer la gestion des fichiers et des projets",
                    paragraphs: [
                        "Tu sais maintenant distinguer le stockage privé de Termux et le stockage partagé Android. Tu connais également la commande qui prépare l'accès aux dossiers autorisés.",
                        "Cette compétence sera utile lorsque tu apprendras à créer des projets Python, à manipuler des fichiers, à sauvegarder des scripts et à échanger des documents entre ton téléphone et ton environnement de développement.",
                        "La prochaine leçon portera sur la mise à jour des paquets. Tu apprendras à maintenir les logiciels installés dans Termux et à comprendre la différence entre actualiser la liste des paquets et mettre à niveau les logiciels."
                    ]
                }
            ],

            practicalWork: {
                title: "Atelier : connecter Termux au stockage Android",
                instructions: [
                    "Ouvre Termux.",
                    "Exécute pwd pour connaître ton emplacement.",
                    "Exécute termux-setup-storage.",
                    "Lis la demande d'Android et accorde l'autorisation si tu souhaites autoriser cet accès.",
                    "Exécute ls ~/storage.",
                    "Repère le raccourci downloads.",
                    "Exécute ls ~/storage/downloads.",
                    "Crée le fichier test-termux.txt avec la commande étudiée.",
                    "Exécute cat ~/storage/downloads/test-termux.txt.",
                    "Ouvre le gestionnaire de fichiers Android.",
                    "Vérifie que le fichier de test apparaît dans Téléchargements."
                ],
                expectedResult:
                    "Tu dois pouvoir consulter les raccourcis de stockage, accéder au dossier Téléchargements et lire le fichier de test créé depuis Termux. Tu dois également comprendre que l'accès dépend des permissions Android."
            },

            keyPoints: [
                "Termux possède un espace privé distinct du stockage partagé.",
                "Android contrôle l'accès aux fichiers avec des permissions.",
                "termux-setup-storage prépare l'accès au stockage partagé.",
                "~/storage contient des raccourcis vers des emplacements autorisés.",
                "ls permet de consulter le contenu d'un dossier.",
                "cat permet de lire un fichier texte.",
                "La redirection > permet d'envoyer une sortie vers un fichier.",
                "Il faut utiliser des fichiers de test pour apprendre.",
                "L'accès au stockage ne signifie pas un accès illimité aux données privées."
            ],

            evaluation: [
                {
                    question: "Pourquoi configurer l'accès au stockage ?",
                    options: [
                        "Pour accéder aux fichiers partagés autorisés",
                        "Pour augmenter la puissance du processeur",
                        "Pour obtenir automatiquement root",
                        "Pour remplacer Android"
                    ],
                    answer: 0,
                    explanation:
                        "La configuration permet à Termux d'accéder aux emplacements partagés autorisés par Android."
                },
                {
                    question: "Quelle commande prépare l'accès au stockage ?",
                    options: [
                        "pwd",
                        "termux-setup-storage",
                        "whoami",
                        "clear"
                    ],
                    answer: 1,
                    explanation:
                        "termux-setup-storage prépare les raccourcis et demande l'autorisation nécessaire."
                },
                {
                    question: "Que représente le symbole ~ dans un chemin Termux ?",
                    options: [
                        "Le dossier Téléchargements",
                        "Le répertoire personnel",
                        "La carte SIM",
                        "Le dossier des images"
                    ],
                    answer: 1,
                    explanation:
                        "Le tilde représente généralement le répertoire personnel de l'utilisateur."
                },
                {
                    question: "Quel est le rôle de ls ?",
                    options: [
                        "Afficher le contenu d'un dossier",
                        "Créer un compte Android",
                        "Installer une application",
                        "Supprimer les permissions"
                    ],
                    answer: 0,
                    explanation:
                        "ls affiche les fichiers et répertoires présents dans un emplacement."
                },
                {
                    question: "Que fait cat fichier.txt ?",
                    options: [
                        "Supprime le fichier",
                        "Affiche le contenu du fichier texte",
                        "Installe un paquet",
                        "Change le mot de passe"
                    ],
                    answer: 1,
                    explanation:
                        "cat affiche le contenu d'un fichier lorsqu'il est utilisé pour la lecture."
                },
                {
                    question: "Que signifie Permission denied ?",
                    options: [
                        "L'accès demandé n'est pas autorisé",
                        "Le téléphone est neuf",
                        "Le fichier est forcément vide",
                        "La connexion Internet est rapide"
                    ],
                    answer: 0,
                    explanation:
                        "Ce message indique que l'opération n'est pas autorisée avec les permissions actuelles."
                },
                {
                    question: "Quel symbole permet une redirection vers un fichier ?",
                    options: ["&&", ">", "==", "##"],
                    answer: 1,
                    explanation:
                        "Le symbole > redirige la sortie vers un fichier et peut remplacer son contenu."
                },
                {
                    question: "Pourquoi utiliser un fichier de test ?",
                    options: [
                        "Pour éviter de manipuler directement des documents importants",
                        "Pour supprimer Android",
                        "Pour désactiver les permissions",
                        "Pour rendre Termux invisible"
                    ],
                    answer: 0,
                    explanation:
                        "Un fichier de test permet d'apprendre sans risquer d'endommager un document important."
                }
            ]
        },

        /* =====================================================
           LEÇON 6 : METTRE À JOUR LES PAQUETS
        ===================================================== */

        {
            id: "termux-001-l06",
            courseSlug: "maitriser-termux-debutant",
            title: "Mettre à jour les paquets",
            duration: "2 heures 30 minutes",

            introduction:
                "Dans cette sixième leçon, tu vas apprendre à maintenir ton environnement Termux à jour. Les logiciels évoluent : des erreurs sont corrigées, des fonctions sont améliorées et des failles de sécurité peuvent être réparées. Un environnement qui n'est jamais mis à jour risque de rencontrer des incompatibilités ou de conserver des composants obsolètes. Nous allons étudier le rôle du gestionnaire de paquets, comprendre les dépôts logiciels, distinguer pkg update et pkg upgrade, apprendre à lire les messages de mise à jour et découvrir les erreurs les plus fréquentes. Tu réaliseras ensuite une opération de maintenance contrôlée afin de préparer ton environnement aux prochaines leçons.",

            objectives: [
                "Comprendre pourquoi les mises à jour sont importantes.",
                "Définir un paquet logiciel et un dépôt.",
                "Découvrir le rôle de pkg et apt.",
                "Comprendre la différence entre pkg update et pkg upgrade.",
                "Mettre à jour la liste des paquets.",
                "Mettre à niveau les logiciels installés.",
                "Lire les messages de confirmation.",
                "Résoudre les problèmes de dépôt et de connexion.",
                "Adopter une méthode de maintenance prudente."
            ],

            sections: [
                {
                    heading: "1. Pourquoi faut-il maintenir Termux à jour ?",
                    paragraphs: [
                        "Un logiciel n'est pas toujours terminé au moment de sa première publication. Les développeurs corrigent régulièrement des erreurs, améliorent les performances et ajoutent parfois de nouvelles fonctionnalités.",
                        "Les mises à jour peuvent également corriger des problèmes de sécurité. Un programme ancien peut contenir une vulnérabilité qui a été corrigée dans une version plus récente.",
                        "Dans Termux, les outils sont distribués sous forme de paquets. Le gestionnaire de paquets permet de rechercher, télécharger, installer et mettre à niveau ces composants.",
                        "Maintenir ton environnement à jour permet de réduire certains problèmes de compatibilité. Toutefois, une mise à jour doit être réalisée avec méthode : il faut vérifier les messages affichés et éviter d'interrompre une opération en cours."
                    ],
                    bullets: [
                        "Corriger des erreurs logicielles.",
                        "Améliorer la stabilité.",
                        "Recevoir des améliorations.",
                        "Corriger certaines vulnérabilités.",
                        "Réduire les problèmes de compatibilité."
                    ]
                },

                {
                    heading: "2. Comprendre ce qu'est un paquet",
                    paragraphs: [
                        "Un paquet est un ensemble organisé de fichiers et d'informations nécessaires à l'installation d'un logiciel. Il peut contenir un programme, des bibliothèques, des fichiers de configuration ou des métadonnées.",
                        "Les paquets facilitent la distribution des logiciels. Au lieu de télécharger manuellement chaque fichier et de chercher toutes les dépendances, tu utilises un gestionnaire qui automatise une grande partie du travail.",
                        "Un paquet peut dépendre d'autres paquets. Par exemple, un programme peut avoir besoin d'une bibliothèque pour fonctionner. Le gestionnaire tente de résoudre ces dépendances lors de l'installation.",
                        "Il est important de ne pas supprimer manuellement des fichiers système ou des bibliothèques sans savoir à quoi ils servent. Une suppression incorrecte peut empêcher certains outils de fonctionner."
                    ]
                },

                {
                    heading: "3. Comprendre les dépôts logiciels",
                    paragraphs: [
                        "Un dépôt est un serveur ou un espace organisé qui héberge des paquets logiciels. Le gestionnaire de paquets consulte les dépôts configurés pour obtenir les informations et télécharger les versions disponibles.",
                        "Les dépôts contiennent généralement des métadonnées qui décrivent les paquets, leurs versions et leurs dépendances. Le gestionnaire utilise ces informations pour déterminer les opérations possibles.",
                        "Une connexion Internet est nécessaire pour consulter les dépôts distants et télécharger les mises à jour. Si le réseau est indisponible, certaines opérations peuvent échouer.",
                        "Un dépôt peut également être temporairement inaccessible. Dans ce cas, il faut distinguer un problème de connexion, un problème de serveur et une mauvaise configuration locale."
                    ]
                },

                {
                    heading: "4. Découvrir pkg et apt",
                    paragraphs: [
                        "Termux utilise un système de gestion de paquets basé sur APT. APT est un outil connu dans plusieurs environnements Linux pour gérer les paquets logiciels.",
                        "Termux propose également la commande pkg, qui simplifie certaines opérations courantes. Elle permet notamment d'installer, de mettre à jour et de supprimer des paquets.",
                        "Pour débuter, tu peux utiliser pkg dans les exercices de cette formation. Tu rencontreras également apt dans certaines documentations.",
                        "Il est important de comprendre que pkg et apt ne sont pas des langages de programmation. Ce sont des outils qui permettent de gérer les logiciels installés dans ton environnement."
                    ],
                    code: {
                        label: "Consulter l'aide",
                        content: "pkg --help",
                        explanation:
                            "Cette commande affiche un résumé des possibilités de pkg. Les options disponibles peuvent varier selon la version."
                    }
                },

                {
                    heading: "5. Comprendre pkg update",
                    paragraphs: [
                        "La commande pkg update sert à actualiser les informations disponibles sur les paquets dans les dépôts configurés.",
                        "Elle permet au gestionnaire de connaître les versions actuellement proposées. Elle ne signifie pas à elle seule que tous les logiciels installés viennent d'être remplacés par de nouvelles versions.",
                        "Imagine que tu possèdes un catalogue de logiciels. Avant de décider quels logiciels doivent être mis à niveau, tu dois d'abord actualiser ce catalogue. C'est l'idée générale de pkg update.",
                        "Cette distinction est fondamentale. Beaucoup de débutants pensent que pkg update effectue toutes les mises à niveau. En réalité, il prépare les informations nécessaires à l'étape suivante."
                    ],
                    code: {
                        label: "Actualiser les informations des paquets",
                        content: "pkg update",
                        explanation:
                            "Cette commande contacte les dépôts configurés et actualise les listes de paquets disponibles."
                    }
                },

                {
                    heading: "6. Comprendre pkg upgrade",
                    paragraphs: [
                        "La commande pkg upgrade sert à mettre à niveau les paquets installés lorsque des versions plus récentes sont disponibles.",
                        "Après l'actualisation des listes, le gestionnaire peut comparer les versions installées avec les versions proposées dans les dépôts.",
                        "Il peut afficher une liste des opérations prévues et demander une confirmation. Lis attentivement les informations avant de poursuivre.",
                        "Certaines mises à niveau peuvent télécharger plusieurs fichiers. La durée dépend de la taille des paquets, de la vitesse de connexion et des performances du téléphone.",
                        "Ne ferme pas Termux et ne coupe pas volontairement la connexion pendant une opération importante. Laisse le gestionnaire terminer et afficher le résultat."
                    ],
                    code: {
                        label: "Mettre à niveau les paquets",
                        content: "pkg upgrade",
                        explanation:
                            "Cette commande met à niveau les paquets installés lorsque des mises à jour sont disponibles. Lis la demande de confirmation avant de continuer."
                    }
                },

                {
                    heading: "7. Comprendre la procédure complète",
                    paragraphs: [
                        "La méthode habituelle consiste à actualiser les listes de paquets, puis à effectuer les mises à niveau proposées.",
                        "La première étape permet de récupérer les informations les plus récentes des dépôts. La deuxième étape utilise ces informations pour mettre à niveau les logiciels installés.",
                        "Sur certaines installations, le gestionnaire peut demander une confirmation ou signaler qu'aucune mise à jour n'est nécessaire. Les deux situations peuvent être normales.",
                        "Pour un débutant, il est préférable d'exécuter les commandes séparément. Tu peux ainsi observer le résultat de chaque opération et comprendre ce qui se passe."
                    ],
                    code: {
                        label: "Procédure de maintenance",
                        content: "pkg update\npkg upgrade",
                        explanation:
                            "Exécute d'abord pkg update. Attends la fin de l'opération. Ensuite, lance pkg upgrade et lis attentivement les informations affichées."
                    }
                },

                {
                    heading: "8. Comprendre les demandes de confirmation",
                    paragraphs: [
                        "Lors d'une mise à niveau, le gestionnaire peut afficher une question de confirmation. Il peut notamment indiquer la quantité de données à télécharger, l'espace supplémentaire nécessaire et les paquets concernés.",
                        "Une confirmation est une étape importante. Elle te permet de vérifier que l'opération correspond à ce que tu souhaites effectuer.",
                        "Lorsque le gestionnaire demande si tu veux continuer, lis les informations affichées. Si tu ne comprends pas une opération, ne confirme pas automatiquement. Tu peux interrompre la procédure de manière normale et demander une explication.",
                        "Dans de nombreux outils en ligne de commande, la lettre Y signifie Yes et N signifie No. Le comportement exact dépend du programme et du message affiché."
                    ]
                },

                {
                    heading: "9. Les erreurs de mise à jour les plus fréquentes",
                    paragraphs: [
                        "Une erreur de connexion peut empêcher Termux de joindre les dépôts. Vérifie que ton téléphone possède une connexion Internet fonctionnelle.",
                        "Une erreur de dépôt peut provenir d'un serveur temporairement indisponible ou d'une configuration incorrecte. Il faut lire le message exact avant de modifier les sources.",
                        "Une erreur de téléchargement peut apparaître lorsque la connexion est interrompue ou lorsque le serveur ne répond pas. Dans ce cas, vérifie le réseau puis réessaie plus tard.",
                        "Un manque d'espace de stockage peut également empêcher l'installation de certains paquets. Libère de l'espace en supprimant uniquement des fichiers que tu as identifiés comme inutiles.",
                        "Évite de copier des commandes de réparation complexes sans comprendre leurs conséquences. Une modification incorrecte des dépôts peut rendre les mises à jour plus difficiles."
                    ],
                    bullets: [
                        "Vérifier Internet.",
                        "Lire le message d'erreur complet.",
                        "Contrôler la configuration des dépôts.",
                        "Vérifier l'espace libre.",
                        "Éviter les commandes de réparation inconnues.",
                        "Réessayer lorsque le serveur est temporairement indisponible."
                    ]
                },

                {
                    heading: "10. Comprendre la différence entre mise à jour et installation",
                    paragraphs: [
                        "Mettre à jour les informations des dépôts ne signifie pas installer un nouveau programme. De même, mettre à niveau les paquets existants ne signifie pas installer automatiquement tous les logiciels disponibles.",
                        "L'installation ajoute un paquet qui n'est pas encore présent. La mise à niveau remplace une version installée par une version plus récente lorsque celle-ci est disponible.",
                        "La suppression retire un paquet de l'environnement. Elle doit être effectuée avec prudence, car certains programmes peuvent dépendre du paquet concerné.",
                        "Ces distinctions te permettront de mieux comprendre les opérations réalisées par le gestionnaire de paquets."
                    ],
                    code: {
                        label: "Exemples de gestion",
                        content: "pkg install python\npkg upgrade\npkg uninstall python",
                        explanation:
                            "Ces exemples représentent respectivement l'installation, la mise à niveau des paquets et la suppression de Python. Ne lance pas la dernière commande pendant cette leçon si tu souhaites conserver Python."
                    }
                },

                {
                    heading: "11. Bonnes pratiques de maintenance",
                    paragraphs: [
                        "La maintenance d'un environnement informatique doit être régulière, mais elle ne doit pas être réalisée de manière aveugle. Il faut comprendre les opérations avant de les lancer.",
                        "Utilise une connexion stable et conserve suffisamment d'espace libre. Évite de fermer l'application pendant une opération de mise à niveau.",
                        "Avant une modification importante, sauvegarde tes projets et tes fichiers personnels. Les mises à jour ordinaires sont généralement prévues pour fonctionner normalement, mais une sauvegarde reste une bonne habitude.",
                        "Ne cherche pas à installer tous les paquets disponibles. Installe uniquement les outils nécessaires à tes apprentissages et à tes projets.",
                        "Enfin, privilégie les dépôts reconnus et évite les scripts qui promettent de réparer automatiquement toutes les erreurs sans expliquer ce qu'ils font."
                    ]
                },

                {
                    heading: "12. Préparer les prochaines installations",
                    paragraphs: [
                        "Tu sais maintenant pourquoi les paquets doivent être maintenus à jour et comment utiliser les commandes fondamentales de maintenance.",
                        "Cette compétence est nécessaire avant d'installer des outils de programmation. Dans les prochaines étapes, tu pourras préparer Termux à accueillir des langages et des utilitaires adaptés à tes projets.",
                        "La maîtrise du gestionnaire de paquets te permettra de mieux comprendre les installations, les dépendances et les mises à niveau. Elle constitue une base importante pour apprendre Linux et l'administration système.",
                        "Avant de terminer, assure-toi que les opérations de mise à jour se sont achevées correctement et que Termux reste fonctionnel."
                    ]
                }
            ],

            practicalWork: {
                title: "Atelier : effectuer la maintenance de Termux",
                instructions: [
                    "Ouvre Termux.",
                    "Vérifie que ton téléphone est connecté à Internet.",
                    "Exécute pwd pour confirmer que le terminal fonctionne.",
                    "Exécute pkg --help pour consulter l'aide.",
                    "Exécute pkg update.",
                    "Lis les messages et attends la fin de l'opération.",
                    "Exécute pkg upgrade.",
                    "Lis la liste des paquets concernés.",
                    "Confirme uniquement si tu comprends l'opération proposée.",
                    "Attends la fin de la mise à niveau.",
                    "Note les messages importants et les éventuelles erreurs.",
                    "Exécute echo \"Maintenance terminée\"."
                ],
                expectedResult:
                    "Les informations des dépôts doivent être actualisées. Les paquets installés doivent être mis à niveau lorsque des versions plus récentes sont disponibles. Tu dois pouvoir expliquer la différence entre pkg update et pkg upgrade."
            },

            keyPoints: [
                "Un paquet est un ensemble organisé de fichiers logiciels.",
                "Un dépôt héberge des paquets et leurs informations.",
                "pkg est un outil de gestion des paquets dans Termux.",
                "pkg update actualise les listes de paquets.",
                "pkg upgrade met à niveau les paquets installés.",
                "Une mise à jour peut nécessiter une confirmation.",
                "Une connexion Internet est généralement nécessaire.",
                "Le stockage disponible peut influencer les opérations.",
                "Il faut lire les messages d'erreur.",
                "La sauvegarde et la prudence sont des habitudes importantes."
            ],

            evaluation: [
                {
                    question: "Pourquoi maintenir les paquets à jour ?",
                    options: [
                        "Pour corriger des erreurs et améliorer la sécurité",
                        "Pour supprimer automatiquement tous les fichiers",
                        "Pour changer le fabricant du téléphone",
                        "Pour désactiver Android"
                    ],
                    answer: 0,
                    explanation:
                        "Les mises à jour peuvent corriger des erreurs, améliorer les logiciels et réparer certaines vulnérabilités."
                },
                {
                    question: "Qu'est-ce qu'un paquet logiciel ?",
                    options: [
                        "Un ensemble organisé de fichiers nécessaires à un logiciel",
                        "Un câble USB",
                        "Une carte SIM",
                        "Un dossier de photos uniquement"
                    ],
                    answer: 0,
                    explanation:
                        "Un paquet contient les éléments nécessaires à l'installation et à la gestion d'un logiciel."
                },
                {
                    question: "À quoi sert un dépôt logiciel ?",
                    options: [
                        "À héberger des paquets et leurs informations",
                        "À recharger la batterie",
                        "À remplacer le clavier",
                        "À supprimer les permissions Android"
                    ],
                    answer: 0,
                    explanation:
                        "Le dépôt permet au gestionnaire de paquets de récupérer les logiciels et les informations de version."
                },
                {
                    question: "Que fait pkg update ?",
                    options: [
                        "Actualise les listes de paquets",
                        "Supprime tous les paquets",
                        "Installe automatiquement tous les logiciels",
                        "Formate le téléphone"
                    ],
                    answer: 0,
                    explanation:
                        "pkg update actualise les informations disponibles dans les dépôts configurés."
                },
                {
                    question: "Que fait pkg upgrade ?",
                    options: [
                        "Met à niveau les paquets installés",
                        "Change le fond d'écran",
                        "Supprime Termux",
                        "Crée un compte utilisateur Android"
                    ],
                    answer: 0,
                    explanation:
                        "pkg upgrade met à niveau les logiciels installés lorsque des versions plus récentes sont disponibles."
                },
                {
                    question: "Quelle opération doit généralement précéder la mise à niveau ?",
                    options: [
                        "Actualiser les listes de paquets",
                        "Désinstaller Termux",
                        "Supprimer tous les fichiers",
                        "Désactiver Internet"
                    ],
                    answer: 0,
                    explanation:
                        "L'actualisation des listes permet au gestionnaire de connaître les versions proposées dans les dépôts."
                },
                {
                    question: "Que faire lorsqu'une mise à jour échoue à cause du réseau ?",
                    options: [
                        "Vérifier la connexion et réessayer",
                        "Supprimer immédiatement toutes les données",
                        "Installer un APK inconnu",
                        "Désactiver les protections Android"
                    ],
                    answer: 0,
                    explanation:
                        "Une connexion instable peut empêcher l'accès aux dépôts. Il faut vérifier le réseau avant toute autre modification."
                },
                {
                    question: "Pourquoi faut-il lire les demandes de confirmation ?",
                    options: [
                        "Pour comprendre les modifications proposées",
                        "Pour augmenter la taille de l'écran",
                        "Pour accélérer la batterie",
                        "Pour supprimer les dépôts"
                    ],
                    answer: 0,
                    explanation:
                        "La confirmation permet de vérifier les paquets concernés et les changements prévus."
                }
            ]
        }
    ];

    /* =====================================================
       INTÉGRATION SANS SUPPRIMER LES AUTRES LEÇONS
    ===================================================== */

    if (typeof lessons !== "undefined" && Array.isArray(lessons)) {
        lessonsModule2.forEach(function (newLesson) {
            const existingIndex = lessons.findIndex(
                function (lesson) {
                    return lesson.id === newLesson.id;
                }
            );

            if (existingIndex >= 0) {
                lessons[existingIndex] = newLesson;
            } else {
                lessons.push(newLesson);
            }
        });
    }

    if (typeof window !== "undefined") {
        window.termuxLessonsModule2 = lessonsModule2;
    }

    if (typeof module !== "undefined" && module.exports) {
        module.exports = lessonsModule2;
    }

})();
