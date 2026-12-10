"use strict";

/* ==================================================
   TERMUX ACADEMY SCHOOL
   LEÇON 3 : INSTALLER ET GÉRER LES PAQUETS
================================================== */

(function () {
    const lesson = {
        id: "termux-001-l03",
        courseSlug: "maitriser-termux-debutant",
        moduleId: "termux-001-m01",
        title: "Installer et mettre à jour les paquets dans Termux",
        duration: "3 heures",
        type: "pratique",

        introduction:
            "Bienvenue dans cette troisième leçon de Termux Academy School. Tu as découvert Termux, compris le rôle du terminal et appris à utiliser tes premières commandes. Nous allons maintenant apprendre à gérer les paquets. Un paquet est un ensemble de fichiers permettant d'installer un programme ou un outil informatique. Cette compétence est fondamentale sous Linux. Elle te permettra d'installer Python pour programmer, Git pour gérer tes projets, Nano pour modifier des fichiers et de nombreux autres outils. Nous allons étudier la théorie, comprendre le fonctionnement des dépôts, apprendre à actualiser la liste des paquets, installer et supprimer des programmes, puis réaliser un atelier pratique complet.",

        objectives: [
            "Comprendre ce qu'est un paquet informatique.",
            "Comprendre le rôle d'un gestionnaire de paquets.",
            "Découvrir les dépôts logiciels de Termux.",
            "Faire la différence entre pkg et apt.",
            "Actualiser la liste des paquets disponibles.",
            "Mettre à jour les programmes installés.",
            "Installer un paquet en toute sécurité.",
            "Rechercher et consulter les informations d'un paquet.",
            "Supprimer proprement un programme.",
            "Diagnostiquer les erreurs courantes d'installation."
        ],

        sections: [
            {
                heading: "1. Pourquoi installer des paquets dans Termux ?",
                paragraphs: [
                    "À son premier démarrage, Termux fournit un environnement de base. Cet environnement contient les éléments nécessaires pour commencer à travailler, mais il ne comprend pas automatiquement tous les logiciels dont tu pourrais avoir besoin.",
                    "Imagine que tu souhaites apprendre Python. Pour écrire et exécuter certains programmes directement dans Termux, tu dois disposer de l'interpréteur Python. De la même manière, si tu veux télécharger des projets depuis GitHub, l'outil Git peut être nécessaire.",
                    "Ces outils sont distribués sous forme de paquets. Au lieu de rechercher manuellement chaque fichier sur Internet, tu peux demander à Termux de télécharger et d'installer un paquet depuis ses dépôts logiciels.",
                    "La gestion des paquets permet donc d'ajouter des fonctionnalités à ton environnement de travail. C'est une compétence que tu retrouveras dans l'administration système, le développement logiciel et de nombreux environnements professionnels."
                ],
                bullets: [
                    "Termux ne contient pas nécessairement tous les outils dès son installation.",
                    "Un paquet permet d'installer un logiciel ou un ensemble de composants.",
                    "Le gestionnaire de paquets automatise le téléchargement et l'installation.",
                    "Les paquets permettent de faire évoluer progressivement ton environnement."
                ]
            },

            {
                heading: "2. Comprendre ce qu'est un paquet informatique",
                paragraphs: [
                    "Un paquet informatique est une unité de distribution d'un logiciel. Il peut contenir un programme, des bibliothèques, des fichiers de configuration, des informations de version et des instructions nécessaires à son installation.",
                    "Prenons l'exemple de Python. Installer Python ne consiste pas simplement à placer un fichier dans un dossier. Le système doit également installer les composants nécessaires, enregistrer les fichiers au bon endroit et rendre certaines commandes accessibles depuis le terminal.",
                    "Le paquet fournit au gestionnaire les informations nécessaires pour réaliser ce travail. Il permet également de connaître la version du logiciel et les dépendances dont celui-ci a besoin.",
                    "Une dépendance est un autre paquet ou composant dont un programme a besoin pour fonctionner. Si un logiciel dépend d'une bibliothèque, le gestionnaire doit tenir compte de cette relation pendant l'installation."
                ],
                bullets: [
                    "Paquet : unité de distribution d'un logiciel.",
                    "Version : numéro permettant d'identifier une édition du logiciel.",
                    "Dépendance : composant nécessaire au fonctionnement d'un programme.",
                    "Installation : opération qui ajoute un paquet à l'environnement.",
                    "Mise à jour : opération qui installe une version plus récente."
                ]
            },

            {
                heading: "3. Comprendre le gestionnaire de paquets",
                paragraphs: [
                    "Un gestionnaire de paquets est un outil chargé de rechercher, télécharger, installer, mettre à jour et supprimer des logiciels.",
                    "Sans gestionnaire, tu devrais souvent rechercher les fichiers toi-même, vérifier leur compatibilité, comprendre leurs dépendances et effectuer manuellement plusieurs opérations. Cette méthode serait longue et augmenterait le risque d'erreur.",
                    "Dans Termux, la commande pkg est une interface simplifiée destinée à faciliter la gestion des paquets. Elle s'appuie sur le système de gestion de paquets APT.",
                    "APT est également utilisé dans plusieurs distributions Linux, notamment Debian et Ubuntu. Les commandes et les dépôts ne sont toutefois pas nécessairement identiques d'un environnement à l'autre.",
                    "Tu peux rencontrer les deux commandes pkg et apt dans les tutoriels. Dans Termux, nous utiliserons principalement pkg pour les opérations courantes, car cette interface est adaptée à cet environnement."
                ],
                bullets: [
                    "pkg est une interface pratique proposée par Termux.",
                    "APT est le système sous-jacent de gestion des paquets.",
                    "Les deux commandes permettent d'effectuer des opérations similaires.",
                    "Il faut vérifier qu'un tutoriel correspond bien à Termux."
                ]
            },

            {
                heading: "4. Comprendre les dépôts logiciels",
                paragraphs: [
                    "Un dépôt logiciel, également appelé repository, est un espace en ligne qui contient des paquets et les informations permettant de les retrouver.",
                    "Lorsque tu demandes l'installation d'un programme, Termux consulte les informations de ses dépôts, recherche le paquet correspondant, puis télécharge les fichiers nécessaires.",
                    "Les dépôts évitent de devoir chercher chaque logiciel sur des sites inconnus. Ils permettent aussi de distribuer des versions compatibles avec l'environnement Termux.",
                    "Un dépôt peut être temporairement indisponible, lent ou inaccessible à cause d'une connexion Internet instable. Dans ce cas, l'installation peut échouer même si le nom du paquet est correct.",
                    "Il est important de privilégier les dépôts officiels et les sources fiables. Ne remplace pas les adresses des dépôts par des adresses trouvées au hasard dans un commentaire ou une vidéo."
                ],
                bullets: [
                    "Un dépôt héberge des paquets et leurs informations.",
                    "Le gestionnaire consulte les dépôts pour trouver les logiciels.",
                    "Une connexion Internet est généralement nécessaire.",
                    "Un dépôt indisponible peut provoquer une erreur de téléchargement."
                ]
            },

            {
                heading: "5. Actualiser la liste des paquets",
                paragraphs: [
                    "Avant d'installer un programme, il est recommandé d'actualiser les informations concernant les paquets disponibles.",
                    "Cette opération permet au gestionnaire de récupérer les informations les plus récentes publiées dans les dépôts configurés.",
                    "Attention : actualiser la liste des paquets et mettre à jour les logiciels installés sont deux opérations différentes. La première actualise les informations du catalogue. La seconde installe les nouvelles versions des logiciels déjà présents.",
                    "Dans Termux, la commande utilisée est pkg update. Elle demande au gestionnaire de consulter les dépôts et de récupérer les informations actualisées.",
                    "Après avoir exécuté cette commande, attends que l'opération se termine. Ne ferme pas Termux pendant le téléchargement des informations."
                ],
                bullets: [
                    "Commande : pkg update",
                    "Cette commande actualise les informations des dépôts.",
                    "Elle ne signifie pas que tous les logiciels sont déjà mis à jour.",
                    "Une connexion Internet fonctionnelle est nécessaire."
                ]
            },

            {
                heading: "6. Mettre à jour les paquets installés",
                paragraphs: [
                    "Après avoir actualisé la liste des paquets, tu peux mettre à jour les logiciels présents dans ton environnement.",
                    "La commande pkg upgrade vérifie les versions installées et propose les mises à jour disponibles.",
                    "Pendant l'opération, Termux peut afficher une liste de paquets à télécharger, la quantité de données nécessaire et une demande de confirmation.",
                    "Lis les informations affichées avant de confirmer. Si le gestionnaire te demande de poursuivre, tu peux généralement répondre par y puis appuyer sur Entrée pour accepter.",
                    "Ne ferme pas brutalement Termux pendant une installation ou une mise à jour. Une interruption peut laisser certains fichiers dans un état incomplet."
                ],
                bullets: [
                    "Commande : pkg upgrade",
                    "Lis les informations avant de confirmer.",
                    "Prévois une connexion stable.",
                    "Évite d'interrompre une mise à jour en cours."
                ]
            },

            {
                heading: "7. La différence entre update et upgrade",
                paragraphs: [
                    "Ces deux mots se ressemblent, mais ils désignent des opérations différentes.",
                    "update signifie actualiser les informations des dépôts. Le gestionnaire apprend quelles versions sont actuellement disponibles.",
                    "upgrade signifie mettre à niveau les paquets déjà installés. Le gestionnaire peut alors télécharger et installer des versions plus récentes.",
                    "Une méthode simple consiste à retenir cette distinction : update actualise le catalogue, tandis que upgrade met à niveau les logiciels.",
                    "Dans notre travail quotidien, nous utiliserons souvent les deux commandes dans cet ordre : d'abord pkg update, puis pkg upgrade."
                ],
                bullets: [
                    "pkg update : actualiser les informations des dépôts.",
                    "pkg upgrade : mettre à jour les paquets installés.",
                    "L'ordre habituel est update puis upgrade.",
                    "Les deux commandes ne sont pas interchangeables."
                ]
            },

            {
                heading: "8. Installer un programme",
                paragraphs: [
                    "Pour installer un logiciel, tu utilises généralement la commande pkg install suivie du nom du paquet.",
                    "Par exemple, pour installer Nano, un éditeur de texte utilisable dans le terminal, tu peux saisir pkg install nano.",
                    "Le gestionnaire recherche le paquet, vérifie les dépendances et affiche les opérations qu'il souhaite effectuer.",
                    "Il peut te demander une confirmation. Lis le résumé avant de répondre. Une fois l'installation terminée, tu peux vérifier que le programme est disponible en utilisant sa commande.",
                    "Dans notre exemple, tu peux lancer nano pour ouvrir l'éditeur. Pour quitter Nano, utilise généralement Ctrl+X. Sur certains claviers virtuels Android, les touches de contrôle sont accessibles depuis la barre supplémentaire de Termux."
                ],
                bullets: [
                    "Forme générale : pkg install nom-du-paquet",
                    "Exemple : pkg install nano",
                    "Le gestionnaire installe aussi les dépendances nécessaires.",
                    "Vérifie ensuite que le programme fonctionne."
                ]
            },

            {
                heading: "9. Installer Python et Git",
                paragraphs: [
                    "Python est un langage de programmation polyvalent. Il est utilisé pour développer des scripts, automatiser des tâches, créer des applications et travailler sur des projets liés à l'intelligence artificielle.",
                    "Git est un système de gestion de versions. Il permet de suivre les modifications d'un projet, de conserver un historique et de collaborer avec d'autres développeurs.",
                    "Nous installerons ces outils dans une leçon pratique ultérieure, mais tu dois déjà comprendre leur méthode d'installation.",
                    "Pour installer Python, la commande est pkg install python. Pour installer Git, la commande est pkg install git.",
                    "Tu n'es pas obligé d'installer tous les outils possibles. Installe uniquement ceux dont tu as besoin, afin d'éviter d'encombrer ton téléphone et de consommer inutilement ton espace de stockage."
                ],
                bullets: [
                    "Python : pkg install python",
                    "Git : pkg install git",
                    "Nano : pkg install nano",
                    "N'installe pas des dizaines de paquets sans connaître leur utilité."
                ]
            },

            {
                heading: "10. Rechercher et consulter les informations d'un paquet",
                paragraphs: [
                    "Avant d'installer un logiciel, tu peux rechercher son nom dans les dépôts. Cela permet de vérifier si le paquet existe sous ce nom.",
                    "La commande pkg search suivie d'un terme permet de rechercher des paquets correspondants.",
                    "Par exemple, pkg search python recherche les paquets dont le nom ou les informations correspondent au terme Python.",
                    "Tu peux également consulter les informations d'un paquet avec pkg show suivi de son nom. Cela permet notamment d'obtenir des renseignements sur le paquet disponible.",
                    "Ces commandes sont utiles lorsque tu hésites entre plusieurs outils ou que tu veux vérifier le nom exact d'un paquet."
                ],
                bullets: [
                    "Recherche : pkg search nom",
                    "Informations : pkg show nom",
                    "Vérifie le nom exact avant l'installation.",
                    "Lis la description pour comprendre le rôle du paquet."
                ]
            },

            {
                heading: "11. Supprimer un paquet",
                paragraphs: [
                    "Il arrive qu'un logiciel ne soit plus utile. Tu peux alors le supprimer pour libérer de l'espace ou simplifier ton environnement.",
                    "La commande pkg uninstall suivie du nom du paquet permet de désinstaller un programme.",
                    "Par exemple, pkg uninstall nano demande la suppression du paquet Nano.",
                    "Avant de confirmer, lis attentivement les informations affichées. Vérifie que tu ne supprimes pas un outil dont un autre programme dépend.",
                    "La suppression d'un logiciel n'est pas une opération à effectuer au hasard. Si tu ne sais pas à quoi sert un paquet, recherche d'abord des informations fiables."
                ],
                bullets: [
                    "Forme générale : pkg uninstall nom-du-paquet",
                    "Exemple : pkg uninstall nano",
                    "Lis la liste des éléments concernés.",
                    "Ne supprime pas un paquet système sans comprendre son rôle."
                ]
            },

            {
                heading: "12. Les erreurs courantes et leurs solutions",
                paragraphs: [
                    "Une installation peut échouer pour plusieurs raisons. La première est une connexion Internet absente ou instable. Vérifie que ton téléphone peut accéder à Internet.",
                    "Une autre possibilité est l'indisponibilité temporaire d'un dépôt. Attends un moment et réessaie, sans modifier au hasard les paramètres du dépôt.",
                    "Une erreur indiquant qu'un paquet est introuvable peut être liée à un nom incorrect ou à une liste de paquets qui n'a pas été actualisée. Vérifie l'orthographe et exécute pkg update.",
                    "Si Termux manque d'espace de stockage, le téléchargement ou l'installation peut échouer. Supprime uniquement les fichiers dont tu n'as plus besoin et vérifie l'espace disponible.",
                    "Enfin, certaines commandes copiées depuis des tutoriels peuvent ne plus correspondre à la version actuelle de Termux. Consulte l'aide et les sources officielles avant de suivre une procédure inconnue."
                ],
                bullets: [
                    "Erreur réseau : vérifier la connexion Internet.",
                    "Paquet introuvable : vérifier le nom et actualiser la liste.",
                    "Dépôt inaccessible : patienter et réessayer plus tard.",
                    "Espace insuffisant : libérer prudemment du stockage.",
                    "Commande inconnue : consulter l'aide et vérifier la documentation."
                ]
            },

            {
                heading: "13. Sécurité et bonnes habitudes",
                paragraphs: [
                    "La gestion des paquets touche directement à ton environnement informatique. Il est donc important de prendre de bonnes habitudes dès le début.",
                    "Privilégie les dépôts officiels de Termux. Évite les commandes provenant de sources inconnues, surtout lorsqu'elles téléchargent un script puis l'exécutent immédiatement.",
                    "Ne copie jamais une commande simplement parce qu'une vidéo la présente comme indispensable. Cherche à comprendre ce qu'elle fait, quels fichiers elle modifie et quelles permissions elle demande.",
                    "Ne cherche pas à obtenir les droits root pour chaque opération. La plupart des apprentissages de cette formation peuvent être réalisés sans root.",
                    "Enfin, garde ton environnement raisonnablement à jour et installe les outils progressivement. Un bon technicien ne se contente pas d'exécuter des commandes : il comprend leurs effets."
                ],
                bullets: [
                    "Utilise des sources fiables.",
                    "Comprends une commande avant de l'exécuter.",
                    "Évite les scripts inconnus exécutés à l'aveugle.",
                    "N'installe que les outils utiles à tes objectifs.",
                    "Conserve une approche progressive et prudente."
                ]
            }
        ],

        practicalWork: {
            title: "Atelier pratire et une demande de confirmation.",
                    "Lis les informations affichées avant de confirmer. Si le gestionnaire te demande de poursuivre, tu peux généralement répondre par y puis appuyer sur Entrée pour accepter.",
                    "Ne ferme pas brutalement Termux pendant une installation ou une mise à jour. Une interruption peut laisser certains fichiers dans un état incomplet."
                ],
                bullets: [
                    "Commande : pkg upgrade",
                    "Lis les informations avant de confirmer.",
                    "Prévois une connexion stable.",
                    "Évite d'interrompre une mise à jour en cours."
                ]
            },

            {
                heading: "7. La différence entre update et upgrade",
                paragraphs: [
                    "Ces deux mots se ressemblent, mais ils désignent des opérations différentes.",
                    "update signifie actualiser les informations des dépôts. Le gestionnaire apprend quelles versions sont actuellement disponibles.",
                    "upgrade signifie mettre à niveau les paquets déjà installés. Le gestionnaire peut alors télécharger et installer des versions plus récentes.",
                    "Une méthode simple consiste à retenir cette distinction : update actualise le catalogue, tandis que upgrade met à niveau les logiciels.",
                    "Dans notre travail quotidien, nous utiliserons souvent les deux commandes dans cet ordre : d'abord pkg update, puis pkg upgrade."
                ],
                bullets: [
                    "pkg update : actualiser les informations des dépôts.",
                    "pkg upgrade : mettre à jour les paquets installés.",
                    "L'ordre habituel est update puis upgrade.",
                    "Les deux commandes ne sont pas interchangeables."
                ]
            },

            {
                heading: "8. Installer un programme",
                paragraphs: [
                    "Pour installer un logiciel, tu utilises généralement la commande pkg install suivie du nom du paquet.",
                    "Par exemple, pour installer Nano, un éditeur de texte utilisable dans le terminal, tu peux saisir pkg install nano.",
                    "Le gestionnaire recherche le paquet, vérifie les dépendances et affiche les opérations qu'il souhaite effectuer.",
                    "Il peut te demander une confirmation. Lis le résumé avant de répondre. Une fois l'installation terminée, tu peux vérifier que le programme est disponible en utilisant sa commande.",
                    "Dans notre exemple, tu peux lancer nano pour ouvrir l'éditeur. Pour quitter Nano, utilise généralement Ctrl+X. Sur certains claviers virtuels Android, les touches de contrôle sont accessibles depuis la barre supplémentaire de Termux."
                ],
                bullets: [
                    "Forme générale : pkg install nom-du-paquet",
                    "Exemple : pkg install nano",
                    "Le gestionnaire installe aussi les dépendances nécessaires.",
                    "Vérifie ensuite que le programme fonctionne."
                ]
            },

            {
                heading: "9. Installer Python et Git",
                paragraphs: [
                    "Python est un langage de programmation polyvalent. Il est utilisé pour développer des scripts, automatiser des tâches, créer des applications et travailler sur des projets liés à l'intelligence artificielle.",
                    "Git est un système de gestion de versions. Il permet de suivre les modifications d'un projet, de conserver un historique et de collaborer avec d'autres développeurs.",
                    "Nous installerons ces outils dans une leçon pratique ultérieure, mais tu dois déjà comprendre leur méthode d'installation.",
                    "Pour installer Python, la commande est pkg install python. Pour installer Git, la commande est pkg install git.",
                    "Tu n'es pas obligé d'installer tous les outils possibles. Installe uniquement ceux dont tu as besoin, afin d'éviter d'encombrer ton téléphone et de consommer inutilement ton espace de stockage."
                ],
                bullets: [
                    "Python : pkg install python",
                    "Git : pkg install git",
                    "Nano : pkg install nano",
                    "N'installe pas des dizaines de paquets sans connaître leur utilité."
                ]
            },

            {
                heading: "10. Rechercher et consulter les informations d'un paquet",
                paragraphs: [
                    "Avant d'installer un logiciel, tu peux rechercher son nom dans les dépôts. Cela permet de vérifier si le paquet existe sous ce nom.",
                    "La commande pkg search suivie d'un terme permet de rechercher des paquets correspondants.",
                    "Par exemple, pkg search python recherche les paquets dont le nom ou les informations correspondent au terme Python.",
                    "Tu peux également consulter les informations d'un paquet avec pkg show suivi de son nom. Cela permet notamment d'obtenir des renseignements sur le paquet disponible.",
                    "Ces commandes sont utiles lorsque tu hésites entre plusieurs outils ou que tu veux vérifier le nom exact d'un paquet."
                ],
                bullets: [
                    "Recherche : pkg search nom",
                    "Informations : pkg show nom",
                    "Vérifie le nom exact avant l'installation.",
                    "Lis la description pour comprendre le rôle du paquet."
                ]
            },

            {
                heading: "11. Supprimer un paquet",
                paragraphs: [
                    "Il arrive qu'un logiciel ne soit plus utile. Tu peux alors le supprimer pour libérer de l'espace ou simplifier ton environnement.",
                    "La commande pkg uninstall suivie du nom du paquet permet de désinstaller un programme.",
                    "Par exemple, pkg uninstall nano demande la suppression du paquet Nano.",
                    "Avant de confirmer, lis attentivement les informations affichées. Vérifie que tu ne supprimes pas un outil dont un autre programme dépend.",
                    "La suppression d'un logiciel n'est pas une opération à effectuer au hasard. Si tu ne sais pas à quoi sert un paquet, recherche d'abord des informations fiables."
                ],
                bullets: [
                    "Forme générale : pkg uninstall nom-du-paquet",
                    "Exemple : pkg uninstall nano",
                    "Lis la liste des éléments concernés.",
                    "Ne supprime pas un paquet système sans comprendre son rôle."
                ]
            },

            {
                heading: "12. Les erreurs courantes et leurs solutions",
                paragraphs: [
                    "Une installation peut échouer pour plusieurs raisons. La première est une connexion Internet absente ou instable. Vérifie que ton téléphone peut accéder à Internet.",
                    "Une autre possibilité est l'indisponibilité temporaire d'un dépôt. Attends un moment et réessaie, sans modifier au hasard les paramètres du dépôt.",
                    "Une erreur indiquant qu'un paquet est introuvable peut être liée à un nom incorrect ou à une liste de paquets qui n'a pas été actualisée. Vérifie l'orthographe et exécute pkg update.",
                    "Si Termux manque d'espace de stockage, le téléchargement ou l'installation peut échouer. Supprime uniquement les fichiers dont tu n'as plus besoin et vérifie l'espace disponible.",
                    "Enfin, certaines commandes copiées depuis des tutoriels peuvent ne plus correspondre à la version actuelle de Termux. Consulte l'aide et les sources officielles avant de suivre une procédure inconnue."
                ],
                bullets: [
                    "Erreur réseau : vérifier la connexion Internet.",
                    "Paquet introuvable : vérifier le nom et actualiser la liste.",
                    "Dépôt inaccessible : patienter et réessayer plus tard.",
                    "Espace insuffisant : libérer prudemment du stockage.",
                    "Commande inconnue : consulter l'aide et vérifier la documentation."
                ]
            },

            {
                heading: "13. Sécurité et bonnes habitudes",
                paragraphs: [
                    "La gestion des paquets touche directement à ton environnement informatique. Il est donc important de prendre de bonnes habitudes dès le début.",
                    "Privilégie les dépôts officiels de Termux. Évite les commandes provenant de sources inconnues, surtout lorsqu'elles téléchargent un script puis l'exécutent immédiatement.",
                    "Ne copie jamais une commande simplement parce qu'une vidéo la présente comme indispensable. Cherche à comprendre ce qu'elle fait, quels fichiers elle modifie et quelles permissions elle demande.",
                    "Ne cherche pas à obtenir les droits root pour chaque opération. La plupart des apprentissages de cette formation peuvent être réalisés sans root.",
                    "Enfin, garde ton environnement raisonnablement à jour et installe les outils progressivement. Un bon technicien ne se contente pas d'exécuter des commandes : il comprend leurs effets."
                ],
                bullets: [
                    "Utilise des sources fiables.",
                    "Comprends une commande avant de l'exécuter.",
                    "Évite les scripts inconnus exécutés à l'aveugle.",
                    "N'installe que les outils utiles à tes objectifs.",
                    "Conserve une approche progressive et prudente."
                ]
            }
        ],

        practicalWork: {
            title: "Atelier prat
"use strict";

/* ==================================================
   TERMUX ACADEMY SCHOOL
   LEÇON 3 : INSTALLER ET GÉRER LES PAQUETS
================================================== */

(function () {
    const lesson = {
        id: "termux-001-l03",
        courseSlug: "maitriser-termux-debutant",
        moduleId: "termux-001-m01",
        title: "Installer et mettre à jour les paquets dans Termux",
        duration: "3 heures",
        type: "pratique",

        introduction:
            "Bienvenue dans cette troisième leçon de Termux Academy School. Tu as découvert Termux, compris le rôle du terminal et appris à utiliser tes premières commandes. Nous allons maintenant apprendre à gérer les paquets. Un paquet est un ensemble de fichiers permettant d'installer un programme ou un outil informatique. Cette compétence est fondamentale sous Linux. Elle te permettra d'installer Python pour programmer, Git pour gérer tes projets, Nano pour modifier des fichiers et de nombreux autres outils. Nous allons étudier la théorie, comprendre le fonctionnement des dépôts, apprendre à actualiser la liste des paquets, installer et supprimer des programmes, puis réaliser un atelier pratique complet.",

        objectives: [
            "Comprendre ce qu'est un paquet informatique.",
            "Comprendre le rôle d'un gestionnaire de paquets.",
            "Découvrir les dépôts logiciels de Termux.",
            "Faire la différence entre pkg et apt.",
            "Actualiser la liste des paquets disponibles.",
            "Mettre à jour les programmes installés.",
            "Installer un paquet en toute sécurité.",
            "Rechercher et consulter les informations d'un paquet.",
            "Supprimer proprement un programme.",
            "Diagnostiquer les erreurs courantes d'installation."
        ],

        sections: [
            {
                heading: "1. Pourquoi installer des paquets dans Termux ?",
                paragraphs: [
                    "À son premier démarrage, Termux fournit un environnement de base. Cet environnement contient les éléments nécessaires pour commencer à travailler, mais il ne comprend pas automatiquement tous les logiciels dont tu pourrais avoir besoin.",
                    "Imagine que tu souhaites apprendre Python. Pour écrire et exécuter certains programmes directement dans Termux, tu dois disposer de l'interpréteur Python. De la même manière, si tu veux télécharger des projets depuis GitHub, l'outil Git peut être nécessaire.",
                    "Ces outils sont distribués sous forme de paquets. Au lieu de rechercher manuellement chaque fichier sur Internet, tu peux demander à Termux de télécharger et d'installer un paquet depuis ses dépôts logiciels.",
                    "La gestion des paquets permet donc d'ajouter des fonctionnalités à ton environnement de travail. C'est une compétence que tu retrouveras dans l'administration système, le développement logiciel et de nombreux environnements professionnels."
                ],
                bullets: [
                    "Termux ne contient pas nécessairement tous les outils dès son installation.",
                    "Un paquet permet d'installer un logiciel ou un ensemble de composants.",
                    "Le gestionnaire de paquets automatise le téléchargement et l'installation.",
                    "Les paquets permettent de faire évoluer progressivement ton environnement."
                ]
            },

            {
                heading: "2. Comprendre ce qu'est un paquet informatique",
                paragraphs: [
                    "Un paquet informatique est une unité de distribution d'un logiciel. Il peut contenir un programme, des bibliothèques, des fichiers de configuration, des informations de version et des instructions nécessaires à son installation.",
                    "Prenons l'exemple de Python. Installer Python ne consiste pas simplement à placer un fichier dans un dossier. Le système doit également installer les composants nécessaires, enregistrer les fichiers au bon endroit et rendre certaines commandes accessibles depuis le terminal.",
                    "Le paquet fournit au gestionnaire les informations nécessaires pour réaliser ce travail. Il permet également de connaître la version du logiciel et les dépendances dont celui-ci a besoin.",
                    "Une dépendance est un autre paquet ou composant dont un programme a besoin pour fonctionner. Si un logiciel dépend d'une bibliothèque, le gestionnaire doit tenir compte de cette relation pendant l'installation."
                ],
                bullets: [
                    "Paquet : unité de distribution d'un logiciel.",
                    "Version : numéro permettant d'identifier une édition du logiciel.",
                    "Dépendance : composant nécessaire au fonctionnement d'un programme.",
                    "Installation : opération qui ajoute un paquet à l'environnement.",
                    "Mise à jour : opération qui installe une version plus récente."
                ]
            },

            {
                heading: "3. Comprendre le gestionnaire de paquets",
                paragraphs: [
                    "Un gestionnaire de paquets est un outil chargé de rechercher, télécharger, installer, mettre à jour et supprimer des logiciels.",
                    "Sans gestionnaire, tu devrais souvent rechercher les fichiers toi-même, vérifier leur compatibilité, comprendre leurs dépendances et effectuer manuellement plusieurs opérations. Cette méthode serait longue et augmenterait le risque d'erreur.",
                    "Dans Termux, la commande pkg est une interface simplifiée destinée à faciliter la gestion des paquets. Elle s'appuie sur le système de gestion de paquets APT.",
                    "APT est également utilisé dans plusieurs distributions Linux, notamment Debian et Ubuntu. Les commandes et les dépôts ne sont toutefois pas nécessairement identiques d'un environnement à l'autre.",
                    "Tu peux rencontrer les deux commandes pkg et apt dans les tutoriels. Dans Termux, nous utiliserons principalement pkg pour les opérations courantes, car cette interface est adaptée à cet environnement."
                ],
                bullets: [
                    "pkg est une interface pratique proposée par Termux.",
                    "APT est le système sous-jacent de gestion des paquets.",
                    "Les deux commandes permettent d'effectuer des opérations similaires.",
                    "Il faut vérifier qu'un tutoriel correspond bien à Termux."
                ]
            },

            {
                heading: "4. Comprendre les dépôts logiciels",
                paragraphs: [
                    "Un dépôt logiciel, également appelé repository, est un espace en ligne qui contient des paquets et les informations permettant de les retrouver.",
                    "Lorsque tu demandes l'installation d'un programme, Termux consulte les informations de ses dépôts, recherche le paquet correspondant, puis télécharge les fichiers nécessaires.",
                    "Les dépôts évitent de devoir chercher chaque logiciel sur des sites inconnus. Ils permettent aussi de distribuer des versions compatibles avec l'environnement Termux.",
                    "Un dépôt peut être temporairement indisponible, lent ou inaccessible à cause d'une connexion Internet instable. Dans ce cas, l'installation peut échouer même si le nom du paquet est correct.",
                    "Il est important de privilégier les dépôts officiels et les sources fiables. Ne remplace pas les adresses des dépôts par des adresses trouvées au hasard dans un commentaire ou une vidéo."
                ],
                bullets: [
                    "Un dépôt héberge des paquets et leurs informations.",
                    "Le gestionnaire consulte les dépôts pour trouver les logiciels.",
                    "Une connexion Internet est généralement nécessaire.",
                    "Un dépôt indisponible peut provoquer une erreur de téléchargement."
                ]
            },

            {
                heading: "5. Actualiser la liste des paquets",
                paragraphs: [
                    "Avant d'installer un programme, il est recommandé d'actualiser les informations concernant les paquets disponibles.",
                    "Cette opération permet au gestionnaire de récupérer les informations les plus récentes publiées dans les dépôts configurés.",
                    "Attention : actualiser la liste des paquets et mettre à jour les logiciels installés sont deux opérations différentes. La première actualise les informations du catalogue. La seconde installe les nouvelles versions des logiciels déjà présents.",
                    "Dans Termux, la commande utilisée est pkg update. Elle demande au gestionnaire de consulter les dépôts et de récupérer les informations actualisées.",
                    "Après avoir exécuté cette commande, attends que l'opération se termine. Ne ferme pas Termux pendant le téléchargement des informations."
                ],
                bullets: [
                    "Commande : pkg update",
                    "Cette commande actualise les informations des dépôts.",
                    "Elle ne signifie pas que tous les logiciels sont déjà mis à jour.",
                    "Une connexion Internet fonctionnelle est nécessaire."
                ]
            },

            {
                heading: "6. Mettre à jour les paquets installés",
                paragraphs: [
                    "Après avoir actualisé la liste des paquets, tu peux mettre à jour les logiciels présents dans ton environnement.",
                    "La commande pkg upgrade vérifie les versions installées et propose les mises à jour disponibles.",
                    "Pendant l'opération, Termux peut afficher une liste de paquets à télécharger, la quantité de données nécessaire et une demande de confirmation.",
                    "Lis les informations affichées avant de confirmer. Si le gestionnaire te demande de poursuivre, tu peux généralement répondre par y puis appuyer sur Entrée pour accepter.",
                    "Ne ferme pas brutalement Termux pendant une installation ou une mise à jour. Une interruption peut laisser certains fichiers dans un état incomplet."
                ],
                bullets: [
                    "Commande : pkg upgrade",
                    "Lis les informations avant de confirmer.",
                    "Prévois une connexion stable.",
                    "Évite d'interrompre une mise à jour en cours."
                ]
            },

            {
                heading: "7. La différence entre update et upgrade",
                paragraphs: [
                    "Ces deux mots se ressemblent, mais ils désignent des opérations différentes.",
                    "update signifie actualiser les informations des dépôts. Le gestionnaire apprend quelles versions sont actuellement disponibles.",
                    "upgrade signifie mettre à niveau les paquets déjà installés. Le gestionnaire peut alors télécharger et installer des versions plus récentes.",
                    "Une méthode simple consiste à retenir cette distinction : update actualise le catalogue, tandis que upgrade met à niveau les logiciels.",
                    "Dans notre travail quotidien, nous utiliserons souvent les deux commandes dans cet ordre : d'abord pkg update, puis pkg upgrade."
                ],
                bullets: [
                    "pkg update : actualiser les informations des dépôts.",
                    "pkg upgrade : mettre à jour les paquets installés.",
                    "L'ordre habituel est update puis upgrade.",
                    "Les deux commandes ne sont pas interchangeables."
                ]
            },

            {
                heading: "8. Installer un programme",
                paragraphs: [
                    "Pour installer un logiciel, tu utilises généralement la commande pkg install suivie du nom du paquet.",
                    "Par exemple, pour installer Nano, un éditeur de texte utilisable dans le terminal, tu peux saisir pkg install nano.",
                    "Le gestionnaire recherche le paquet, vérifie les dépendances et affiche les opérations qu'il souhaite effectuer.",
                    "Il peut te demander une confirmation. Lis le résumé avant de répondre. Une fois l'installation terminée, tu peux vérifier que le programme est disponible en utilisant sa commande.",
                    "Dans notre exemple, tu peux lancer nano pour ouvrir l'éditeur. Pour quitter Nano, utilise généralement Ctrl+X. Sur certains claviers virtuels Android, les touches de contrôle sont accessibles depuis la barre supplémentaire de Termux."
                ],
                bullets: [
                    "Forme générale : pkg install nom-du-paquet",
                    "Exemple : pkg install nano",
                    "Le gestionnaire installe aussi les dépendances nécessaires.",
                    "Vérifie ensuite que le programme fonctionne."
                ]
            },

            {
                heading: "9. Installer Python et Git",
                paragraphs: [
                    "Python est un langage de programmation polyvalent. Il est utilisé pour développer des scripts, automatiser des tâches, créer des applications et travailler sur des projets liés à l'intelligence artificielle.",
                    "Git est un système de gestion de versions. Il permet de suivre les modifications d'un projet, de conserver un historique et de collaborer avec d'autres développeurs.",
                    "Nous installerons ces outils dans une leçon pratique ultérieure, mais tu dois déjà comprendre leur méthode d'installation.",
                    "Pour installer Python, la commande est pkg install python. Pour installer Git, la commande est pkg install git.",
                    "Tu n'es pas obligé d'installer tous les outils possibles. Installe uniquement ceux dont tu as besoin, afin d'éviter d'encombrer ton téléphone et de consommer inutilement ton espace de stockage."
                ],
                bullets: [
                    "Python : pkg install python",
                    "Git : pkg install git",
                    "Nano : pkg install nano",
                    "N'installe pas des dizaines de paquets sans connaître leur utilité."
                ]
            },

            {
                heading: "10. Rechercher et consulter les informations d'un paquet",
                paragraphs: [
                    "Avant d'installer un logiciel, tu peux rechercher son nom dans les dépôts. Cela permet de vérifier si le paquet existe sous ce nom.",
                    "La commande pkg search suivie d'un terme permet de rechercher des paquets correspondants.",
                    "Par exemple, pkg search python recherche les paquets dont le nom ou les informations correspondent au terme Python.",
                    "Tu peux également consulter les informations d'un paquet avec pkg show suivi de son nom. Cela permet notamment d'obtenir des renseignements sur le paquet disponible.",
                    "Ces commandes sont utiles lorsque tu hésites entre plusieurs outils ou que tu veux vérifier le nom exact d'un paquet."
                ],
                bullets: [
                    "Recherche : pkg search nom",
                    "Informations : pkg show nom",
                    "Vérifie le nom exact avant l'installation.",
                    "Lis la description pour comprendre le rôle du paquet."
                ]
            },

            {
                heading: "11. Supprimer un paquet",
                paragraphs: [
                    "Il arrive qu'un logiciel ne soit plus utile. Tu peux alors le supprimer pour libérer de l'espace ou simplifier ton environnement.",
                    "La commande pkg uninstall suivie du nom du paquet permet de désinstaller un programme.",
                    "Par exemple, pkg uninstall nano demande la suppression du paquet Nano.",
                    "Avant de confirmer, lis attentivement les informations affichées. Vérifie que tu ne supprimes pas un outil dont un autre programme dépend.",
                    "La suppression d'un logiciel n'est pas une opération à effectuer au hasard. Si tu ne sais pas à quoi sert un paquet, recherche d'abord des informations fiables."
                ],
                bullets: [
                    "Forme générale : pkg uninstall nom-du-paquet",
                    "Exemple : pkg uninstall nano",
                    "Lis la liste des éléments concernés.",
                    "Ne supprime pas un paquet système sans comprendre son rôle."
                ]
            },

            {
                heading: "12. Les erreurs courantes et leurs solutions",
                paragraphs: [
                    "Une installation peut échouer pour plusieurs raisons. La première est une connexion Internet absente ou instable. Vérifie que ton téléphone peut accéder à Internet.",
                    "Une autre possibilité est l'indisponibilité temporaire d'un dépôt. Attends un moment et réessaie, sans modifier au hasard les paramètres du dépôt.",
                    "Une erreur indiquant qu'un paquet est introuvable peut être liée à un nom incorrect ou à une liste de paquets qui n'a pas été actualisée. Vérifie l'orthographe et exécute pkg update.",
                    "Si Termux manque d'espace de stockage, le téléchargement ou l'installation peut échouer. Supprime uniquement les fichiers dont tu n'as plus besoin et vérifie l'espace disponible.",
                    "Enfin, certaines commandes copiées depuis des tutoriels peuvent ne plus correspondre à la version actuelle de Termux. Consulte l'aide et les sources officielles avant de suivre une procédure inconnue."
                ],
                bullets: [
                    "Erreur réseau : vérifier la connexion Internet.",
                    "Paquet introuvable : vérifier le nom et actualiser la liste.",
                    "Dépôt inaccessible : patienter et réessayer plus tard.",
                    "Espace insuffisant : libérer prudemment du stockage.",
                    "Commande inconnue : consulter l'aide et vérifier la documentation."
                ]
            },

            {
                heading: "13. Sécurité et bonnes habitudes",
                paragraphs: [
                    "La gestion des paquets touche directement à ton environnement informatique. Il est donc important de prendre de bonnes habitudes dès le début.",
                    "Privilégie les dépôts officiels de Termux. Évite les commandes provenant de sources inconnues, surtout lorsqu'elles téléchargent un script puis l'exécutent immédiatement.",
                    "Ne copie jamais une commande simplement parce qu'une vidéo la présente comme indispensable. Cherche à comprendre ce qu'elle fait, quels fichiers elle modifie et quelles permissions elle demande.",
                    "Ne cherche pas à obtenir les droits root pour chaque opération. La plupart des apprentissages de cette formation peuvent être réalisés sans root.",
                    "Enfin, garde ton environnement raisonnablement à jour et installe les outils progressivement. Un bon technicien ne se contente pas d'exécuter des commandes : il comprend leurs effets."
                ],
                bullets: [
                    "Utilise des sources fiables.",
                    "Comprends une commande avant de l'exécuter.",
                    "Évite les scripts inconnus exécutés à l'aveugle.",
                    "N'installe que les outils utiles à tes objectifs.",
                    "Conserve une approche progressive et prudente."
                ]
            }
        ],

        practicalWork: {
            title: "Atelier prat
"use strict";

/* ==================================================
   TERMUX ACADEMY SCHOOL
   LEÇON 3 : INSTALLER ET GÉRER LES PAQUETS
================================================== */

(function () {
    const lesson = {
        id: "termux-001-l03",
        courseSlug: "maitriser-termux-debutant",
        moduleId: "termux-001-m01",
        title: "Installer et mettre à jour les paquets dans Termux",
        duration: "3 heures",
        type: "pratique",

        introduction:
            "Bienvenue dans cette troisième leçon de Termux Academy School. Tu as découvert Termux, compris le rôle du terminal et appris à utiliser tes premières commandes. Nous allons maintenant apprendre à gérer les paquets. Un paquet est un ensemble de fichiers permettant d'installer un programme ou un outil informatique. Cette compétence est fondamentale sous Linux. Elle te permettra d'installer Python pour programmer, Git pour gérer tes projets, Nano pour modifier des fichiers et de nombreux autres outils. Nous allons étudier la théorie, comprendre le fonctionnement des dépôts, apprendre à actualiser la liste des paquets, installer et supprimer des programmes, puis réaliser un atelier pratique complet.",

        objectives: [
            "Comprendre ce qu'est un paquet informatique.",
            "Comprendre le rôle d'un gestionnaire de paquets.",
            "Découvrir les dépôts logiciels de Termux.",
            "Faire la différence entre pkg et apt.",
            "Actualiser la liste des paquets disponibles.",
            "Mettre à jour les programmes installés.",
            "Installer un paquet en toute sécurité.",
            "Rechercher et consulter les informations d'un paquet.",
            "Supprimer proprement un programme.",
            "Diagnostiquer les erreurs courantes d'installation."
        ],

        sections: [
            {
                heading: "1. Pourquoi installer des paquets dans Termux ?",
                paragraphs: [
                    "À son premier démarrage, Termux fournit un environnement de base. Cet environnement contient les éléments nécessaires pour commencer à travailler, mais il ne comprend pas automatiquement tous les logiciels dont tu pourrais avoir besoin.",
                    "Imagine que tu souhaites apprendre Python. Pour écrire et exécuter certains programmes directement dans Termux, tu dois disposer de l'interpréteur Python. De la même manière, si tu veux télécharger des projets depuis GitHub, l'outil Git peut être nécessaire.",
                    "Ces outils sont distribués sous forme de paquets. Au lieu de rechercher manuellement chaque fichier sur Internet, tu peux demander à Termux de télécharger et d'installer un paquet depuis ses dépôts logiciels.",
                    "La gestion des paquets permet donc d'ajouter des fonctionnalités à ton environnement de travail. C'est une compétence que tu retrouveras dans l'administration système, le développement logiciel et de nombreux environnements professionnels."
                ],
                bullets: [
                    "Termux ne contient pas nécessairement tous les outils dès son installation.",
                    "Un paquet permet d'installer un logiciel ou un ensemble de composants.",
                    "Le gestionnaire de paquets automatise le téléchargement et l'installation.",
                    "Les paquets permettent de faire évoluer progressivement ton environnement."
                ]
            },

            {
                heading: "2. Comprendre ce qu'est un paquet informatique",
                paragraphs: [
                    "Un paquet informatique est une unité de distribution d'un logiciel. Il peut contenir un programme, des bibliothèques, des fichiers de configuration, des informations de version et des instructions nécessaires à son installation.",
                    "Prenons l'exemple de Python. Installer Python ne consiste pas simplement à placer un fichier dans un dossier. Le système doit également installer les composants nécessaires, enregistrer les fichiers au bon endroit et rendre certaines commandes accessibles depuis le terminal.",
                    "Le paquet fournit au gestionnaire les informations nécessaires pour réaliser ce travail. Il permet également de connaître la version du logiciel et les dépendances dont celui-ci a besoin.",
                    "Une dépendance est un autre paquet ou composant dont un programme a besoin pour fonctionner. Si un logiciel dépend d'une bibliothèque, le gestionnaire doit tenir compte de cette relation pendant l'installation."
                ],
                bullets: [
                    "Paquet : unité de distribution d'un logiciel.",
                    "Version : numéro permettant d'identifier une édition du logiciel.",
                    "Dépendance : composant nécessaire au fonctionnement d'un programme.",
                    "Installation : opération qui ajoute un paquet à l'environnement.",
                    "Mise à jour : opération qui installe une version plus récente."
                ]
            },

            {
                heading: "3. Comprendre le gestionnaire de paquets",
                paragraphs: [
                    "Un gestionnaire de paquets est un outil chargé de rechercher, télécharger, installer, mettre à jour et supprimer des logiciels.",
                    "Sans gestionnaire, tu devrais souvent rechercher les fichiers toi-même, vérifier leur compatibilité, comprendre leurs dépendances et effectuer manuellement plusieurs opérations. Cette méthode serait longue et augmenterait le risque d'erreur.",
                    "Dans Termux, la commande pkg est une interface simplifiée destinée à faciliter la gestion des paquets. Elle s'appuie sur le système de gestion de paquets APT.",
                    "APT est également utilisé dans plusieurs distributions Linux, notamment Debian et Ubuntu. Les commandes et les dépôts ne sont toutefois pas nécessairement identiques d'un environnement à l'autre.",
                    "Tu peux rencontrer les deux commandes pkg et apt dans les tutoriels. Dans Termux, nous utiliserons principalement pkg pour les opérations courantes, car cette interface est adaptée à cet environnement."
                ],
                bullets: [
                    "pkg est une interface pratique proposée par Termux.",
                    "APT est le système sous-jacent de gestion des paquets.",
                    "Les deux commandes permettent d'effectuer des opérations similaires.",
                    "Il faut vérifier qu'un tutoriel correspond bien à Termux."
                ]
            },

            {
                heading: "4. Comprendre les dépôts logiciels",
                paragraphs: [
                    "Un dépôt logiciel, également appelé repository, est un espace en ligne qui contient des paquets et les informations permettant de les retrouver.",
                    "Lorsque tu demandes l'installation d'un programme, Termux consulte les informations de ses dépôts, recherche le paquet correspondant, puis télécharge les fichiers nécessaires.",
                    "Les dépôts évitent de devoir chercher chaque logiciel sur des sites inconnus. Ils permettent aussi de distribuer des versions compatibles avec l'environnement Termux.",
                    "Un dépôt peut être temporairement indisponible, lent ou inaccessible à cause d'une connexion Internet instable. Dans ce cas, l'installation peut échouer même si le nom du paquet est correct.",
                    "Il est important de privilégier les dépôts officiels et les sources fiables. Ne remplace pas les adresses des dépôts par des adresses trouvées au hasard dans un commentaire ou une vidéo."
                ],
                bullets: [
                    "Un dépôt héberge des paquets et leurs informations.",
                    "Le gestionnaire consulte les dépôts pour trouver les logiciels.",
                    "Une connexion Internet est généralement nécessaire.",
                    "Un dépôt indisponible peut provoquer une erreur de téléchargement."
                ]
            },

            {
                heading: "5. Actualiser la liste des paquets",
                paragraphs: [
                    "Avant d'installer un programme, il est recommandé d'actualiser les informations concernant les paquets disponibles.",
                    "Cette opération permet au gestionnaire de récupérer les informations les plus récentes publiées dans les dépôts configurés.",
                    "Attention : actualiser la liste des paquets et mettre à jour les logiciels installés sont deux opérations différentes. La première actualise les informations du catalogue. La seconde installe les nouvelles versions des logiciels déjà présents.",
                    "Dans Termux, la commande utilisée est pkg update. Elle demande au gestionnaire de consulter les dépôts et de récupérer les informations actualisées.",
                    "Après avoir exécuté cette commande, attends que l'opération se termine. Ne ferme pas Termux pendant le téléchargement des informations."
                ],
                bullets: [
                    "Commande : pkg update",
                    "Cette commande actualise les informations des dépôts.",
                    "Elle ne signifie pas que tous les logiciels sont déjà mis à jour.",
                    "Une connexion Internet fonctionnelle est nécessaire."
                ]
            },

            {
                heading: "6. Mettre à jour les paquets installés",
                paragraphs: [
                    "Après avoir actualisé la liste des paquets, tu peux mettre à jour les logiciels présents dans ton environnement.",
                    "La commande pkg upgrade vérifie les versions installées et propose les mises à jour disponibles.",
                    "Pendant l'opération, Termux peut afficher une liste de paquets à télécharger, la quantité de données nécessaire et une demande de confirmation.",
                    "Lis les informations affichées avant de confirmer. Si le gestionnaire te demande de poursuivre, tu peux généralement répondre par y puis appuyer sur Entrée pour accepter.",
                    "Ne ferme pas brutalement Termux pendant une installation ou une mise à jour. Une interruption peut laisser certains fichiers dans un état incomplet."
                ],
                bullets: [
                    "Commande : pkg upgrade",
                    "Lis les informations avant de confirmer.",
                    "Prévois une connexion stable.",
                    "Évite d'interrompre une mise à jour en cours."
                ]
            },

            {
                heading: "7. La différence entre update et upgrade",
                paragraphs: [
                    "Ces deux mots se ressemblent, mais ils désignent des opérations différentes.",
                    "update signifie actualiser les informations des dépôts. Le gestionnaire apprend quelles versions sont actuellement disponibles.",
                    "upgrade signifie mettre à niveau les paquets déjà installés. Le gestionnaire peut alors télécharger et installer des versions plus récentes.",
                    "Une méthode simple consiste à retenir cette distinction : update actualise le catalogue, tandis que upgrade met à niveau les logiciels.",
                    "Dans notre travail quotidien, nous utiliserons souvent les deux commandes dans cet ordre : d'abord pkg update, puis pkg upgrade."
                ],
                bullets: [
                    "pkg update : actualiser les informations des dépôts.",
                    "pkg upgrade : mettre à jour les paquets installés.",
                    "L'ordre habituel est update puis upgrade.",
                    "Les deux commandes ne sont pas interchangeables."
                ]
            },

            {
                heading: "8. Installer un programme",
                paragraphs: [
                    "Pour installer un logiciel, tu utilises généralement la commande pkg install suivie du nom du paquet.",
                    "Par exemple, pour installer Nano, un éditeur de texte utilisable dans le terminal, tu peux saisir pkg install nano.",
                    "Le gestionnaire recherche le paquet, vérifie les dépendances et affiche les opérations qu'il souhaite effectuer.",
                    "Il peut te demander une confirmation. Lis le résumé avant de répondre. Une fois l'installation terminée, tu peux vérifier que le programme est disponible en utilisant sa commande.",
                    "Dans notre exemple, tu peux lancer nano pour ouvrir l'éditeur. Pour quitter Nano, utilise généralement Ctrl+X. Sur certains claviers virtuels Android, les touches de contrôle sont accessibles depuis la barre supplémentaire de Termux."
                ],
                bullets: [
                    "Forme générale : pkg install nom-du-paquet",
                    "Exemple : pkg install nano",
                    "Le gestionnaire installe aussi les dépendances nécessaires.",
                    "Vérifie ensuite que le programme fonctionne."
                ]
            },

            {
                heading: "9. Installer Python et Git",
                paragraphs: [
                    "Python est un langage de programmation polyvalent. Il est utilisé pour développer des scripts, automatiser des tâches, créer des applications et travailler sur des projets liés à l'intelligence artificielle.",
                    "Git est un système de gestion de versions. Il permet de suivre les modifications d'un projet, de conserver un historique et de collaborer avec d'autres développeurs.",
                    "Nous installerons ces outils dans une leçon pratique ultérieure, mais tu dois déjà comprendre leur méthode d'installation.",
                    "Pour installer Python, la commande est pkg install python. Pour installer Git, la commande est pkg install git.",
                    "Tu n'es pas obligé d'installer tous les outils possibles. Installe uniquement ceux dont tu as besoin, afin d'éviter d'encombrer ton téléphone et de consommer inutilement ton espace de stockage."
                ],
                bullets: [
                    "Python : pkg install python",
                    "Git : pkg install git",
                    "Nano : pkg install nano",
                    "N'installe pas des dizaines de paquets sans connaître leur utilité."
                ]
            },

            {
                heading: "10. Rechercher et consulter les informations d'un paquet",
                paragraphs: [
                    "Avant d'installer un logiciel, tu peux rechercher son nom dans les dépôts. Cela permet de vérifier si le paquet existe sous ce nom.",
                    "La commande pkg search suivie d'un terme permet de rechercher des paquets correspondants.",
                    "Par exemple, pkg search python recherche les paquets dont le nom ou les informations correspondent au terme Python.",
                    "Tu peux également consulter les informations d'un paquet avec pkg show suivi de son nom. Cela permet notamment d'obtenir des renseignements sur le paquet disponible.",
                    "Ces commandes sont utiles lorsque tu hésites entre plusieurs outils ou que tu veux vérifier le nom exact d'un paquet."
                ],
                bullets: [
                    "Recherche : pkg search nom",
                    "Informations : pkg show nom",
                    "Vérifie le nom exact avant l'installation.",
                    "Lis la description pour comprendre le rôle du paquet."
                ]
            },

            {
                heading: "11. Supprimer un paquet",
                paragraphs: [
                    "Il arrive qu'un logiciel ne soit plus utile. Tu peux alors le supprimer pour libérer de l'espace ou simplifier ton environnement.",
                    "La commande pkg uninstall suivie du nom du paquet permet de désinstaller un programme.",
                    "Par exemple, pkg uninstall nano demande la suppression du paquet Nano.",
                    "Avant de confirmer, lis attentivement les informations affichées. Vérifie que tu ne supprimes pas un outil dont un autre programme dépend.",
                    "La suppression d'un logiciel n'est pas une opération à effectuer au hasard. Si tu ne sais pas à quoi sert un paquet, recherche d'abord des informations fiables."
                ],
                bullets: [
                    "Forme générale : pkg uninstall nom-du-paquet",
                    "Exemple : pkg uninstall nano",
                    "Lis la liste des éléments concernés.",
                    "Ne supprime pas un paquet système sans comprendre son rôle."
                ]
            },

            {
                heading: "12. Les erreurs courantes et leurs solutions",
                paragraphs: [
                    "Une installation peut échouer pour plusieurs raisons. La première est une connexion Internet absente ou instable. Vérifie que ton téléphone peut accéder à Internet.",
                    "Une autre possibilité est l'indisponibilité temporaire d'un dépôt. Attends un moment et réessaie, sans modifier au hasard les paramètres du dépôt.",
                    "Une erreur indiquant qu'un paquet est introuvable peut être liée à un nom incorrect ou à une liste de paquets qui n'a pas été actualisée. Vérifie l'orthographe et exécute pkg update.",
                    "Si Termux manque d'espace de stockage, le téléchargement ou l'installation peut échouer. Supprime uniquement les fichiers dont tu n'as plus besoin et vérifie l'espace disponible.",
                    "Enfin, certaines commandes copiées depuis des tutoriels peuvent ne plus correspondre à la version actuelle de Termux. Consulte l'aide et les sources officielles avant de suivre une procédure inconnue."
                ],
                bullets: [
                    "Erreur réseau : vérifier la connexion Internet.",
                    "Paquet introuvable : vérifier le nom et actualiser la liste.",
                    "Dépôt inaccessible : patienter et réessayer plus tard.",
                    "Espace insuffisant : libérer prudemment du stockage.",
                    "Commande inconnue : consulter l'aide et vérifier la documentation."
                ]
            },

            {
                heading: "13. Sécurité et bonnes habitudes",
                paragraphs: [
                    "La gestion des paquets touche directement à ton environnement informatique. Il est donc important de prendre de bonnes habitudes dès le début.",
                    "Privilégie les dépôts officiels de Termux. Évite les commandes provenant de sources inconnues, surtout lorsqu'elles téléchargent un script puis l'exécutent immédiatement.",
                    "Ne copie jamais une commande simplement parce qu'une vidéo la présente comme indispensable. Cherche à comprendre ce qu'elle fait, quels fichiers elle modifie et quelles permissions elle demande.",
                    "Ne cherche pas à obtenir les droits root pour chaque opération. La plupart des apprentissages de cette formation peuvent être réalisés sans root.",
                    "Enfin, garde ton environnement raisonnablement à jour et installe les outils progressivement. Un bon technicien ne se contente pas d'exécuter des commandes : il comprend leurs effets."
                ],
                bullets: [
                    "Utilise des sources fiables.",
                    "Comprends une commande avant de l'exécuter.",
                    "Évite les scripts inconnus exécutés à l'aveugle.",
                    "N'installe que les outils utiles à tes objectifs.",
                    "Conserve une approche progressive et prudente."
                ]
            }
        ],

        practicalWork: {
            title: "Atelier prat
"use strict";

/* ==================================================
   TERMUX ACADEMY SCHOOL
   LEÇON 3 : INSTALLER ET GÉRER LES PAQUETS
================================================== */

(function () {
    const lesson = {
        id: "termux-001-l03",
        courseSlug: "maitriser-termux-debutant",
        moduleId: "termux-001-m01",
        title: "Installer et mettre à jour les paquets dans Termux",
        duration: "3 heures",
        type: "pratique",

        introduction:
            "Bienvenue dans cette troisième leçon de Termux Academy School. Tu as découvert Termux, compris le rôle du terminal et appris à utiliser tes premières commandes. Nous allons maintenant apprendre à gérer les paquets. Un paquet est un ensemble de fichiers permettant d'installer un programme ou un outil informatique. Cette compétence est fondamentale sous Linux. Elle te permettra d'installer Python pour programmer, Git pour gérer tes projets, Nano pour modifier des fichiers et de nombreux autres outils. Nous allons étudier la théorie, comprendre le fonctionnement des dépôts, apprendre à actualiser la liste des paquets, installer et supprimer des programmes, puis réaliser un atelier pratique complet.",

        objectives: [
            "Comprendre ce qu'est un paquet informatique.",
            "Comprendre le rôle d'un gestionnaire de paquets.",
            "Découvrir les dépôts logiciels de Termux.",
            "Faire la différence entre pkg et apt.",
            "Actualiser la liste des paquets disponibles.",
            "Mettre à jour les programmes installés.",
            "Installer un paquet en toute sécurité.",
            "Rechercher et consulter les informations d'un paquet.",
            "Supprimer proprement un programme.",
            "Diagnostiquer les erreurs courantes d'installation."
        ],

        sections: [
            {
                heading: "1. Pourquoi installer des paquets dans Termux ?",
                paragraphs: [
                    "À son premier démarrage, Termux fournit un environnement de base. Cet environnement contient les éléments nécessaires pour commencer à travailler, mais il ne comprend pas automatiquement tous les logiciels dont tu pourrais avoir besoin.",
                    "Imagine que tu souhaites apprendre Python. Pour écrire et exécuter certains programmes directement dans Termux, tu dois disposer de l'interpréteur Python. De la même manière, si tu veux télécharger des projets depuis GitHub, l'outil Git peut être nécessaire.",
                    "Ces outils sont distribués sous forme de paquets. Au lieu de rechercher manuellement chaque fichier sur Internet, tu peux demander à Termux de télécharger et d'installer un paquet depuis ses dépôts logiciels.",
                    "La gestion des paquets permet donc d'ajouter des fonctionnalités à ton environnement de travail. C'est une compétence que tu retrouveras dans l'administration système, le développement logiciel et de nombreux environnements professionnels."
                ],
                bullets: [
                    "Termux ne contient pas nécessairement tous les outils dès son installation.",
                    "Un paquet permet d'installer un logiciel ou un ensemble de composants.",
                    "Le gestionnaire de paquets automatise le téléchargement et l'installation.",
                    "Les paquets permettent de faire évoluer progressivement ton environnement."
                ]
            },

            {
                heading: "2. Comprendre ce qu'est un paquet informatique",
                paragraphs: [
                    "Un paquet informatique est une unité de distribution d'un logiciel. Il peut contenir un programme, des bibliothèques, des fichiers de configuration, des informations de version et des instructions nécessaires à son installation.",
                    "Prenons l'exemple de Python. Installer Python ne consiste pas simplement à placer un fichier dans un dossier. Le système doit également installer les composants nécessaires, enregistrer les fichiers au bon endroit et rendre certaines commandes accessibles depuis le terminal.",
                    "Le paquet fournit au gestionnaire les informations nécessaires pour réaliser ce travail. Il permet également de connaître la version du logiciel et les dépendances dont celui-ci a besoin.",
                    "Une dépendance est un autre paquet ou composant dont un programme a besoin pour fonctionner. Si un logiciel dépend d'une bibliothèque, le gestionnaire doit tenir compte de cette relation pendant l'installation."
                ],
                bullets: [
                    "Paquet : unité de distribution d'un logiciel.",
                    "Version : numéro permettant d'identifier une édition du logiciel.",
                    "Dépendance : composant nécessaire au fonctionnement d'un programme.",
                    "Installation : opération qui ajoute un paquet à l'environnement.",
                    "Mise à jour : opération qui installe une version plus récente."
                ]
            },

            {
                heading: "3. Comprendre le gestionnaire de paquets",
                paragraphs: [
                    "Un gestionnaire de paquets est un outil chargé de rechercher, télécharger, installer, mettre à jour et supprimer des logiciels.",
                    "Sans gestionnaire, tu devrais souvent rechercher les fichiers toi-même, vérifier leur compatibilité, comprendre leurs dépendances et effectuer manuellement plusieurs opérations. Cette méthode serait longue et augmenterait le risque d'erreur.",
                    "Dans Termux, la commande pkg est une interface simplifiée destinée à faciliter la gestion des paquets. Elle s'appuie sur le système de gestion de paquets APT.",
                    "APT est également utilisé dans plusieurs distributions Linux, notamment Debian et Ubuntu. Les commandes et les dépôts ne sont toutefois pas nécessairement identiques d'un environnement à l'autre.",
                    "Tu peux rencontrer les deux commandes pkg et apt dans les tutoriels. Dans Termux, nous utiliserons principalement pkg pour les opérations courantes, car cette interface est adaptée à cet environnement."
                ],
                bullets: [
                    "pkg est une interface pratique proposée par Termux.",
                    "APT est le système sous-jacent de gestion des paquets.",
                    "Les deux commandes permettent d'effectuer des opérations similaires.",
                    "Il faut vérifier qu'un tutoriel correspond bien à Termux."
                ]
            },

            {
                heading: "4. Comprendre les dépôts logiciels",
                paragraphs: [
                    "Un dépôt logiciel, également appelé repository, est un espace en ligne qui contient des paquets et les informations permettant de les retrouver.",
                    "Lorsque tu demandes l'installation d'un programme, Termux consulte les informations de ses dépôts, recherche le paquet correspondant, puis télécharge les fichiers nécessaires.",
                    "Les dépôts évitent de devoir chercher chaque logiciel sur des sites inconnus. Ils permettent aussi de distribuer des versions compatibles avec l'environnement Termux.",
                    "Un dépôt peut être temporairement indisponible, lent ou inaccessible à cause d'une connexion Internet instable. Dans ce cas, l'installation peut échouer même si le nom du paquet est correct.",
                    "Il est important de privilégier les dépôts officiels et les sources fiables. Ne remplace pas les adresses des dépôts par des adresses trouvées au hasard dans un commentaire ou une vidéo."
                ],
                bullets: [
                    "Un dépôt héberge des paquets et leurs informations.",
                    "Le gestionnaire consulte les dépôts pour trouver les logiciels.",
                    "Une connexion Internet est généralement nécessaire.",
                    "Un dépôt indisponible peut provoquer une erreur de téléchargement."
                ]
            },

            {
                heading: "5. Actualiser la liste des paquets",
                paragraphs: [
                    "Avant d'installer un programme, il est recommandé d'actualiser les informations concernant les paquets disponibles.",
                    "Cette opération permet au gestionnaire de récupérer les informations les plus récentes publiées dans les dépôts configurés.",
                    "Attention : actualiser la liste des paquets et mettre à jour les logiciels installés sont deux opérations différentes. La première actualise les informations du catalogue. La seconde installe les nouvelles versions des logiciels déjà présents.",
                    "Dans Termux, la commande utilisée est pkg update. Elle demande au gestionnaire de consulter les dépôts et de récupérer les informations actualisées.",
                    "Après avoir exécuté cette commande, attends que l'opération se termine. Ne ferme pas Termux pendant le téléchargement des informations."
                ],
                bullets: [
                    "Commande : pkg update",
                    "Cette commande actualise les informations des dépôts.",
                    "Elle ne signifie pas que tous les logiciels sont déjà mis à jour.",
                    "Une connexion Internet fonctionnelle est nécessaire."
                ]
            },

            {
                heading: "6. Mettre à jour les paquets installés",
                paragraphs: [
                    "Après avoir actualisé la liste des paquets, tu peux mettre à jour les logiciels présents dans ton environnement.",
                    "La commande pkg upgrade vérifie les versions installées et propose les mises à jour disponibles.",
                    "Pendant l'opération, Termux peut afficher une liste de paquets à télécharger, la quantité de données nécessaire et une demande de confirmation.",
                    "Lis les informations affichées avant de confirmer. Si le gestionnaire te demande de poursuivre, tu peux généralement répondre par y puis appuyer sur Entrée pour accepter.",
                    "Ne ferme pas brutalement Termux pendant une installation ou une mise à jour. Une interruption peut laisser certains fichiers dans un état incomplet."
                ],
                bullets: [
                    "Commande : pkg upgrade",
                    "Lis les informations avant de confirmer.",
                    "Prévois une connexion stable.",
                    "Évite d'interrompre une mise à jour en cours."
                ]
            },

            {
                heading: "7. La différence entre update et upgrade",
                paragraphs: [
                    "Ces deux mots se ressemblent, mais ils désignent des opérations différentes.",
                    "update signifie actualiser les informations des dépôts. Le gestionnaire apprend quelles versions sont actuellement disponibles.",
                    "upgrade signifie mettre à niveau les paquets déjà installés. Le gestionnaire peut alors télécharger et installer des versions plus récentes.",
                    "Une méthode simple consiste à retenir cette distinction : update actualise le catalogue, tandis que upgrade met à niveau les logiciels.",
                    "Dans notre travail quotidien, nous utiliserons souvent les deux commandes dans cet ordre : d'abord pkg update, puis pkg upgrade."
                ],
                bullets: [
                    "pkg update : actualiser les informations des dépôts.",
                    "pkg upgrade : mettre à jour les paquets installés.",
                    "L'ordre habituel est update puis upgrade.",
                    "Les deux commandes ne sont pas interchangeables."
                ]
            },

            {
                heading: "8. Installer un programme",
                paragraphs: [
                    "Pour installer un logiciel, tu utilises généralement la commande pkg install suivie du nom du paquet.",
                    "Par exemple, pour installer Nano, un éditeur de texte utilisable dans le terminal, tu peux saisir pkg install nano.",
                    "Le gestionnaire recherche le paquet, vérifie les dépendances et affiche les opérations qu'il souhaite effectuer.",
                    "Il peut te demander une confirmation. Lis le résumé avant de répondre. Une fois l'installation terminée, tu peux vérifier que le programme est disponible en utilisant sa commande.",
                    "Dans notre exemple, tu peux lancer nano pour ouvrir l'éditeur. Pour quitter Nano, utilise généralement Ctrl+X. Sur certains claviers virtuels Android, les touches de contrôle sont accessibles depuis la barre supplémentaire de Termux."
                ],
                bullets: [
                    "Forme générale : pkg install nom-du-paquet",
                    "Exemple : pkg install nano",
                    "Le gestionnaire installe aussi les dépendances nécessaires.",
                    "Vérifie ensuite que le programme fonctionne."
                ]
            },

            {
                heading: "9. Installer Python et Git",
                paragraphs: [
                    "Python est un langage de programmation polyvalent. Il est utilisé pour développer des scripts, automatiser des tâches, créer des applications et travailler sur des projets liés à l'intelligence artificielle.",
                    "Git est un système de gestion de versions. Il permet de suivre les modifications d'un projet, de conserver un historique et de collaborer avec d'autres développeurs.",
                    "Nous installerons ces outils dans une leçon pratique ultérieure, mais tu dois déjà comprendre leur méthode d'installation.",
                    "Pour installer Python, la commande est pkg install python. Pour installer Git, la commande est pkg install git.",
                    "Tu n'es pas obligé d'installer tous les outils possibles. Installe uniquement ceux dont tu as besoin, afin d'éviter d'encombrer ton téléphone et de consommer inutilement ton espace de stockage."
                ],
                bullets: [
                    "Python : pkg install python",
                    "Git : pkg install git",
                    "Nano : pkg install nano",
                    "N'installe pas des dizaines de paquets sans connaître leur utilité."
                ]
            },

            {
                heading: "10. Rechercher et consulter les informations d'un paquet",
                paragraphs: [
                    "Avant d'installer un logiciel, tu peux rechercher son nom dans les dépôts. Cela permet de vérifier si le paquet existe sous ce nom.",
                    "La commande pkg search suivie d'un terme permet de rechercher des paquets correspondants.",
                    "Par exemple, pkg search python recherche les paquets dont le nom ou les informations correspondent au terme Python.",
                    "Tu peux également consulter les informations d'un paquet avec pkg show suivi de son nom. Cela permet notamment d'obtenir des renseignements sur le paquet disponible.",
                    "Ces commandes sont utiles lorsque tu hésites entre plusieurs outils ou que tu veux vérifier le nom exact d'un paquet."
                ],
                bullets: [
                    "Recherche : pkg search nom",
                    "Informations : pkg show nom",
                    "Vérifie le nom exact avant l'installation.",
                    "Lis la description pour comprendre le rôle du paquet."
                ]
            },

            {
                heading: "11. Supprimer un paquet",
                paragraphs: [
                    "Il arrive qu'un logiciel ne soit plus utile. Tu peux alors le supprimer pour libérer de l'espace ou simplifier ton environnement.",
                    "La commande pkg uninstall suivie du nom du paquet permet de désinstaller un programme.",
                    "Par exemple, pkg uninstall nano demande la suppression du paquet Nano.",
                    "Avant de confirmer, lis attentivement les informations affichées. Vérifie que tu ne supprimes pas un outil dont un autre programme dépend.",
                    "La suppression d'un logiciel n'est pas une opération à effectuer au hasard. Si tu ne sais pas à quoi sert un paquet, recherche d'abord des informations fiables."
                ],
                bullets: [
                    "Forme générale : pkg uninstall nom-du-paquet",
                    "Exemple : pkg uninstall nano",
                    "Lis la liste des éléments concernés.",
                    "Ne supprime pas un paquet système sans comprendre son rôle."
                ]
            },

            {
                heading: "12. Les erreurs courantes et leurs solutions",
                paragraphs: [
                    "Une installation peut échouer pour plusieurs raisons. La première est une connexion Internet absente ou instable. Vérifie que ton téléphone peut accéder à Internet.",
                    "Une autre possibilité est l'indisponibilité temporaire d'un dépôt. Attends un moment et réessaie, sans modifier au hasard les paramètres du dépôt.",
                    "Une erreur indiquant qu'un paquet est introuvable peut être liée à un nom incorrect ou à une liste de paquets qui n'a pas été actualisée. Vérifie l'orthographe et exécute pkg update.",
                    "Si Termux manque d'espace de stockage, le téléchargement ou l'installation peut échouer. Supprime uniquement les fichiers dont tu n'as plus besoin et vérifie l'espace disponible.",
                    "Enfin, certaines commandes copiées depuis des tutoriels peuvent ne plus correspondre à la version actuelle de Termux. Consulte l'aide et les sources officielles avant de suivre une procédure inconnue."
                ],
                bullets: [
                    "Erreur réseau : vérifier la connexion Internet.",
                    "Paquet introuvable : vérifier le nom et actualiser la liste.",
                    "Dépôt inaccessible : patienter et réessayer plus tard.",
                    "Espace insuffisant : libérer prudemment du stockage.",
                    "Commande inconnue : consulter l'aide et vérifier la documentation."
                ]
            },

            {
                heading: "13. Sécurité et bonnes habitudes",
                paragraphs: [
                    "La gestion des paquets touche directement à ton environnement informatique. Il est donc important de prendre de bonnes habitudes dès le début.",
                    "Privilégie les dépôts officiels de Termux. Évite les commandes provenant de sources inconnues, surtout lorsqu'elles téléchargent un script puis l'exécutent immédiatement.",
                    "Ne copie jamais une commande simplement parce qu'une vidéo la présente comme indispensable. Cherche à comprendre ce qu'elle fait, quels fichiers elle modifie et quelles permissions elle demande.",
                    "Ne cherche pas à obtenir les droits root pour chaque opération. La plupart des apprentissages de cette formation peuvent être réalisés sans root.",
                    "Enfin, garde ton environnement raisonnablement à jour et installe les outils progressivement. Un bon technicien ne se contente pas d'exécuter des commandes : il comprend leurs effets."
                ],
                bullets: [
                    "Utilise des sources fiables.",
                    "Comprends une commande avant de l'exécuter.",
                    "Évite les scripts inconnus exécutés à l'aveugle.",
                    "N'installe que les outils utiles à tes objectifs.",
                    "Conserve une approche progressive et prudente."
                ]
            }
        ],

        practicalWork: {
            title: "Atelier prat
"use strict";

/* ==================================================
   TERMUX ACADEMY SCHOOL
   LEÇON 3 : INSTALLER ET GÉRER LES PAQUETS
================================================== */

(function () {
    const lesson = {
        id: "termux-001-l03",
        courseSlug: "maitriser-termux-debutant",
        moduleId: "termux-001-m01",
        title: "Installer et mettre à jour les paquets dans Termux",
        duration: "3 heures",
        type: "pratique",

        introduction:
            "Bienvenue dans cette troisième leçon de Termux Academy School. Tu as découvert Termux, compris le rôle du terminal et appris à utiliser tes premières commandes. Nous allons maintenant apprendre à gérer les paquets. Un paquet est un ensemble de fichiers permettant d'installer un programme ou un outil informatique. Cette compétence est fondamentale sous Linux. Elle te permettra d'installer Python pour programmer, Git pour gérer tes projets, Nano pour modifier des fichiers et de nombreux autres outils. Nous allons étudier la théorie, comprendre le fonctionnement des dépôts, apprendre à actualiser la liste des paquets, installer et supprimer des programmes, puis réaliser un atelier pratique complet.",

        objectives: [
            "Comprendre ce qu'est un paquet informatique.",
            "Comprendre le rôle d'un gestionnaire de paquets.",
            "Découvrir les dépôts logiciels de Termux.",
            "Faire la différence entre pkg et apt.",
            "Actualiser la liste des paquets disponibles.",
            "Mettre à jour les programmes installés.",
            "Installer un paquet en toute sécurité.",
            "Rechercher et consulter les informations d'un paquet.",
            "Supprimer proprement un programme.",
            "Diagnostiquer les erreurs courantes d'installation."
        ],

        sections: [
            {
                heading: "1. Pourquoi installer des paquets dans Termux ?",
                paragraphs: [
                    "À son premier démarrage, Termux fournit un environnement de base. Cet environnement contient les éléments nécessaires pour commencer à travailler, mais il ne comprend pas automatiquement tous les logiciels dont tu pourrais avoir besoin.",
                    "Imagine que tu souhaites apprendre Python. Pour écrire et exécuter certains programmes directement dans Termux, tu dois disposer de l'interpréteur Python. De la même manière, si tu veux télécharger des projets depuis GitHub, l'outil Git peut être nécessaire.",
                    "Ces outils sont distribués sous forme de paquets. Au lieu de rechercher manuellement chaque fichier sur Internet, tu peux demander à Termux de télécharger et d'installer un paquet depuis ses dépôts logiciels.",
                    "La gestion des paquets permet donc d'ajouter des fonctionnalités à ton environnement de travail. C'est une compétence que tu retrouveras dans l'administration système, le développement logiciel et de nombreux environnements professionnels."
                ],
                bullets: [
                    "Termux ne contient pas nécessairement tous les outils dès son installation.",
                    "Un paquet permet d'installer un logiciel ou un ensemble de composants.",
                    "Le gestionnaire de paquets automatise le téléchargement et l'installation.",
                    "Les paquets permettent de faire évoluer progressivement ton environnement."
                ]
            },

            {
                heading: "2. Comprendre ce qu'est un paquet informatique",
                paragraphs: [
                    "Un paquet informatique est une unité de distribution d'un logiciel. Il peut contenir un programme, des bibliothèques, des fichiers de configuration, des informations de version et des instructions nécessaires à son installation.",
                    "Prenons l'exemple de Python. Installer Python ne consiste pas simplement à placer un fichier dans un dossier. Le système doit également installer les composants nécessaires, enregistrer les fichiers au bon endroit et rendre certaines commandes accessibles depuis le terminal.",
                    "Le paquet fournit au gestionnaire les informations nécessaires pour réaliser ce travail. Il permet également de connaître la version du logiciel et les dépendances dont celui-ci a besoin.",
                    "Une dépendance est un autre paquet ou composant dont un programme a besoin pour fonctionner. Si un logiciel dépend d'une bibliothèque, le gestionnaire doit tenir compte de cette relation pendant l'installation."
                ],
                bullets: [
                    "Paquet : unité de distribution d'un logiciel.",
                    "Version : numéro permettant d'identifier une édition du logiciel.",
                    "Dépendance : composant nécessaire au fonctionnement d'un programme.",
                    "Installation : opération qui ajoute un paquet à l'environnement.",
                    "Mise à jour : opération qui installe une version plus récente."
                ]
            },

            {
                heading: "3. Comprendre le gestionnaire de paquets",
                paragraphs: [
                    "Un gestionnaire de paquets est un outil chargé de rechercher, télécharger, installer, mettre à jour et supprimer des logiciels.",
                    "Sans gestionnaire, tu devrais souvent rechercher les fichiers toi-même, vérifier leur compatibilité, comprendre leurs dépendances et effectuer manuellement plusieurs opérations. Cette méthode serait longue et augmenterait le risque d'erreur.",
                    "Dans Termux, la commande pkg est une interface simplifiée destinée à faciliter la gestion des paquets. Elle s'appuie sur le système de gestion de paquets APT.",
                    "APT est également utilisé dans plusieurs distributions Linux, notamment Debian et Ubuntu. Les commandes et les dépôts ne sont toutefois pas nécessairement identiques d'un environnement à l'autre.",
                    "Tu peux rencontrer les deux commandes pkg et apt dans les tutoriels. Dans Termux, nous utiliserons principalement pkg pour les opérations courantes, car cette interface est adaptée à cet environnement."
                ],
                bullets: [
                    "pkg est une interface pratique proposée par Termux.",
                    "APT est le système sous-jacent de gestion des paquets.",
                    "Les deux commandes permettent d'effectuer des opérations similaires.",
                    "Il faut vérifier qu'un tutoriel correspond bien à Termux."
                ]
            },

            {
                heading: "4. Comprendre les dépôts logiciels",
                paragraphs: [
                    "Un dépôt logiciel, également appelé repository, est un espace en ligne qui contient des paquets et les informations permettant de les retrouver.",
                    "Lorsque tu demandes l'installation d'un programme, Termux consulte les informations de ses dépôts, recherche le paquet correspondant, puis télécharge les fichiers nécessaires.",
                    "Les dépôts évitent de devoir chercher chaque logiciel sur des sites inconnus. Ils permettent aussi de distribuer des versions compatibles avec l'environnement Termux.",
                    "Un dépôt peut être temporairement indisponible, lent ou inaccessible à cause d'une connexion Internet instable. Dans ce cas, l'installation peut échouer même si le nom du paquet est correct.",
                    "Il est important de privilégier les dépôts officiels et les sources fiables. Ne remplace pas les adresses des dépôts par des adresses trouvées au hasard dans un commentaire ou une vidéo."
                ],
                bullets: [
                    "Un dépôt héberge des paquets et leurs informations.",
                    "Le gestionnaire consulte les dépôts pour trouver les logiciels.",
                    "Une connexion Internet est généralement nécessaire.",
                    "Un dépôt indisponible peut provoquer une erreur de téléchargement."
                ]
            },

            {
                heading: "5. Actualiser la liste des paquets",
                paragraphs: [
                    "Avant d'installer un programme, il est recommandé d'actualiser les informations concernant les paquets disponibles.",
                    "Cette opération permet au gestionnaire de récupérer les informations les plus récentes publiées dans les dépôts configurés.",
                    "Attention : actualiser la liste des paquets et mettre à jour les logiciels installés sont deux opérations différentes. La première actualise les informations du catalogue. La seconde installe les nouvelles versions des logiciels déjà présents.",
                    "Dans Termux, la commande utilisée est pkg update. Elle demande au gestionnaire de consulter les dépôts et de récupérer les informations actualisées.",
                    "Après avoir exécuté cette commande, attends que l'opération se termine. Ne ferme pas Termux pendant le téléchargement des informations."
                ],
                bullets: [
                    "Commande : pkg update",
                    "Cette commande actualise les informations des dépôts.",
                    "Elle ne signifie pas que tous les logiciels sont déjà mis à jour.",
                    "Une connexion Internet fonctionnelle est nécessaire."
                ]
            },

            {
                heading: "6. Mettre à jour les paquets installés",
                paragraphs: [
                    "Après avoir actualisé la liste des paquets, tu peux mettre à jour les logiciels présents dans ton environnement.",
                    "La commande pkg upgrade vérifie les versions installées et propose les mises à jour disponibles.",
                    "Pendant l'opération, Termux peut afficher une liste de paquets à télécharger, la quantité de données nécessaire et une demande de confirmation.",
                    "Lis les informations affichées avant de confirmer. Si le gestionnaire te demande de poursuivre, tu peux généralement répondre par y puis appuyer sur Entrée pour accepter.",
                    "Ne ferme pas brutalement Termux pendant une installation ou une mise à jour. Une interruption peut laisser certains fichiers dans un état incomplet."
                ],
                bullets: [
                    "Commande : pkg upgrade",
                    "Lis les informations avant de confirmer.",
                    "Prévois une connexion stable.",
                    "Évite d'interrompre une mise à jour en cours."
                ]
            },

            {
                heading: "7. La différence entre update et upgrade",
                paragraphs: [
                    "Ces deux mots se ressemblent, mais ils désignent des opérations différentes.",
                    "update signifie actualiser les informations des dépôts. Le gestionnaire apprend quelles versions sont actuellement disponibles.",
                    "upgrade signifie mettre à niveau les paquets déjà installés. Le gestionnaire peut alors télécharger et installer des versions plus récentes.",
                    "Une méthode simple consiste à retenir cette distinction : update actualise le catalogue, tandis que upgrade met à niveau les logiciels.",
                    "Dans notre travail quotidien, nous utiliserons souvent les deux commandes dans cet ordre : d'abord pkg update, puis pkg upgrade."
                ],
                bullets: [
                    "pkg update : actualiser les informations des dépôts.",
                    "pkg upgrade : mettre à jour les paquets installés.",
                    "L'ordre habituel est update puis upgrade.",
                    "Les deux commandes ne sont pas interchangeables."
                ]
            },

            {
                heading: "8. Installer un programme",
                paragraphs: [
                    "Pour installer un logiciel, tu utilises généralement la commande pkg install suivie du nom du paquet.",
                    "Par exemple, pour installer Nano, un éditeur de texte utilisable dans le terminal, tu peux saisir pkg install nano.",
                    "Le gestionnaire recherche le paquet, vérifie les dépendances et affiche les opérations qu'il souhaite effectuer.",
                    "Il peut te demander une confirmation. Lis le résumé avant de répondre. Une fois l'installation terminée, tu peux vérifier que le programme est disponible en utilisant sa commande.",
                    "Dans notre exemple, tu peux lancer nano pour ouvrir l'éditeur. Pour quitter Nano, utilise généralement Ctrl+X. Sur certains claviers virtuels Android, les touches de contrôle sont accessibles depuis la barre supplémentaire de Termux."
                ],
                bullets: [
                    "Forme générale : pkg install nom-du-paquet",
                    "Exemple : pkg install nano",
                    "Le gestionnaire installe aussi les dépendances nécessaires.",
                    "Vérifie ensuite que le programme fonctionne."
                ]
            },

            {
                heading: "9. Installer Python et Git",
                paragraphs: [
                    "Python est un langage de programmation polyvalent. Il est utilisé pour développer des scripts, automatiser des tâches, créer des applications et travailler sur des projets liés à l'intelligence artificielle.",
                    "Git est un système de gestion de versions. Il permet de suivre les modifications d'un projet, de conserver un historique et de collaborer avec d'autres développeurs.",
                    "Nous installerons ces outils dans une leçon pratique ultérieure, mais tu dois déjà comprendre leur méthode d'installation.",
                    "Pour installer Python, la commande est pkg install python. Pour installer Git, la commande est pkg install git.",
                    "Tu n'es pas obligé d'installer tous les outils possibles. Installe uniquement ceux dont tu as besoin, afin d'éviter d'encombrer ton téléphone et de consommer inutilement ton espace de stockage."
                ],
                bullets: [
                    "Python : pkg install python",
                    "Git : pkg install git",
                    "Nano : pkg install nano",
                    "N'installe pas des dizaines de paquets sans connaître leur utilité."
                ]
            },

            {
                heading: "10. Rechercher et consulter les informations d'un paquet",
                paragraphs: [
                    "Avant d'installer un logiciel, tu peux rechercher son nom dans les dépôts. Cela permet de vérifier si le paquet existe sous ce nom.",
                    "La commande pkg search suivie d'un terme permet de rechercher des paquets correspondants.",
                    "Par exemple, pkg search python recherche les paquets dont le nom ou les informations correspondent au terme Python.",
                    "Tu peux également consulter les informations d'un paquet avec pkg show suivi de son nom. Cela permet notamment d'obtenir des renseignements sur le paquet disponible.",
                    "Ces commandes sont utiles lorsque tu hésites entre plusieurs outils ou que tu veux vérifier le nom exact d'un paquet."
                ],
                bullets: [
                    "Recherche : pkg search nom",
                    "Informations : pkg show nom",
                    "Vérifie le nom exact avant l'installation.",
                    "Lis la description pour comprendre le rôle du paquet."
                ]
            },

            {
                heading: "11. Supprimer un paquet",
                paragraphs: [
                    "Il arrive qu'un logiciel ne soit plus utile. Tu peux alors le supprimer pour libérer de l'espace ou simplifier ton environnement.",
                    "La commande pkg uninstall suivie du nom du paquet permet de désinstaller un programme.",
                    "Par exemple, pkg uninstall nano demande la suppression du paquet Nano.",
                    "Avant de confirmer, lis attentivement les informations affichées. Vérifie que tu ne supprimes pas un outil dont un autre programme dépend.",
                    "La suppression d'un logiciel n'est pas une opération à effectuer au hasard. Si tu ne sais pas à quoi sert un paquet, recherche d'abord des informations fiables."
                ],
                bullets: [
                    "Forme générale : pkg uninstall nom-du-paquet",
                    "Exemple : pkg uninstall nano",
                    "Lis la liste des éléments concernés.",
                    "Ne supprime pas un paquet système sans comprendre son rôle."
                ]
            },

            {
                heading: "12. Les erreurs courantes et leurs solutions",
                paragraphs: [
                    "Une installation peut échouer pour plusieurs raisons. La première est une connexion Internet absente ou instable. Vérifie que ton téléphone peut accéder à Internet.",
                    "Une autre possibilité est l'indisponibilité temporaire d'un dépôt. Attends un moment et réessaie, sans modifier au hasard les paramètres du dépôt.",
                    "Une erreur indiquant qu'un paquet est introuvable peut être liée à un nom incorrect ou à une liste de paquets qui n'a pas été actualisée. Vérifie l'orthographe et exécute pkg update.",
                    "Si Termux manque d'espace de stockage, le téléchargement ou l'installation peut échouer. Supprime uniquement les fichiers dont tu n'as plus besoin et vérifie l'espace disponible.",
                    "Enfin, certaines commandes copiées depuis des tutoriels peuvent ne plus correspondre à la version actuelle de Termux. Consulte l'aide et les sources officielles avant de suivre une procédure inconnue."
                ],
                bullets: [
                    "Erreur réseau : vérifier la connexion Internet.",
                    "Paquet introuvable : vérifier le nom et actualiser la liste.",
                    "Dépôt inaccessible : patienter et réessayer plus tard.",
                    "Espace insuffisant : libérer prudemment du stockage.",
                    "Commande inconnue : consulter l'aide et vérifier la documentation."
                ]
            },

            {
                heading: "13. Sécurité et bonnes habitudes",
                paragraphs: [
                    "La gestion des paquets touche directement à ton environnement informatique. Il est donc important de prendre de bonnes habitudes dès le début.",
                    "Privilégie les dépôts officiels de Termux. Évite les commandes provenant de sources inconnues, surtout lorsqu'elles téléchargent un script puis l'exécutent immédiatement.",
                    "Ne copie jamais une commande simplement parce qu'une vidéo la présente comme indispensable. Cherche à comprendre ce qu'elle fait, quels fichiers elle modifie et quelles permissions elle demande.",
                    "Ne cherche pas à obtenir les droits root pour chaque opération. La plupart des apprentissages de cette formation peuvent être réalisés sans root.",
                    "Enfin, garde ton environnement raisonnablement à jour et installe les outils progressivement. Un bon technicien ne se contente pas d'exécuter des commandes : il comprend leurs effets."
                ],
                bullets: [
                    "Utilise des sources fiables.",
                    "Comprends une commande avant de l'exécuter.",
                    "Évite les scripts inconnus exécutés à l'aveugle.",
                    "N'installe que les outils utiles à tes objectifs.",
                    "Conserve une approche progressive et prudente."
                ]
            }
        ],

        practicalWork: {
            title: "Atelier prat
"use strict";

/* ==================================================
   TERMUX ACADEMY SCHOOL
   LEÇON 3 : INSTALLER ET GÉRER LES PAQUETS
================================================== */

(function () {
    const lesson = {
        id: "termux-001-l03",
        courseSlug: "maitriser-termux-debutant",
        moduleId: "termux-001-m01",
        title: "Installer et mettre à jour les paquets dans Termux",
        duration: "3 heures",
        type: "pratique",

        introduction:
            "Bienvenue dans cette troisième leçon de Termux Academy School. Tu as découvert Termux, compris le rôle du terminal et appris à utiliser tes premières commandes. Nous allons maintenant apprendre à gérer les paquets. Un paquet est un ensemble de fichiers permettant d'installer un programme ou un outil informatique. Cette compétence est fondamentale sous Linux. Elle te permettra d'installer Python pour programmer, Git pour gérer tes projets, Nano pour modifier des fichiers et de nombreux autres outils. Nous allons étudier la théorie, comprendre le fonctionnement des dépôts, apprendre à actualiser la liste des paquets, installer et supprimer des programmes, puis réaliser un atelier pratique complet.",

        objectives: [
            "Comprendre ce qu'est un paquet informatique.",
            "Comprendre le rôle d'un gestionnaire de paquets.",
            "Découvrir les dépôts logiciels de Termux.",
            "Faire la différence entre pkg et apt.",
            "Actualiser la liste des paquets disponibles.",
            "Mettre à jour les programmes installés.",
            "Installer un paquet en toute sécurité.",
            "Rechercher et consulter les informations d'un paquet.",
            "Supprimer proprement un programme.",
            "Diagnostiquer les erreurs courantes d'installation."
        ],

        sections: [
            {
                heading: "1. Pourquoi installer des paquets dans Termux ?",
                paragraphs: [
                    "À son premier démarrage, Termux fournit un environnement de base. Cet environnement contient les éléments nécessaires pour commencer à travailler, mais il ne comprend pas automatiquement tous les logiciels dont tu pourrais avoir besoin.",
                    "Imagine que tu souhaites apprendre Python. Pour écrire et exécuter certains programmes directement dans Termux, tu dois disposer de l'interpréteur Python. De la même manière, si tu veux télécharger des projets depuis GitHub, l'outil Git peut être nécessaire.",
                    "Ces outils sont distribués sous forme de paquets. Au lieu de rechercher manuellement chaque fichier sur Internet, tu peux demander à Termux de télécharger et d'installer un paquet depuis ses dépôts logiciels.",
                    "La gestion des paquets permet donc d'ajouter des fonctionnalités à ton environnement de travail. C'est une compétence que tu retrouveras dans l'administration système, le développement logiciel et de nombreux environnements professionnels."
                ],
                bullets: [
                    "Termux ne contient pas nécessairement tous les outils dès son installation.",
                    "Un paquet permet d'installer un logiciel ou un ensemble de composants.",
                    "Le gestionnaire de paquets automatise le téléchargement et l'installation.",
                    "Les paquets permettent de faire évoluer progressivement ton environnement."
                ]
            },

            {
                heading: "2. Comprendre ce qu'est un paquet informatique",
                paragraphs: [
                    "Un paquet informatique est une unité de distribution d'un logiciel. Il peut contenir un programme, des bibliothèques, des fichiers de configuration, des informations de version et des instructions nécessaires à son installation.",
                    "Prenons l'exemple de Python. Installer Python ne consiste pas simplement à placer un fichier dans un dossier. Le système doit également installer les composants nécessaires, enregistrer les fichiers au bon endroit et rendre certaines commandes accessibles depuis le terminal.",
                    "Le paquet fournit au gestionnaire les informations nécessaires pour réaliser ce travail. Il permet également de connaître la version du logiciel et les dépendances dont celui-ci a besoin.",
                    "Une dépendance est un autre paquet ou composant dont un programme a besoin pour fonctionner. Si un logiciel dépend d'une bibliothèque, le gestionnaire doit tenir compte de cette relation pendant l'installation."
                ],
                bullets: [
                    "Paquet : unité de distribution d'un logiciel.",
                    "Version : numéro permettant d'identifier une édition du logiciel.",
                    "Dépendance : composant nécessaire au fonctionnement d'un programme.",
                    "Installation : opération qui ajoute un paquet à l'environnement.",
                    "Mise à jour : opération qui installe une version plus récente."
                ]
            },

            {
                heading: "3. Comprendre le gestionnaire de paquets",
                paragraphs: [
                    "Un gestionnaire de paquets est un outil chargé de rechercher, télécharger, installer, mettre à jour et supprimer des logiciels.",
                    "Sans gestionnaire, tu devrais souvent rechercher les fichiers toi-même, vérifier leur compatibilité, comprendre leurs dépendances et effectuer manuellement plusieurs opérations. Cette méthode serait longue et augmenterait le risque d'erreur.",
                    "Dans Termux, la commande pkg est une interface simplifiée destinée à faciliter la gestion des paquets. Elle s'appuie sur le système de gestion de paquets APT.",
                    "APT est également utilisé dans plusieurs distributions Linux, notamment Debian et Ubuntu. Les commandes et les dépôts ne sont toutefois pas nécessairement identiques d'un environnement à l'autre.",
                    "Tu peux rencontrer les deux commandes pkg et apt dans les tutoriels. Dans Termux, nous utiliserons principalement pkg pour les opérations courantes, car cette interface est adaptée à cet environnement."
                ],
                bullets: [
                    "pkg est une interface pratique proposée par Termux.",
                    "APT est le système sous-jacent de gestion des paquets.",
                    "Les deux commandes permettent d'effectuer des opérations similaires.",
                    "Il faut vérifier qu'un tutoriel correspond bien à Termux."
                ]
            },

            {
                heading: "4. Comprendre les dépôts logiciels",
                paragraphs: [
                    "Un dépôt logiciel, également appelé repository, est un espace en ligne qui contient des paquets et les informations permettant de les retrouver.",
                    "Lorsque tu demandes l'installation d'un programme, Termux consulte les informations de ses dépôts, recherche le paquet correspondant, puis télécharge les fichiers nécessaires.",
                    "Les dépôts évitent de devoir chercher chaque logiciel sur des sites inconnus. Ils permettent aussi de distribuer des versions compatibles avec l'environnement Termux.",
                    "Un dépôt peut être temporairement indisponible, lent ou inaccessible à cause d'une connexion Internet instable. Dans ce cas, l'installation peut échouer même si le nom du paquet est correct.",
                    "Il est important de privilégier les dépôts officiels et les sources fiables. Ne remplace pas les adresses des dépôts par des adresses trouvées au hasard dans un commentaire ou une vidéo."
                ],
                bullets: [
                    "Un dépôt héberge des paquets et leurs informations.",
                    "Le gestionnaire consulte les dépôts pour trouver les logiciels.",
                    "Une connexion Internet est généralement nécessaire.",
                    "Un dépôt indisponible peut provoquer une erreur de téléchargement."
                ]
            },

            {
                heading: "5. Actualiser la liste des paquets",
                paragraphs: [
                    "Avant d'installer un programme, il est recommandé d'actualiser les informations concernant les paquets disponibles.",
                    "Cette opération permet au gestionnaire de récupérer les informations les plus récentes publiées dans les dépôts configurés.",
                    "Attention : actualiser la liste des paquets et mettre à jour les logiciels installés sont deux opérations différentes. La première actualise les informations du catalogue. La seconde installe les nouvelles versions des logiciels déjà présents.",
                    "Dans Termux, la commande utilisée est pkg update. Elle demande au gestionnaire de consulter les dépôts et de récupérer les informations actualisées.",
                    "Après avoir exécuté cette commande, attends que l'opération se termine. Ne ferme pas Termux pendant le téléchargement des informations."
                ],
                bullets: [
                    "Commande : pkg update",
                    "Cette commande actualise les informations des dépôts.",
                    "Elle ne signifie pas que tous les logiciels sont déjà mis à jour.",
                    "Une connexion Internet fonctionnelle est nécessaire."
                ]
            },

            {
                heading: "6. Mettre à jour les paquets installés",
                paragraphs: [
                    "Après avoir actualisé la liste des paquets, tu peux mettre à jour les logiciels présents dans ton environnement.",
                    "La commande pkg upgrade vérifie les versions installées et propose les mises à jour disponibles.",
                    "Pendant l'opération, Termux peut afficher une liste de paquets à télécharger, la quantité de données nécessaire et une demande de confirmation.",
                    "Lis les informations affichées avant de confirmer. Si le gestionnaire te demande de poursuivre, tu peux généralement répondre par y puis appuyer sur Entrée pour accepter.",
                    "Ne ferme pas brutalement Termux pendant une installation ou une mise à jour. Une interruption peut laisser certains fichiers dans un état incomplet."
                ],
                bullets: [
                    "Commande : pkg upgrade",
                    "Lis les informations avant de confirmer.",
                    "Prévois une connexion stable.",
                    "Évite d'interrompre une mise à jour en cours."
                ]
            },

            {
                heading: "7. La différence entre update et upgrade",
                paragraphs: [
                    "Ces deux mots se ressemblent, mais ils désignent des opérations différentes.",
                    "update signifie actualiser les informations des dépôts. Le gestionnaire apprend quelles versions sont actuellement disponibles.",
                    "upgrade signifie mettre à niveau les paquets déjà installés. Le gestionnaire peut alors télécharger et installer des versions plus récentes.",
                    "Une méthode simple consiste à retenir cette distinction : update actualise le catalogue, tandis que upgrade met à niveau les logiciels.",
                    "Dans notre travail quotidien, nous utiliserons souvent les deux commandes dans cet ordre : d'abord pkg update, puis pkg upgrade."
                ],
                bullets: [
                    "pkg update : actualiser les informations des dépôts.",
                    "pkg upgrade : mettre à jour les paquets installés.",
                    "L'ordre habituel est update puis upgrade.",
                    "Les deux commandes ne sont pas interchangeables."
                ]
            },

            {
                heading: "8. Installer un programme",
                paragraphs: [
                    "Pour installer un logiciel, tu utilises généralement la commande pkg install suivie du nom du paquet.",
                    "Par exemple, pour installer Nano, un éditeur de texte utilisable dans le terminal, tu peux saisir pkg install nano.",
                    "Le gestionnaire recherche le paquet, vérifie les dépendances et affiche les opérations qu'il souhaite effectuer.",
                    "Il peut te demander une confirmation. Lis le résumé avant de répondre. Une fois l'installation terminée, tu peux vérifier que le programme est disponible en utilisant sa commande.",
                    "Dans notre exemple, tu peux lancer nano pour ouvrir l'éditeur. Pour quitter Nano, utilise généralement Ctrl+X. Sur certains claviers virtuels Android, les touches de contrôle sont accessibles depuis la barre supplémentaire de Termux."
                ],
                bullets: [
                    "Forme générale : pkg install nom-du-paquet",
                    "Exemple : pkg install nano",
                    "Le gestionnaire installe aussi les dépendances nécessaires.",
                    "Vérifie ensuite que le programme fonctionne."
                ]
            },

            {
                heading: "9. Installer Python et Git",
                paragraphs: [
                    "Python est un langage de programmation polyvalent. Il est utilisé pour développer des scripts, automatiser des tâches, créer des applications et travailler sur des projets liés à l'intelligence artificielle.",
                    "Git est un système de gestion de versions. Il permet de suivre les modifications d'un projet, de conserver un historique et de collaborer avec d'autres développeurs.",
                    "Nous installerons ces outils dans une leçon pratique ultérieure, mais tu dois déjà comprendre leur méthode d'installation.",
                    "Pour installer Python, la commande est pkg install python. Pour installer Git, la commande est pkg install git.",
                    "Tu n'es pas obligé d'installer tous les outils possibles. Installe uniquement ceux dont tu as besoin, afin d'éviter d'encombrer ton téléphone et de consommer inutilement ton espace de stockage."
                ],
                bullets: [
                    "Python : pkg install python",
                    "Git : pkg install git",
                    "Nano : pkg install nano",
                    "N'installe pas des dizaines de paquets sans connaître leur utilité."
                ]
            },

            {
                heading: "10. Rechercher et consulter les informations d'un paquet",
                paragraphs: [
                    "Avant d'installer un logiciel, tu peux rechercher son nom dans les dépôts. Cela permet de vérifier si le paquet existe sous ce nom.",
                    "La commande pkg search suivie d'un terme permet de rechercher des paquets correspondants.",
                    "Par exemple, pkg search python recherche les paquets dont le nom ou les informations correspondent au terme Python.",
                    "Tu peux également consulter les informations d'un paquet avec pkg show suivi de son nom. Cela permet notamment d'obtenir des renseignements sur le paquet disponible.",
                    "Ces commandes sont utiles lorsque tu hésites entre plusieurs outils ou que tu veux vérifier le nom exact d'un paquet."
                ],
                bullets: [
                    "Recherche : pkg search nom",
                    "Informations : pkg show nom",
                    "Vérifie le nom exact avant l'installation.",
                    "Lis la description pour comprendre le rôle du paquet."
                ]
            },

            {
                heading: "11. Supprimer un paquet",
                paragraphs: [
                    "Il arrive qu'un logiciel ne soit plus utile. Tu peux alors le supprimer pour libérer de l'espace ou simplifier ton environnement.",
                    "La commande pkg uninstall suivie du nom du paquet permet de désinstaller un programme.",
                    "Par exemple, pkg uninstall nano demande la suppression du paquet Nano.",
                    "Avant de confirmer, lis attentivement les informations affichées. Vérifie que tu ne supprimes pas un outil dont un autre programme dépend.",
                    "La suppression d'un logiciel n'est pas une opération à effectuer au hasard. Si tu ne sais pas à quoi sert un paquet, recherche d'abord des informations fiables."
                ],
                bullets: [
                    "Forme générale : pkg uninstall nom-du-paquet",
                    "Exemple : pkg uninstall nano",
                    "Lis la liste des éléments concernés.",
                    "Ne supprime pas un paquet système sans comprendre son rôle."
                ]
            },

            {
                heading: "12. Les erreurs courantes et leurs solutions",
                paragraphs: [
                    "Une installation peut échouer pour plusieurs raisons. La première est une connexion Internet absente ou instable. Vérifie que ton téléphone peut accéder à Internet.",
                    "Une autre possibilité est l'indisponibilité temporaire d'un dépôt. Attends un moment et réessaie, sans modifier au hasard les paramètres du dépôt.",
                    "Une erreur indiquant qu'un paquet est introuvable peut être liée à un nom incorrect ou à une liste de paquets qui n'a pas été actualisée. Vérifie l'orthographe et exécute pkg update.",
                    "Si Termux manque d'espace de stockage, le téléchargement ou l'installation peut échouer. Supprime uniquement les fichiers dont tu n'as plus besoin et vérifie l'espace disponible.",
                    "Enfin, certaines commandes copiées depuis des tutoriels peuvent ne plus correspondre à la version actuelle de Termux. Consulte l'aide et les sources officielles avant de suivre une procédure inconnue."
                ],
                bullets: [
                    "Erreur réseau : vérifier la connexion Internet.",
                    "Paquet introuvable : vérifier le nom et actualiser la liste.",
                    "Dépôt inaccessible : patienter et réessayer plus tard.",
                    "Espace insuffisant : libérer prudemment du stockage.",
                    "Commande inconnue : consulter l'aide et vérifier la documentation."
                ]
            },

            {
                heading: "13. Sécurité et bonnes habitudes",
                paragraphs: [
                    "La gestion des paquets touche directement à ton environnement informatique. Il est donc important de prendre de bonnes habitudes dès le début.",
                    "Privilégie les dépôts officiels de Termux. Évite les commandes provenant de sources inconnues, surtout lorsqu'elles téléchargent un script puis l'exécutent immédiatement.",
                    "Ne copie jamais une commande simplement parce qu'une vidéo la présente comme indispensable. Cherche à comprendre ce qu'elle fait, quels fichiers elle modifie et quelles permissions elle demande.",
                    "Ne cherche pas à obtenir les droits root pour chaque opération. La plupart des apprentissages de cette formation peuvent être réalisés sans root.",
                    "Enfin, garde ton environnement raisonnablement à jour et installe les outils progressivement. Un bon technicien ne se contente pas d'exécuter des commandes : il comprend leurs effets."
                ],
                bullets: [
                    "Utilise des sources fiables.",
                    "Comprends une commande avant de l'exécuter.",
                    "Évite les scripts inconnus exécutés à l'aveugle.",
                    "N'installe que les outils utiles à tes objectifs.",
                    "Conserve une approche progressive et prudente."
                ]
            }
        ],

        practicalWork: {
            title: "Atelier prat
