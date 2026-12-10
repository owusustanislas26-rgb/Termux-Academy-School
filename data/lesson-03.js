"use strict";

/* ==================================================
   TERMUX ACADEMY SCHOOL
   LEÇON 3 : TÉLÉCHARGER TERMUX DEPUIS LES
   SOURCES APPROPRIÉES ET COMPRENDRE POURQUOI
================================================== */

(function () {
    const lesson = {
        id: "termux-001-l03",
        courseSlug: "maitriser-termux-debutant",
        moduleId: "termux-001-m01",
        title: "Télécharger Termux depuis les sources appropriées et comprendre pourquoi",
        duration: "3 heures",
        type: "theorie_pratique",

        introduction:
            "Bienvenue dans cette troisième leçon de Termux Academy School. Avant d'utiliser sérieusement un outil informatique, il faut apprendre à l'obtenir depuis une source fiable. Télécharger une application depuis un site inconnu peut exposer ton téléphone à des applications modifiées, à des logiciels malveillants ou à des versions qui ne fonctionnent pas correctement. Termux est particulièrement important dans cette formation : il constituera notre environnement de travail pour apprendre Linux, programmer en Python, développer des projets et découvrir certains principes de cybersécurité. Nous allons donc étudier les sources officielles, comprendre la différence entre F-Droid et GitHub, apprendre à vérifier une installation, comprendre les signatures numériques et découvrir les erreurs à éviter. Cette leçon est conçue pour t'apprendre à prendre de bonnes décisions, et pas seulement à appuyer sur un bouton de téléchargement.",

        objectives: [
            "Comprendre pourquoi la provenance d'une application est importante.",
            "Définir une source officielle et une source non vérifiée.",
            "Identifier les sources officielles de Termux.",
            "Comprendre le fonctionnement de F-Droid.",
            "Découvrir le dépôt officiel GitHub de Termux.",
            "Comprendre les fichiers APK.",
            "Comprendre le rôle des signatures numériques.",
            "Éviter de mélanger des versions provenant de sources différentes.",
            "Vérifier que Termux fonctionne correctement après installation.",
            "Adopter une méthode de téléchargement sécurisée."
        ],

        sections: [
            {
                heading: "1. Pourquoi faut-il choisir soigneusement ses sources de téléchargement ?",
                paragraphs: [
                    "Lorsque tu télécharges une application, tu récupères un programme qui sera exécuté sur ton téléphone. Ce programme peut accéder à certaines ressources selon les permissions accordées par Android. Il est donc important de savoir qui a développé l'application, qui l'a distribuée et si le fichier reçu correspond réellement à la version attendue.",
                    "Internet contient de nombreuses plateformes de téléchargement. Certaines distribuent les applications directement depuis leurs développeurs. D'autres proposent des copies, des versions modifiées ou des fichiers dont l'origine n'est pas clairement établie.",
                    "Une application modifiée peut contenir des publicités intrusives, des composants indésirables ou du code malveillant. Elle peut également être ancienne, incompatible avec ton appareil ou privée de mises à jour importantes.",
                    "Dans le domaine informatique, la provenance d'un logiciel est une information de sécurité. Les professionnels cherchent à obtenir leurs outils depuis des dépôts reconnus, des sites officiels ou des canaux de distribution vérifiables.",
                    "Pour notre formation, nous allons appliquer cette règle à Termux. Nous privilégierons les sources reconnues par le projet lui-même."
                ],
                bullets: [
                    "Une source fiable permet de mieux contrôler la provenance du logiciel.",
                    "Une copie modifiée peut présenter des risques de sécurité.",
                    "Une version ancienne peut contenir des problèmes déjà corrigés.",
                    "Une bonne installation commence par le choix d'une bonne source."
                ]
            },
            {
                heading: "2. Qu'est-ce qu'une source officielle ?",
                paragraphs: [
                    "Une source officielle est un canal de distribution reconnu et documenté par le développeur ou le projet qui maintient le logiciel.",
                    "Elle permet de retrouver les versions publiées ou distribuées selon les règles du projet. Elle fournit généralement des informations sur les versions, les changements et les conditions d'installation.",
                    "Une source officielle ne signifie pas qu'un logiciel est absolument exempt de défauts. Cela signifie que tu disposes d'un canal de provenance identifiable et que tu peux consulter les informations publiées par les responsables du projet.",
                    "Il faut distinguer le site du développeur, le dépôt du code source, la plateforme de distribution et les sites tiers qui recopient les fichiers. Ces éléments peuvent être liés, mais ils ne jouent pas exactement le même rôle."
                ]
            },
            {
                heading: "3. Première source : F-Droid",
                paragraphs: [
                    "F-Droid est une plateforme de distribution d'applications Android libres et open source. Elle propose un catalogue dans lequel tu peux rechercher des applications et consulter leurs informations.",
                    "Termux est disponible dans le dépôt officiel F-Droid. Tu peux consulter sa fiche directement à l'adresse https://f-droid.org/packages/com.termux/.",
                    "Si F-Droid est déjà installé sur ton téléphone, tu peux ouvrir l'application, rechercher Termux et consulter sa fiche. Vérifie le nom de l'application et son identité avant de lancer une installation.",
                    "Il faut savoir que les mises à jour publiées sur F-Droid peuvent arriver après celles de GitHub. La publication et la compilation des versions F-Droid suivent le processus propre à cette plateforme.",
                    "F-Droid constitue donc une source reconnue pour obtenir Termux. Pour un débutant, elle présente l'avantage de proposer une interface de recherche et de gestion des applications."
                ],
                code: {
                    label: "Adresse officielle de Termux sur F-Droid",
                    content: "https://f-droid.org/packages/com.termux/",
                    explanation: "Ouvre cette adresse dans ton navigateur pour consulter la fiche officielle de Termux distribuée par F-Droid."
                }
            },
            {
                heading: "4. Deuxième source : le dépôt officiel GitHub",
                paragraphs: [
                    "GitHub est une plateforme utilisée par les développeurs pour héberger du code source, gérer les versions et collaborer sur des projets informatiques.",
                    "Le projet Termux possède un dépôt officiel appelé termux-app. Tu peux le consulter à l'adresse https://github.com/termux/termux-app.",
                    "La section Releases permet de consulter les versions publiées et les fichiers associés. Les fichiers APK destinés à Android sont généralement proposés dans les ressources d'une publication.",
                    "Télécharger depuis le dépôt officiel permet de consulter les informations publiées par les responsables du projet. Il faut néanmoins choisir le bon fichier correspondant à la version d'Android et suivre les instructions officielles.",
                    "GitHub est également utile pour étudier les changements, lire les problèmes signalés et comprendre l'évolution du logiciel."
                ],
                code: {
                    label: "Dépôt officiel de Termux",
                    content: "https://github.com/termux/termux-app",
                    explanation: "Cette adresse mène au dépôt officiel de l'application Termux. Ne confonds pas ce dépôt avec les nombreuses copies ou forks qui peuvent exister sur GitHub."
                }
            },
            {
                heading: "5. Comprendre ce qu'est un fichier APK",
                paragraphs: [
                    "APK signifie Android Package Kit. Il s'agit du format de paquet utilisé pour distribuer et installer des applications Android.",
                    "Lorsqu'une application est installée depuis une boutique, Android récupère généralement un ou plusieurs éléments d'installation adaptés à l'application et à l'appareil. Lorsqu'un fichier APK est téléchargé directement, Android peut demander l'autorisation d'installer des applications provenant de cette source.",
                    "Le fichier APK contient notamment des éléments nécessaires à l'installation de l'application : code, ressources, informations de configuration et métadonnées.",
                    "Un fichier APK n'est pas automatiquement fiable simplement parce qu'il porte le nom Termux. Il faut vérifier sa provenance et éviter les fichiers récupérés depuis des sites inconnus.",
                    "Ne télécharge pas un APK parce qu'un nom de fichier semble correct. Le nom peut être modifié facilement. La provenance du fichier et sa signature sont des éléments beaucoup plus importants."
                ],
                bullets: [
                    "APK est le format de paquet d'installation Android.",
                    "Un APK peut être téléchargé directement depuis une source reconnue.",
                    "Le nom du fichier ne suffit pas à prouver son authenticité.",
                    "La provenance et la signature doivent être prises en considération."
                ]
            },
            {
                heading: "6. Comprendre les signatures numériques",
                paragraphs: [
                    "Une signature numérique permet de vérifier qu'un paquet Android est signé avec une clé associée à son éditeur ou à son canal de distribution.",
                    "Android utilise les signatures pour vérifier la continuité et la compatibilité des installations. Lorsqu'une application est déjà installée, une mise à jour doit respecter les règles de signature attendues.",
                    "Le projet Termux précise que les APK distribués par F-Droid et ceux distribués par GitHub utilisent des clés de signature différentes. C'est une information essentielle pour éviter les erreurs d'installation.",
                    "Cela signifie qu'une installation provenant de F-Droid ne peut généralement pas être remplacée directement par une version provenant de GitHub comme s'il s'agissait de la même famille de signature.",
                    "Si tu souhaites changer de source, les instructions officielles demandent de désinstaller au préalable les applications Termux et leurs extensions concernées. Cette opération peut entraîner la perte de données si elles ne sont pas sauvegardées.",
                    "Pour cette raison, nous allons conserver une seule source pour notre environnement de formation. Puisque tu utilises déjà Termux installé depuis F-Droid, nous n'avons aucune raison de changer de canal."
                ],
                bullets: [
                    "Une signature numérique aide Android à identifier l'origine d'un paquet.",
                    "Les signatures permettent de contrôler la compatibilité des mises à jour.",
                    "Les APK F-Droid et GitHub ne doivent pas être mélangés.",
                    "Un changement de source doit être préparé et effectué avec précaution."
                ]
            },
            {
                heading: "7. Pourquoi éviter les sites de téléchargement inconnus ?",
                paragraphs: [
                    "Certains sites proposent des fichiers APK en dehors des canaux reconnus. Ils peuvent présenter des versions anciennes, des fichiers modifiés ou des copies dont la provenance est difficile à vérifier.",
                    "Un site peut utiliser le logo de Termux sans être lié au projet. Un nom ressemblant à celui du développeur ne constitue pas une preuve d'authenticité.",
                    "Les fichiers modifiés peuvent demander des permissions inattendues, afficher des publicités ou intégrer des composants qui ne font pas partie du logiciel original.",
                    "Il faut également se méfier des liens envoyés dans des groupes de discussion, des commentaires ou des vidéos sans référence vers la documentation officielle.",
                    "La bonne méthode consiste à partir du site du projet ou de la fiche officielle de distribution, puis à suivre les liens publiés par ces sources."
                ],
                bullets: [
                    "Évite les APK provenant de sites inconnus.",
                    "Ne fais pas confiance uniquement au logo ou au nom d'une application.",
                    "Méfie-toi des versions dites premium ou modifiées sans justification officielle.",
                    "Ne désactive pas les protections Android pour installer un fichier douteux."
                ]
            },
            {
                heading: "8. Installer Termux depuis F-Droid : méthode guidée",
                paragraphs: [
                    "Cette partie présente une méthode générale pour une installation depuis F-Droid. Les intitulés exacts des boutons peuvent varier selon la version de l'application.",
                    "Commence par ouvrir F-Droid. Vérifie que l'application fonctionne et que son catalogue peut être actualisé.",
                    "Utilise la recherche et saisis Termux. Ouvre la fiche correspondant à l'application officielle. Vérifie le nom du paquet com.termux.",
                    "Consulte les informations disponibles, puis utilise le bouton d'installation si Termux n'est pas encore présent sur ton téléphone.",
                    "Android peut afficher une demande de confirmation. Vérifie que l'installation provient bien de la source que tu as choisie avant de l'autoriser.",
                    "Une fois l'installation terminée, ouvre Termux. L'application peut avoir besoin d'un premier démarrage pour préparer son environnement.",
                    "Ne supprime pas tes données et ne désinstalle pas une installation fonctionnelle simplement pour recommencer l'exercice."
                ],
                bullets: [
                    "Ouvrir F-Droid.",
                    "Rechercher Termux.",
                    "Vérifier la fiche de l'application.",
                    "Contrôler le nom du paquet.",
                    "Lancer l'installation si nécessaire.",
                    "Ouvrir Termux après l'installation."
                ]
            },
            {
                heading: "9. Comment vérifier que Termux fonctionne correctement ?",
                paragraphs: [
                    "Après l'installation, ouvre Termux et attends que l'écran du terminal apparaisse.",
                    "Un environnement fonctionnel doit te permettre de saisir des commandes et d'obtenir des résultats. Pour ce premier contrôle, nous allons utiliser des commandes simples déjà étudiées dans les leçons précédentes.",
                    "La commande pwd affiche ton répertoire actuel. La commande whoami affiche l'identité de l'utilisateur courant. La commande echo permet d'afficher un message.",
                    "Si ces commandes fonctionnent, cela confirme que le terminal répond correctement à ces opérations de base. Cela ne constitue pas un audit complet de l'installation, mais c'est un premier test utile.",
                    "Ne t'inquiète pas si le résultat de pwd est différent de celui d'un autre téléphone. Le chemin dépend de l'environnement de chaque installation."
                ],
                code: {
                    label: "Test de fonctionnement",
                    content: "pwd\nwhoami\necho \"Mon installation de Termux fonctionne\"",
                    explanation: "Exécute les trois commandes séparément. Observe les résultats. Le dernier message doit apparaître dans le terminal."
                }
            },
            {
                heading: "10. Vérifier les informations de l'application",
                paragraphs: [
                    "Android permet de consulter les informations d'une application depuis ses paramètres. Tu peux ouvrir les paramètres du téléphone, accéder à la liste des applications, sélectionner Termux et consulter les informations disponibles.",
                    "Tu peux notamment vérifier le nom de l'application, sa version lorsqu'elle est affichée et les permissions qui lui sont accordées.",
                    "Il faut comprendre que les informations affichées par Android ne prouvent pas à elles seules la provenance initiale de l'APK. Pour connaître le canal utilisé, il est préférable de conserver l'information sur la source depuis laquelle tu as installé l'application.",
                    "Dans un environnement de travail sérieux, note la source d'installation et évite de changer de canal sans raison."
                ]
            },
            {
                heading: "11. Les erreurs fréquentes et leurs solutions",
                paragraphs: [
                    "Une erreur d'installation peut avoir plusieurs causes. Il faut lire le message affiché avant de chercher une solution.",
                    "Le message Application non installée peut notamment apparaître lorsqu'un paquet est incompatible avec une installation existante ou lorsque les signatures ne correspondent pas.",
                    "Un téléchargement interrompu peut produire un fichier incomplet. Dans ce cas, il faut revenir à la source officielle et vérifier le téléchargement au lieu de chercher un APK sur un autre site.",
                    "Si F-Droid ne montre pas immédiatement une nouvelle version, cela ne signifie pas nécessairement que l'application est abandonnée. La publication peut prendre du temps après une sortie sur GitHub.",
                    "Si Termux s'ouvre mais que certaines commandes ne fonctionnent pas, le problème peut concerner l'environnement ou les paquets installés plutôt que l'APK lui-même.",
                    "Évite de désinstaller Termux sans réfléchir. La désinstallation peut supprimer les fichiers et les projets conservés dans l'environnement de l'application."
                ],
                bullets: [
                    "Application non installée : vérifier la compatibilité et la signature.",
                    "Fichier impossible à ouvrir : vérifier que le téléchargement est complet.",
                    "Version ancienne : consulter les mises à jour de la source utilisée.",
                    "Commandes inconnues : vérifier l'environnement et les outils disponibles.",
                    "Données importantes : effectuer une sauvegarde avant toute désinstallation."
                ]
            },
            {
                heading: "12. Pourquoi conserver une seule source d'installation ?",
                paragraphs: [
                    "Pour notre formation, nous voulons disposer d'un environnement stable et facile à entretenir. Il est donc préférable de choisir un canal de distribution et de le conserver.",
                    "Puisque ton installation actuelle provient de F-Droid, nous allons continuer avec cette version. Tu pourras suivre les leçons sans devoir changer de source.",
                    "Cette décision évite les conflits de signature et limite les risques de perdre tes données pendant une réinstallation.",
                    "Dans un contexte professionnel, la cohérence des environnements facilite aussi le dépannage. Lorsque plusieurs personnes utilisent des installations différentes, les comportements et les erreurs peuvent varier.",
                    "La stabilité est plus importante que le fait de posséder systématiquement la toute dernière version publiée."
                ]
            },
            {
                heading: "13. Mise en situation : tu dois aider un ami à installer Termux",
                paragraphs: [
                    "Imagine qu'un ami souhaite apprendre Python sur Android. Il te demande de lui envoyer un fichier APK trouvé sur un site de téléchargement.",
                    "Au lieu de lui envoyer directement ce fichier, tu lui expliques qu'il doit utiliser une source reconnue. Tu lui présentes la fiche officielle F-Droid et le dépôt officiel GitHub.",
                    "Tu lui expliques également qu'il ne doit pas mélanger les versions provenant de canaux différents et qu'il doit conserver ses fichiers importants avant toute désinstallation.",
                    "Cette situation montre qu'un bon utilisateur informatique ne se contente pas de télécharger un logiciel. Il sait également expliquer comment vérifier sa provenance et limiter les risques."
                ]
            },
            {
                heading: "14. Conclusion et préparation à la prochaine leçon",
                paragraphs: [
                    "Tu sais maintenant pourquoi il est important de choisir une source fiable avant de télécharger une application. Tu as découvert F-Droid, le dépôt officiel GitHub, les fichiers APK et le rôle des signatures numériques.",
                    "Tu as également compris pourquoi il ne faut pas mélanger les versions de Termux provenant de sources différentes. Cette règle est particulièrement importante lorsque tu souhaites conserver tes fichiers et tes projets.",
                    "Dans la prochaine étape de notre formation, nous allons poursuivre la préparation de l'environnement Termux et apprendre à mieux organiser notre espace de travail.",
                    "Prends le temps de relire les notions essentielles et de réaliser le travail pratique avant de continuer."
                ]
            }
        ],

        practicalWork: {
            title: "Atelier pratique : identifier et vérifier la source de Termux",
            instructions: [
                "Ouvre F-Droid sur ton téléphone.",
                "Recherche Termux dans le catalogue.",
                "Ouvre sa fiche et vérifie le nom du paquet com.termux.",
                "Repère l'adresse officielle de la fiche F-Droid.",
                "Ouvre dans ton navigateur le dépôt officiel https://github.com/termux/termux-app.",
                "Repère la section Releases du dépôt officiel.",
                "Compare les deux canaux de distribution sans télécharger une deuxième version.",
                "Ne désinstalle pas ton installation actuelle.",
                "Ouvre Termux et exécute pwd.",
                "Exécute whoami.",
                "Exécute echo \"Termux fonctionne correctement\".",
                "Note dans ton carnet que ton installation actuelle provient de F-Droid."
            ],
            expectedResult:
                "Tu dois être capable de citer les deux sources reconnues, d'expliquer la différence entre F-Droid et GitHub, de comprendre le rôle d'un APK et d'une signature numérique, et de vérifier que ton installation actuelle fonctionne. Tu ne dois pas installer une deuxième version pour réaliser cet exercice."
        },

        keyPoints: [
            "La provenance d'une application est un élément important de sa sécurité.",
            "Une source officielle est un canal reconnu par le projet.",
            "Termux est disponible sur F-Droid.",
            "Le dépôt officiel de l'application est termux/termux-app sur GitHub.",
            "APK est le format de paquet d'installation Android.",
            "Les signatures numériques permettent de contrôler la compatibilité des installations.",
            "Les versions F-Droid et GitHub utilisent des signatures différentes.",
            "Il ne faut pas mélanger les installations provenant de sources différentes.",
            "Une désinstallation peut entraîner la perte des fichiers de Termux.",
            "Il faut vérifier le fonctionnement de l'application après installation.",
            "Il est préférable de conserver un canal de distribution stable."
        ],

        evaluation: [
            {
                question: "Pourquoi faut-il télécharger Termux depuis une source reconnue ?",
                options: [
                    "Pour rendre le téléphone plus rapide automatiquement",
                    "Pour mieux contrôler la provenance du logiciel",
                    "Pour obtenir gratuitement plus de mémoire",
                    "Pour supprimer Android"
                ],
                answer: 1,
                explanation: "Une source reconnue permet de mieux contrôler la provenance et la distribution du logiciel."
            },
            {
                question: "Quelle plateforme distribue officiellement Termux ?",
                options: [
                    "F-Droid",
                    "Un site APK inconnu",
                    "Un groupe de discussion",
                    "Un lien anonyme"
                ],
                answer: 0,
                explanation: "Termux est disponible dans le catalogue officiel de F-Droid."
            },
            {
                question: "Quel est le nom du dépôt GitHub officiel de l'application Termux ?",
                options: [
                    "termux/unknown-app",
                    "termux/termux-app",
                    "android/free-terminal-copy",
                    "linux/mobile-download"
                ],
                answer: 1,
                explanation: "Le dépôt officiel de l'application est termux/termux-app."
            },
            {
                question: "Que signifie APK ?",
                options: [
                    "Android Package Kit",
                    "Application Python Kernel",
                    "Android Personal Key",
                    "Automatic Package Knowledge"
                ],
                answer: 0,
                explanation: "APK signifie Android Package Kit et désigne un format de paquet d'installation Android."
            },
            {
                question: "Pourquoi ne faut-il pas mélanger les versions F-Droid et GitHub ?",
                options: [
                    "Parce qu'elles utilisent toujours le même numéro de version",
                    "Parce que leurs signatures peuvent être différentes",
                    "Parce que GitHub ne fonctionne pas sur Android",
                    "Parce que F-Droid supprime automatiquement les fichiers"
                ],
                answer: 1,
                explanation: "Les canaux F-Droid et GitHub utilisent des clés de signature différentes."
            },
            {
                question: "Que peut provoquer une désinstallation de Termux ?",
                options: [
                    "La suppression des données conservées dans l'application",
                    "La mise à jour automatique d'Android",
                    "L'augmentation de la mémoire vive",
                    "La création automatique d'un compte GitHub"
                ],
                answer: 0,
                explanation: "La désinstallation peut supprimer les données et les projets stockés dans l'environnement Termux."
            },
            {
                question: "Le nom d'un fichier APK suffit-il à prouver son authenticité ?",
                options: [
                    "Oui, toujours",
                    "Non, il faut également vérifier sa provenance",
                    "Oui, si le nom contient Termux",
                    "Non, aucun APK ne peut être fiable"
                ],
                answer: 1,
                explanation: "Un nom de fichier peut être modifié. La provenance et la signature sont des éléments essentiels."
            },
            {
                question: "Que faut-il faire si Termux fonctionne déjà depuis F-Droid ?",
                options: [
                    "Installer immédiatement une autre version",
                    "Désinstaller l'application chaque semaine",
                    "Conserver cette source et éviter de mélanger les signatures",
                    "Télécharger une copie depuis un site inconnu"
                ],
                answer: 2,
                explanation: "Il est préférable de conserver un canal cohérent lorsque l'installation fonctionne correctement."
            },
            {
                question: "Quelle commande permet de vérifier le répertoire actuel dans Termux ?",
                options: [
                    "pwd",
                    "clear",
                    "echo",
                    "whoami"
                ],
                answer: 0,
                explanation: "pwd affiche le chemin du répertoire de travail actuel."
            },
            {
                question: "Que faut-il faire avant une désinstallation importante de Termux ?",
                options: [
                    "Supprimer tous ses projets",
                    "Sauvegarder les données importantes",
                    "Désactiver toutes les protections Android",
                    "Installer une version inconnue"
                ],
                answer: 1,
                explanation: "Une sauvegarde permet de protéger les fichiers et les projets avant une désinstallation."
            }
        ]
    };

    if (typeof lessons !== "undefined" && Array.isArray(lessons)) {
        const existingIndex = lessons.findIndex(
            item => item.id === lesson.id
        );

        if (existingIndex >= 0) {
            lessons[existingIndex] = lesson;
        } else {
            lessons.push(lesson);
        }
    }

    if (typeof window !== "undefined") {
        window.termuxLesson03 = lesson;
    }

    if (typeof module !== "undefined" && module.exports) {
        module.exports = lesson;
    }
})();
