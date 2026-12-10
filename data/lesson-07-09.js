(function () {
    "use strict";

    const lessonsModule3 = [

        // =====================================================
        // LEÇON 7 : COMPRENDRE LE SYSTÈME DE FICHIERS LINUX
        // =====================================================

        {
            id: "termux-001-l07",
            courseSlug: "maitriser-termux-debutant",
            title: "Comprendre le système de fichiers Linux",
            duration: "2 h 30",
            introduction: "Pour utiliser efficacement Termux, il faut comprendre comment Linux organise les données. Chaque fichier, chaque dossier et chaque programme possède un emplacement dans une structure organisée. Dans cette leçon, tu vas découvrir le système de fichiers Linux, comprendre le rôle des principaux répertoires, apprendre à identifier les chemins et reconnaître les différences entre les fichiers et les dossiers. Ces connaissances sont indispensables pour programmer, administrer un environnement Linux et travailler correctement dans Termux.",
            objectives: [
                "Définir le système de fichiers et expliquer son utilité.",
                "Comprendre la notion de racine du système et de chemin.",
                "Identifier les principaux répertoires Linux.",
                "Faire la différence entre un chemin absolu et un chemin relatif.",
                "Comprendre les fichiers cachés et les extensions.",
                "Utiliser pwd, ls, ls -l, ls -a et file.",
                "Lire les informations élémentaires d'un fichier."
            ],
            sections: [
                {
                    heading: "1. Définition du système de fichiers",
                    paragraphs: [
                        "Un système de fichiers est une méthode utilisée par un système d'exploitation pour organiser, nommer, enregistrer et retrouver les données sur un support de stockage. Il permet de savoir où se trouve un fichier, comment il est nommé et quelles informations permettent de le retrouver.",
                        "Imagine une bibliothèque. Les livres sont rangés dans des rayons, les rayons dans des salles et chaque livre possède un emplacement. Le système de fichiers fonctionne de manière comparable : les fichiers sont rangés dans des dossiers, et ces dossiers peuvent contenir d'autres dossiers.",
                        "Dans Linux, les fichiers et les répertoires sont organisés sous une structure hiérarchique. Cette organisation commence à un emplacement central appelé la racine.",
                        "Termux utilise un environnement Linux adapté à Android. Il possède donc sa propre organisation de fichiers, même si son accès à certaines parties d'Android est limité par les protections du système."
                    ],
                    bullets: [
                        "Fichier : élément contenant des données, du texte, du code, une image ou une autre information.",
                        "Répertoire : autre nom technique pour désigner un dossier.",
                        "Chemin : indication permettant de localiser un fichier ou un dossier.",
                        "Racine : point de départ de l'arborescence Linux."
                    ]
                },
                {
                    heading: "2. Comprendre la racine /",
                    paragraphs: [
                        "Dans Linux, le symbole / désigne la racine du système de fichiers. C'est le niveau supérieur de l'arborescence. Tous les autres répertoires se trouvent directement ou indirectement sous cette racine.",
                        "Attention : la racine / n'est pas la même chose que le répertoire personnel de l'utilisateur. Dans Termux, ton répertoire personnel est généralement accessible avec le symbole ~.",
                        "La commande pwd affiche le chemin du répertoire dans lequel tu te trouves. Elle est particulièrement utile lorsque tu ne sais plus où tu travailles."
                    ],
                    code: {
                        label: "Afficher son emplacement",
                        content: "pwd\nls /\nls ~",
                        explanation: "pwd affiche le répertoire courant. ls / affiche les éléments visibles à la racine. ls ~ affiche le contenu du répertoire personnel."
                    }
                },
                {
                    heading: "3. Les principaux répertoires Linux",
                    paragraphs: [
                        "Linux utilise plusieurs répertoires standards. Leur présence et leur contenu peuvent varier selon la distribution et l'environnement. Il est important de connaître leur fonction générale, même si certains ne sont pas directement accessibles depuis Termux.",
                        "/bin contient traditionnellement des commandes essentielles. Sur de nombreux systèmes modernes, ce répertoire peut être lié à /usr/bin.",
                        "/etc accueille généralement des fichiers de configuration du système et des applications.",
                        "/home contient traditionnellement les répertoires personnels des utilisateurs ordinaires. Dans Termux, ton environnement utilise plutôt son propre répertoire personnel.",
                        "/root est le répertoire personnel du superutilisateur root sur un système Linux classique. Il ne faut pas confondre ce répertoire avec la racine /.",
                        "/tmp sert généralement au stockage temporaire de données.",
                        "/usr contient de nombreux programmes, bibliothèques et ressources partagées.",
                        "/var accueille des données variables comme certains journaux et fichiers de service.",
                        "Dans Termux, l'organisation interne est adaptée à Android. Il ne faut donc pas supposer que tous les chemins d'une distribution Linux classique existent ou sont accessibles."
                    ],
                    bullets: [
                        "/ : racine du système.",
                        "/bin : commandes essentielles sur les systèmes qui utilisent cette organisation.",
                        "/etc : configuration.",
                        "/home : répertoires personnels sur de nombreux systèmes Linux.",
                        "/tmp : données temporaires.",
                        "/usr : programmes et ressources.",
                        "/var : données variables."
                    ],
                    code: {
                        label: "Observer les répertoires",
                        content: "ls /\npwd\nls -la ~",
                        explanation: "Ces commandes permettent d'observer les éléments disponibles sans modifier le système."
                    }
                },
                {
                    heading: "4. Chemin absolu et chemin relatif",
                    paragraphs: [
                        "Un chemin est une suite d'indications qui permet de localiser un fichier ou un dossier.",
                        "Un chemin absolu indique l'emplacement complet à partir de la racine /. Il commence donc généralement par /.",
                        "Un chemin relatif indique l'emplacement d'un élément à partir du répertoire dans lequel tu travailles. Il ne commence pas nécessairement par /.",
                        "Exemple : si ton répertoire courant est /data/data/com.termux/files/home et que tu souhaites désigner un dossier nommé projets situé dans ce répertoire, le chemin relatif est projets. Le chemin absolu correspond à /data/data/com.termux/files/home/projets.",
                        "Le symbole . désigne le répertoire courant. Le symbole .. désigne le répertoire parent. Le symbole ~ représente le répertoire personnel de l'utilisateur dans le shell."
                    ],
                    code: {
                        label: "Exemples de chemins",
                        content: "pwd\nls .\nls ..\nls ~\ncd ..\npwd",
                        explanation: "ls . affiche le contenu courant. ls .. affiche celui du parent. cd .. permet de remonter d'un niveau."
                    }
                },
                {
                    heading: "5. Les fichiers cachés et les extensions",
                    paragraphs: [
                        "Dans Linux, un nom qui commence par un point est généralement considéré comme un nom caché par les outils d'affichage classiques. Par exemple, .bashrc ou .profile.",
                        "Un fichier caché n'est pas nécessairement secret ou protégé par un mot de passe. Il est simplement masqué dans certains affichages habituels.",
                        "Pour afficher les fichiers cachés, on utilise l'option -a de la commande ls.",
                        "Une extension est une partie du nom qui apparaît souvent après un point, comme .txt, .py, .html ou .jpg. Elle aide à reconnaître le type de contenu, mais elle ne garantit pas à elle seule le format réel du fichier.",
                        "Par exemple, un fichier nommé programme.py est généralement destiné à contenir du code Python. La commande file peut aider à identifier le type réel d'un fichier."
                    ],
                    code: {
                        label: "Afficher les fichiers cachés",
                        content: "ls\nls -a\nls -la\nfile nom_du_fichier",
                        explanation: "ls -a affiche aussi les noms cachés. ls -l fournit des informations détaillées. Remplace nom_du_fichier par un fichier existant."
                    }
                },
                {
                    heading: "6. Lire les informations d'un fichier",
                    paragraphs: [
                        "La commande ls -l affiche une liste détaillée. Selon le système, on peut y trouver le type d'élément, les permissions, le nombre de liens, le propriétaire, le groupe, la taille, la date de modification et le nom.",
                        "Le premier caractère de la ligne permet notamment de distinguer un répertoire d'un fichier ordinaire : d représente généralement un répertoire et - un fichier ordinaire.",
                        "Les caractères suivants donnent des informations sur les permissions. Nous étudierons plus précisément leur signification dans une autre étape de la formation.",
                        "La taille d'un fichier est généralement exprimée en octets dans l'affichage détaillé classique. Un octet est une unité de mesure de l'information numérique."
                    ],
                    code: {
                        label: "Examiner les fichiers",
                        content: "ls -l\nls -lh\nstat nom_du_fichier\nfile nom_du_fichier",
                        explanation: "ls -lh affiche les tailles dans un format plus lisible. stat donne des informations supplémentaires sur un fichier. Utilise un nom de fichier existant."
                    }
                },
                {
                    heading: "7. Comprendre les unités de stockage",
                    paragraphs: [
                        "Les fichiers occupent de l'espace de stockage. Leur taille peut être exprimée en octets, kilo-octets, méga-octets ou giga-octets.",
                        "Un octet, noté B, est une unité de base couramment utilisée pour mesurer la taille des fichiers. Un kilo-octet informatique est souvent calculé sur la base de 1024 octets, même si certains contextes commerciaux utilisent 1000 octets.",
                        "Les unités courantes sont : B pour octet, KiB pour kibioctet, MiB pour mébioctet et GiB pour gibioctet.",
                        "La commande du permet d'estimer l'espace occupé par un fichier ou un dossier. L'option -h rend le résultat plus lisible."
                    ],
                    code: {
                        label: "Mesurer l'espace occupé",
                        content: "du -h fichier.txt\ndu -sh dossier\n df -h",
                        explanation: "du -h estime l'espace occupé. du -sh résume la taille d'un dossier. df -h affiche l'espace des systèmes de fichiers accessibles. Remplace les exemples par des éléments existants."
                    }
                },
                {
                    heading: "8. Bonnes pratiques de manipulation",
                    paragraphs: [
                        "Avant de modifier un fichier, vérifie toujours son emplacement avec pwd et son nom avec ls. Une erreur de chemin peut entraîner la modification ou la suppression d'un mauvais élément.",
                        "Ne supprime jamais un répertoire système parce que son nom te semble inutile. Ne copie pas des commandes trouvées sur Internet sans comprendre leur fonction.",
                        "Dans cette leçon, privilégie les commandes d'observation. Les opérations de création, de déplacement et de suppression seront étudiées dans la leçon suivante, avec un espace de travail contrôlé."
                    ]
                }
            ],
            practicalWork: {
                title: "Atelier : explorer l'organisation de Termux",
                instructions: [
                    "Ouvre Termux et exécute pwd. Note le chemin affiché.",
                    "Exécute ls -la pour afficher les fichiers visibles et cachés de ton répertoire personnel.",
                    "Exécute ls / pour observer la racine accessible dans ton environnement.",
                    "Exécute ls .. puis pwd afin de comprendre la différence entre le répertoire courant et son parent.",
                    "Exécute du -sh ~ pour obtenir une estimation de l'espace occupé par ton répertoire personnel.",
                    "Note trois différences entre un chemin absolu et un chemin relatif."
                ],
                expectedResult: "Tu dois être capable d'expliquer l'organisation générale des fichiers Linux, de reconnaître la racine, de distinguer les chemins et d'utiliser les commandes d'observation sans modifier ton environnement."
            },
            keyPoints: [
                "Le système de fichiers organise les données.",
                "La racine Linux est représentée par /.",
                "Le symbole ~ représente le répertoire personnel.",
                "Un chemin absolu commence à la racine.",
                "Un chemin relatif dépend du répertoire courant.",
                "ls -a affiche les fichiers cachés.",
                "ls -l affiche des informations détaillées.",
                "file aide à identifier le type d'un fichier.",
                "du permet d'estimer l'espace occupé."
            ],
            evaluation: [
                {
                    question: "Comment appelle-t-on la méthode d'organisation des fichiers utilisée par Linux ?",
                    options: ["Un navigateur", "Un système de fichiers", "Un processeur", "Un langage de programmation"],
                    answer: 1,
                    explanation: "Le système de fichiers organise les données et permet de retrouver les fichiers et répertoires."
                },
                {
                    question: "Quel symbole représente la racine Linux ?",
                    options: ["~", ".", "/", "#"],
                    answer: 2,
                    explanation: "Le symbole / représente la racine de l'arborescence Linux."
                },
                {
                    question: "Quelle commande affiche le répertoire courant ?",
                    options: ["pwd", "mkdir", "touch", "clear"],
                    answer: 0,
                    explanation: "pwd signifie print working directory."
                },
                {
                    question: "Quel symbole représente généralement le répertoire personnel dans le shell ?",
                    options: ["/", "..", "~", "*"],
                    answer: 2,
                    explanation: "Le tilde ~ désigne le répertoire personnel de l'utilisateur."
                },
                {
                    question: "Quelle commande affiche les fichiers cachés ?",
                    options: ["ls -a", "pwd -h", "cd -l", "touch -a"],
                    answer: 0,
                    explanation: "L'option -a de ls inclut les noms cachés dans l'affichage."
                },
                {
                    question: "Que désigne le chemin relatif ?",
                    options: ["Un chemin qui commence toujours par /", "Un chemin calculé depuis le répertoire courant", "Un mot de passe", "Un fichier caché"],
                    answer: 1,
                    explanation: "Un chemin relatif dépend de l'emplacement courant."
                },
                {
                    question: "Quelle commande aide à identifier le type d'un fichier ?",
                    options: ["file", "mkdir", "cd", "clear"],
                    answer: 0,
                    explanation: "file examine le contenu ou les caractéristiques d'un fichier pour en déterminer le type."
                },
                {
                    question: "Quelle commande affiche une estimation de la taille d'un dossier de manière résumée et lisible ?",
                    options: ["du -sh dossier", "pwd dossier", "cd -sh dossier", "touch dossier"],
                    answer: 0,
                    explanation: "du -sh fournit une estimation résumée de l'espace occupé par le dossier."
                }
            ]
        },

        // =====================================================
        // LEÇON 8 : CRÉER, DÉPLACER, COPIER ET SUPPRIMER
        // =====================================================

        {
            id: "termux-001-l08",
            courseSlug: "maitriser-termux-debutant",
            title: "Créer, déplacer, copier et supprimer des fichiers et dossiers",
            duration: "3 heures",
            introduction: "Savoir observer les fichiers est une première étape. Pour travailler réellement avec Linux, tu dois aussi savoir créer des dossiers, produire des fichiers, les copier, les déplacer, les renommer et les supprimer. Ces opérations sont utilisées quotidiennement par les développeurs, les administrateurs système et les utilisateurs de Termux. Cette leçon présente les commandes fondamentales, leur syntaxe, leurs options, des exemples pratiques et les précautions nécessaires pour éviter les pertes de données.",
            objectives: [
                "Comprendre la différence entre un fichier et un dossier.",
                "Créer un répertoire avec mkdir.",
                "Créer un fichier avec touch.",
                "Écrire du texte dans un fichier avec les redirections.",
                "Copier des fichiers et dossiers avec cp.",
                "Déplacer et renommer avec mv.",
                "Supprimer des fichiers et dossiers avec rm et rmdir.",
                "Comprendre les chemins et les caractères spéciaux.",
                "Construire une arborescence de projet organisée."
            ],
            sections: [
                {
                    heading: "1. Fichier et dossier : deux notions essentielles",
                    paragraphs: [
                        "Un fichier est une unité de données identifiée par un nom et un emplacement. Il peut contenir du texte, du code source, des images, des sons ou d'autres informations.",
                        "Un dossier, appelé répertoire en langage technique, sert à organiser les fichiers et éventuellement d'autres dossiers. Il permet de structurer un projet.",
                        "Exemple : dans un projet Python, tu peux avoir un dossier nommé mon_projet qui contient un fichier main.py, un fichier README.txt et un sous-dossier documents.",
                        "Une bonne organisation évite de mélanger les fichiers et facilite la maintenance d'un projet."
                    ],
                    bullets: [
                        "mkdir : créer un répertoire.",
                        "touch : créer un fichier vide ou actualiser sa date de modification.",
                        "cp : copier.",
                        "mv : déplacer ou renommer.",
                        "rm : supprimer des fichiers et, avec certaines options, des répertoires.",
                        "rmdir : supprimer un répertoire vide."
                    ]
                },
                {
                    heading: "2. Créer un dossier avec mkdir",
                    paragraphs: [
                        "La commande mkdir signifie make directory. Elle permet de créer un nouveau répertoire.",
                        "Syntaxe générale : mkdir nom_du_dossier. Le nom peut être simple ou être un chemin.",
                        "L'option -p permet de créer plusieurs niveaux de répertoires lorsque les répertoires parents n'existent pas encore. Elle évite également une erreur si le répertoire demandé existe déjà dans certaines situations.",
                        "Les espaces dans les noms doivent être traités correctement. Tu peux entourer le nom de guillemets ou utiliser une barre oblique inversée devant chaque espace."
                    ],
                    code: {
                        label: "Créer des dossiers",
                        content: "mkdir projets\nmkdir documents\nmkdir -p projets/python/debutant\nmkdir \"Mes exercices\"",
                        explanation: "Ces commandes créent des répertoires dans le répertoire courant. mkdir -p construit toute l'arborescence manquante."
                    }
                },
                {
                    heading: "3. Créer un fichier avec touch",
                    paragraphs: [
                        "La commande touch permet notamment de créer un fichier vide lorsqu'il n'existe pas. Si le fichier existe déjà, elle actualise ses horodatages au lieu d'effacer son contenu.",
                        "Elle est utile pour préparer les fichiers d'un projet avant de commencer à écrire du code.",
                        "La syntaxe générale est touch nom_du_fichier. Tu peux aussi créer plusieurs fichiers dans une seule commande en séparant leurs noms par des espaces.",
                        "Une extension comme .txt ou .py est une convention de nommage. Elle aide à reconnaître le rôle attendu du fichier."
                    ],
                    code: {
                        label: "Créer plusieurs fichiers",
                        content: "touch notes.txt\ntouch exercice.py README.md\ntouch projets/python/main.py",
                        explanation: "Les deux premières commandes créent des fichiers dans le répertoire courant. La dernière suppose que le chemin parent existe déjà."
                    }
                },
                {
                    heading: "4. Écrire du contenu dans un fichier",
                    paragraphs: [
                        "Créer un fichier vide ne suffit pas toujours. Il faut souvent y écrire du texte ou du code.",
                        "Dans le shell, le caractère > redirige la sortie d'une commande vers un fichier. Si le fichier existe, son contenu est remplacé.",
                        "Le double caractère >> ajoute du contenu à la fin du fichier sans remplacer le contenu déjà présent.",
                        "La commande echo affiche du texte. Associée à une redirection, elle permet d'écrire rapidement une ligne dans un fichier.",
                        "Attention : la différence entre > et >> est essentielle. Utiliser > par erreur peut effacer le contenu précédent d'un fichier."
                    ],
                    code: {
                        label: "Écrire et ajouter du texte",
                        content: "echo \"Bienvenue dans Termux\" > notes.txt\necho \"Je découvre Linux\" >> notes.txt\ncat notes.txt",
                        explanation: "La première commande remplace le contenu de notes.txt. La deuxième ajoute une ligne. cat affiche ensuite le contenu."
                    }
                },
                {
                    heading: "5. Copier un fichier avec cp",
                    paragraphs: [
                        "La commande cp signifie copy. Elle permet de créer une copie d'un fichier vers un autre emplacement ou sous un autre nom.",
                        "Syntaxe : cp source destination. Le premier argument est l'élément à copier et le second indique où placer la copie.",
                        "Pour copier un dossier et son contenu, on utilise généralement l'option -r, qui signifie récursif.",
                        "L'option -i peut demander confirmation avant d'écraser un fichier existant. Elle est utile pour réduire les erreurs.",
                        "La copie crée une nouvelle version à l'emplacement de destination. Modifier la copie ne modifie normalement pas le fichier original."
                    ],
                    code: {
                        label: "Copier fichiers et dossiers",
                        content: "cp notes.txt sauvegarde.txt\nmkdir sauvegardes\ncp notes.txt sauvegardes/\ncp -r projets sauvegarde_projets\ncp -i notes.txt sauvegardes/notes.txt",
                        explanation: "La commande cp -r copie un dossier avec son contenu. L'option -i demande une confirmation lorsqu'une destination risque d'être écrasée."
                    }
                },
                {
                    heading: "6. Déplacer et renommer avec mv",
                    paragraphs: [
                        "La commande mv signifie move. Elle sert à déplacer un fichier ou un dossier vers un autre emplacement.",
                        "Elle sert aussi à renommer un élément. En effet, renommer consiste à déplacer un élément vers un nouvel emplacement portant un autre nom.",
                        "Syntaxe générale : mv source destination. Si la destination correspond à un nouveau nom dans le même dossier, l'élément est renommé.",
                        "L'option -i peut demander confirmation avant le remplacement d'un élément existant. Il est conseillé de vérifier la destination avant toute opération."
                    ],
                    code: {
                        label: "Déplacer et renommer",
                        content: "mv notes.txt documents/\nmv exercice.py exercice-final.py\nmv projets sauvegardes/",
                        explanation: "La première commande déplace un fichier dans documents. La deuxième le renomme. La troisième déplace un dossier."
                    }
                },
                {
                    heading: "7. Supprimer un fichier avec rm",
                    paragraphs: [
                        "La commande rm signifie remove. Elle permet de supprimer des fichiers.",
                        "Syntaxe : rm nom_du_fichier. La suppression avec rm ne passe généralement pas par une corbeille classique. Il faut donc être particulièrement prudent.",
                        "L'option -i demande une confirmation interactive. Elle est intéressante pendant l'apprentissage.",
                        "Ne lance jamais une commande de suppression si tu ne comprends pas précisément le chemin et les options utilisés.",
                        "Évite particulièrement les commandes combinant rm, des chemins très larges et des options récursives ou forcées. Une erreur peut supprimer de nombreux fichiers."
                    ],
                    code: {
                        label: "Suppression contrôlée",
                        content: "ls -l notes.txt\nrm -i notes.txt\nls",
                        explanation: "Vérifie d'abord le fichier, demande une confirmation lors de la suppression, puis contrôle le résultat."
                    }
                },
                {
                    heading: "8. Supprimer un dossier avec rmdir et rm -r",
                    paragraphs: [
                        "La commande rmdir supprime un répertoire vide. Elle refuse généralement de supprimer un répertoire qui contient encore des fichiers.",
                        "Pour supprimer un répertoire non vide, rm -r peut être utilisé. Cette opération est récursive : elle concerne le dossier et son contenu.",
                        "Pendant l'apprentissage, privilégie rmdir pour les dossiers vides et évite les suppressions récursives tant que tu ne maîtrises pas les chemins.",
                        "Avant une suppression, utilise pwd et ls pour vérifier où tu te trouves et ce que contient le dossier."
                    ],
                    code: {
                        label: "Supprimer des répertoires de test",
                        content: "mkdir dossier_vide\nrmdir dossier_vide\nmkdir dossier_test\ntouch dossier_test/exemple.txt\nls -R dossier_test\nrm -ri dossier_test",
                        explanation: "La dernière commande demande une confirmation pour les éléments supprimés. Ne pratique cette opération que sur le dossier de test créé spécialement pour cet exercice."
                    }
                },
                {
                    heading: "9. Les caractères spéciaux et les précautions",
                    paragraphs: [
                        "Le shell interprète certains caractères avant d'exécuter une commande. Le caractère * représente une suite quelconque de caractères dans un motif de nom. Le point d'interrogation ? représente généralement un seul caractère.",
                        "Par exemple, *.txt désigne les noms correspondant au motif de fichiers se terminant par .txt dans le répertoire courant.",
                        "Ces motifs sont puissants, mais peuvent concerner plusieurs fichiers. Avant de les utiliser avec une commande de suppression, affiche d'abord les éléments concernés avec ls.",
                        "Les guillemets permettent de protéger les espaces et certains caractères spéciaux dans un nom de fichier.",
                        "Une bonne habitude consiste à vérifier les arguments, le répertoire courant et la destination avant de lancer une opération importante."
                    ],
                    code: {
                        label: "Observer les motifs",
                        content: "ls *.txt\nls \"Mes exercices\"\npwd\nls -la",
                        explanation: "Ces commandes permettent d'observer les fichiers correspondant à un motif et de vérifier les noms contenant des espaces."
                    }
                },
                {
                    heading: "10. Comprendre la syntaxe générale d'une commande",
                    paragraphs: [
                        "Une commande Linux possède souvent une structure composée du nom de la commande, d'options et d'arguments.",
                        "Formule générale : commande [options] [arguments]. Les crochets indiquent ici des éléments facultatifs dans cette représentation pédagogique. Ils ne doivent généralement pas être tapés dans le terminal.",
                        "Exemple : cp -i notes.txt sauvegardes/. cp est la commande, -i est une option et les deux derniers éléments sont les arguments.",
                        "Les options modifient le comportement d'une commande. Les arguments indiquent généralement sur quels éléments elle doit agir.",
                        "Les options courtes commencent souvent par un tiret simple, comme -r ou -i. Certaines commandes acceptent aussi des options longues commençant par deux tirets."
                    ],
                    code: {
                        label: "Décomposer une commande",
                        content: "cp -i notes.txt sauvegardes/",
                        explanation: "Commande : cp. Option : -i. Source : notes.txt. Destination : sauvegardes/. Cette décomposition aide à comprendre les commandes avant leur exécution."
                    }
                }
            ],
            practicalWork: {
                title: "Mini-projet : construire un espace de travail personnel",
                instructions: [
                    "Vérifie ton emplacement avec pwd.",
                    "Crée un dossier nommé academy avec mkdir academy.",
                    "Dans academy, crée trois sous-dossiers : cours, exercices et sauvegardes, en utilisant mkdir -p.",
                    "Crée un fichier presentation.txt dans academy.",
                    "Écris une courte présentation dans ce fichier avec echo et la redirection >.",
                    "Ajoute une deuxième phrase avec >>.",
                    "Affiche le contenu avec cat.",
                    "Copie presentation.txt dans le dossier sauvegardes.",
                    "Renomme la copie en presentation-copie.txt.",
                    "Crée un fichier temporaire dans exercices, puis supprime-le avec rm -i.",
                    "Vérifie l'organisation finale avec ls -R academy."
                ],
                expectedResult: "Tu dois obtenir un dossier academy organisé en trois sous-dossiers, avec un fichier de présentation et une copie sauvegardée. Tu dois également être capable d'expliquer chaque commande utilisée."
            },
            keyPoints: [
                "mkdir crée un dossier.",
                "touch crée un fichier vide s'il n'existe pas.",
                "> remplace le contenu d'un fichier lors d'une redirection.",
                ">> ajoute du contenu à la fin d'un fichier.",
                "cp copie un fichier.",
                "cp -r copie un dossier et son contenu.",
                "mv déplace ou renomme.",
                "rm supprime des fichiers.",
                "rmdir supprime un dossier vide.",
                "rm -r supprime récursivement : prudence absolue.",
                "La syntaxe générale est commande, options, arguments."
            ],
            evaluation: [
                {
                    question: "Quelle commande permet de créer un dossier ?",
                    options: ["touch", "mkdir", "rm", "pwd"],
                    answer: 1,
                    explanation: "mkdir signifie make directory et permet de créer un répertoire."
                },
                {
                    question: "Quelle commande permet de créer un fichier vide ?",
                    options: ["touch", "cd", "ls", "rmdir"],
                    answer: 0,
                    explanation: "touch crée un fichier vide s'il n'existe pas."
                },
                {
                    question: "Quelle redirection ajoute du texte à la fin d'un fichier ?",
                    options: [">", ">>", "<", "|"],
                    answer: 1,
                    explanation: ">> ajoute la sortie à la fin du fichier sans remplacer son contenu existant."
                },
                {
                    question: "Quelle commande permet de copier un fichier ?",
                    options: ["mv", "cp", "rm", "pwd"],
                    answer: 1,
                    explanation: "cp copie un fichier vers une destination."
                },
                {
                    question: "Quelle option est utilisée avec cp pour copier un dossier de manière récursive ?",
                    options: ["-a", "-r", "-z", "-p"],
                    answer: 1,
                    explanation: "L'option -r demande une copie récursive du dossier et de son contenu."
                },
                {
                    question: "Quelle commande peut servir à renommer un fichier ?",
                    options: ["mv", "pwd", "ls", "cat"],
                    answer: 0,
                    explanation: "mv déplace un élément. Lorsqu'on lui donne un nouveau nom dans le même répertoire, il le renomme."
                },
                {
                    question: "Quelle commande supprime un répertoire vide ?",
                    options: ["touch", "rmdir", "echo", "cp"],
                    answer: 1,
                    explanation: "rmdir supprime un répertoire vide."
                },
                {
                    question: "Pourquoi faut-il être prudent avec rm -r ?",
                    options: ["Elle affiche seulement les fichiers", "Elle peut supprimer un dossier et son contenu", "Elle crée une sauvegarde automatique", "Elle renomme les dossiers"],
                    answer: 1,
                    explanation: "rm -r agit récursivement sur un dossier et son contenu. Une erreur de chemin peut entraîner une perte de données."
                },
                {
                    question: "Dans la commande cp -i notes.txt sauvegardes/, que représente -i ?",
                    options: ["Un nom de fichier", "Une option", "Un dossier", "Une destination"],
                    answer: 1,
                    explanation: "-i est une option qui demande une confirmation interactive avant certains remplacements."
                },
                {
                    question: "Quelle commande permet d'observer récursivement le contenu d'un dossier ?",
                    options: ["ls -R", "pwd -R", "touch -R", "cd -R"],
                    answer: 0,
                    explanation: "ls -R affiche le contenu des répertoires et de leurs sous-répertoires."
                }
            ]
        },

        // =====================================================
        // LEÇON 9 : NAVIGATION ET RECHERCHE
        // =====================================================

        {
            id: "termux-001-l09",
            courseSlug: "maitriser-termux-debutant",
            title: "Maîtriser les commandes de navigation et de recherche",
            duration: "3 heures",
            introduction: "Dans un environnement Linux, savoir retrouver rapidement un fichier est aussi important que savoir le créer. Un développeur peut travailler sur des dizaines de dossiers et des centaines de fichiers. Un administrateur peut devoir localiser un fichier de configuration ou examiner un journal. Dans cette leçon, tu vas apprendre à naviguer efficacement avec cd, à afficher les contenus avec ls, à rechercher des fichiers avec find, à rechercher du texte avec grep et à utiliser des combinaisons de commandes. Tu découvriras également les caractères génériques, les chemins et les opérateurs essentiels du shell.",
            objectives: [
                "Naviguer entre les dossiers avec cd.",
                "Utiliser pwd, ls, ls -l et ls -a.",
                "Comprendre les chemins absolus et relatifs en pratique.",
                "Rechercher des fichiers avec find.",
                "Rechercher du texte avec grep.",
                "Utiliser les caractères génériques.",
                "Comprendre les opérateurs |, > et >>.",
                "Combiner plusieurs commandes simples.",
                "Organiser une recherche méthodique dans Termux."
            ],
            sections: [
                {
                    heading: "1. La navigation dans le terminal",
                    paragraphs: [
                        "La navigation désigne le déplacement d'un emplacement à un autre dans l'arborescence des fichiers. Dans un gestionnaire graphique, tu ouvres des dossiers en touchant leur icône. Dans le terminal, tu utilises des commandes.",
                        "La commande cd signifie change directory. Elle permet de changer le répertoire courant.",
                        "La commande pwd affiche l'emplacement courant. Elle doit devenir un réflexe lorsque tu ne sais plus où tu te trouves.",
                        "La commande ls affiche le contenu d'un répertoire. Elle peut recevoir un chemin pour afficher un autre emplacement sans que tu aies besoin de t'y déplacer."
                    ],
                    code: {
                        label: "Premiers déplacements",
                        content: "pwd\nls\ncd ~\npwd\ncd /\npwd\ncd",
                        explanation: "cd ~ revient au répertoire personnel. cd / va à la racine. cd sans argument revient généralement au répertoire personnel."
                    }
                },
                {
                    heading: "2. Utiliser les chemins pour se déplacer",
                    paragraphs: [
                        "La commande cd peut utiliser un chemin absolu ou un chemin relatif.",
                        "Avec cd /chemin/complet, tu indiques un emplacement à partir de la racine.",
                        "Avec cd dossier, tu demandes à entrer dans un dossier situé dans ton emplacement courant.",
                        "Avec cd .., tu remontes au répertoire parent. Avec cd -, tu peux revenir au répertoire précédent dans les shells qui prennent cette fonctionnalité en charge.",
                        "Un chemin doit correspondre à un emplacement existant et accessible. Si le nom est incorrect, le terminal affiche une erreur."
                    ],
                    code: {
                        label: "Se déplacer avec différents chemins",
                        content: "cd ~\nmkdir -p academy/cours\ncd academy\npwd\ncd cours\npwd\ncd ..\npwd\ncd -",
                        explanation: "Ces commandes créent un petit environnement d'exercice puis illustrent les déplacements relatifs et le retour à l'emplacement précédent."
                    }
                },
                {
                    heading: "3. Afficher et examiner le contenu",
                    paragraphs: [
                        "La commande ls est l'un des outils les plus utilisés sous Linux. Elle permet d'afficher les noms des fichiers et répertoires.",
                        "ls -l donne un affichage détaillé. ls -a inclut les fichiers cachés. ls -la combine les deux options. ls -lh rend les tailles plus lisibles.",
                        "Tu peux également demander l'affichage d'un dossier précis avec ls chemin. Cela permet d'inspecter un emplacement sans modifier ton répertoire courant.",
                        "L'option -R permet d'afficher récursivement le contenu des sous-répertoires. Sur une arborescence importante, cet affichage peut être très long."
                    ],
                    code: {
                        label: "Explorer les contenus",
                        content: "ls\nls -la\nls -lh ~\nls -R academy",
                        explanation: "Ces commandes permettent de comparer les différents modes d'affichage."
                    }
                },
                {
                    heading: "4. Rechercher un fichier avec find",
                    paragraphs: [
                        "find est une commande de recherche dans une arborescence. Elle permet de rechercher des fichiers et des répertoires selon différents critères.",
                        "Syntaxe pédagogique générale : find chemin critère valeur. Le chemin indique le point de départ de la recherche. Le critère précise ce que tu souhaites trouver.",
                        "find . -name \"notes.txt\" recherche un élément portant exactement ce nom à partir du répertoire courant. Le point représente ici le répertoire courant.",
                        "find . -type f recherche des fichiers ordinaires. find . -type d recherche des répertoires.",
                        "find . -name \"*.py\" recherche les noms correspondant au motif des fichiers Python. Les guillemets empêchent le shell de développer le motif avant que find ne le reçoive.",
                        "La recherche peut être limitée à une zone précise pour éviter de parcourir inutilement toute l'arborescence."
                    ],
                    code: {
                        label: "Exemples de recherche avec find",
                        content: "find . -name \"notes.txt\"\nfind . -type f\nfind . -type d\nfind . -name \"*.py\"\nfind ~/academy -type f",
                        explanation: "Le point de départ est déterminant. Utilise un dossier de travail connu pour obtenir des résultats faciles à comprendre."
                    }
                },
                {
                    heading: "5. Rechercher un texte avec grep",
                    paragraphs: [
                        "find recherche des éléments dans l'arborescence. grep recherche un motif textuel à l'intérieur du contenu de fichiers.",
                        "Syntaxe générale : grep [options] motif fichier. Le motif est le texte ou l'expression recherchée et le fichier indique où effectuer la recherche.",
                        "grep \"Linux\" notes.txt recherche le mot Linux dans notes.txt. Si le texte est présent, grep affiche les lignes correspondantes.",
                        "L'option -n affiche les numéros de lignes. L'option -i ignore généralement la différence entre majuscules et minuscules. L'option -r permet une recherche récursive dans des fichiers situés dans un dossier.",
                        "L'option -l affiche uniquement les noms des fichiers contenant une correspondance dans les usages habituels.",
                        "Une recherche peut ne rien retourner sans que cela signifie nécessairement que le fichier est inaccessible : le motif peut simplement ne pas être présent."
                    ],
                    code: {
                        label: "Rechercher des mots dans un fichier",
                        content: "echo \"Linux est un système puissant\" > notes.txt\necho \"Termux permet de découvrir Linux sur Android\" >> notes.txt\ngrep \"Linux\" notes.txt\ngrep -n \"Linux\" notes.txt\ngrep -i \"termux\" notes.txt",
                        explanation: "Les commandes créent un fichier d'exemple puis recherchent des mots. -n ajoute les numéros de ligne et -i rend la recherche insensible à la casse."
                    }
                },
                {
                    heading: "6. Les caractères génériques",
                    paragraphs: [
                        "Les caractères génériques permettent de désigner plusieurs noms à l'aide d'un motif.",
                        "L'astérisque * représente généralement zéro ou plusieurs caractères. Par exemple, *.txt correspond aux noms terminant par .txt.",
                        "Le point d'interrogation ? représente généralement un seul caractère. Par exemple, fichier?.txt peut correspondre à fichier1.txt ou fichierA.txt.",
                        "Les crochets permettent de définir un ensemble ou une plage de caractères dans certains motifs du shell. Par exemple, fichier[123].txt peut correspondre à fichier1.txt, fichier2.txt ou fichier3.txt.",
                        "Ces motifs sont pratiques pour afficher plusieurs fichiers. Il faut toutefois les examiner avant de les utiliser dans une commande qui modifie ou supprime des données."
                    ],
                    code: {
                        label: "Tester les motifs",
                        content: "mkdir -p recherche\ncd recherche\ntouch cours1.txt cours2.txt coursA.txt image.png\nls *.txt\nls cours?.txt\nls cours[12].txt",
                        explanation: "Observe les différences entre les trois motifs. Les résultats dépendent des noms réellement présents."
                    }
                },
                {
                    heading: "7. Combiner les commandes avec le tube |",
                    paragraphs: [
                        "Le caractère | est appelé tube ou pipe. Il transmet la sortie standard d'une commande à l'entrée standard d'une autre commande.",
                        "Cette possibilité permet de construire des traitements plus puissants en assemblant de petits outils.",
                        "Exemple : ls | grep \".txt\" affiche les lignes de la liste de fichiers qui correspondent au motif demandé.",
                        "Le tube ne crée pas automatiquement un fichier. Il transmet des données entre deux commandes.",
                        "On peut utiliser plusieurs tubes successifs, mais il est préférable de comprendre chaque étape avant de construire une chaîne complexe."
                    ],
                    code: {
                        label: "Combiner ls et grep",
                        content: "ls | grep \"txt\"\nls -la | grep \"\\.py\"\nfind . -type f | grep \"\\.txt$\"",
                        explanation: "La sortie de la première commande devient l'entrée de la suivante. Les expressions utilisées dans grep permettent de filtrer les lignes."
                    }
                },
                {
                    heading: "8. Redirections et recherche",
                    paragraphs: [
                        "La redirection > envoie la sortie standard vers un fichier en remplaçant généralement son contenu. La redirection >> ajoute cette sortie à la fin.",
                        "On peut donc enregistrer le résultat d'une recherche pour le consulter plus tard.",
                        "Par exemple, find . -type f > liste.txt enregistre la liste des fichiers trouvés dans liste.txt.",
                        "Attention : si liste.txt existe déjà, le symbole > remplace son contenu. Utilise >> si tu veux ajouter les nouveaux résultats."
                    ],
                    code: {
                        label: "Enregistrer les résultats",
                        content: "find . -type f > liste.txt\ncat liste.txt\nfind . -name \"*.txt\" >> liste.txt\ncat liste.txt",
                        explanation: "Le premier résultat remplace le contenu de liste.txt. Le second est ajouté à la fin du fichier."
                    }
                },
                {
                    heading: "9. Comprendre les opérateurs && et ;",
                    paragraphs: [
                        "Le point-virgule ; permet de séparer plusieurs commandes. Elles sont exécutées successivement, même si une commande précédente rencontre une erreur.",
                        "L'opérateur && permet d'exécuter la commande suivante uniquement si la commande précédente s'est terminée avec succès.",
                        "Ces opérateurs sont utiles pour automatiser des séquences simples.",
                        "Exemple : mkdir test && cd test crée le dossier, puis entre dedans uniquement si la création réussit.",
                        "Avant d'enchaîner plusieurs commandes, vérifie que chacune est correcte et que les effets attendus sont bien compris."
                    ],
                    code: {
                        label: "Enchaîner des commandes",
                        content: "mkdir -p atelier && cd atelier\npwd; ls -la\ntouch resultat.txt && echo \"Recherche terminée\" >> resultat.txt",
                        explanation: "&& conditionne l'exécution à la réussite de la commande précédente. Le point-virgule sépare simplement des commandes."
                    }
                },
                {
                    heading: "10. Rechercher efficacement : méthode professionnelle",
                    paragraphs: [
                        "Une recherche efficace commence par une question précise : cherches-tu un fichier par son nom, un type de fichier ou une expression présente dans son contenu ?",
                        "Si tu connais le nom, utilise find avec -name. Si tu connais l'extension, utilise un motif comme *.py. Si tu cherches une phrase dans le contenu, utilise grep.",
                        "Choisis un répertoire de départ pertinent. Rechercher dans tout l'environnement peut produire trop de résultats et prendre davantage de temps.",
                        "Examine les résultats avant de les modifier. Une recherche doit d'abord permettre de localiser et comprendre les éléments.",
                        "Dans un environnement professionnel, on combine souvent find, grep, ls et les redirections pour établir un diagnostic ou préparer une intervention."
                    ]
                },
                {
                    heading: "11. Quelques erreurs courantes",
                    paragraphs: [
                        "Erreur : cd dossier affiche que le dossier n'existe pas. Vérifie le nom avec ls, les majuscules, les minuscules et ton emplacement avec pwd.",
                        "Erreur : find ne retourne aucun résultat. Vérifie le chemin de départ, le nom recherché et les permissions d'accès.",
                        "Erreur : grep ne trouve pas un mot. Vérifie l'orthographe, la casse et le fichier utilisé. Essaie grep -i si la casse est la seule différence possible.",
                        "Erreur : ls *.txt n'affiche rien. Il est possible qu'aucun fichier correspondant au motif ne se trouve dans le répertoire courant.",
                        "Erreur : une commande retourne trop de résultats. Réduis le périmètre de recherche en utilisant un dossier de départ plus précis."
                    ]
                }
            ],
            practicalWork: {
                title: "Mini-projet : créer un petit moteur de recherche local",
                instructions: [
                    "Reviens dans ton répertoire personnel avec cd ~.",
                    "Crée un dossier nommé laboratoire_recherche.",
                    "Entre dans ce dossier et crée un sous-dossier documents.",
                    "Crée trois fichiers : cours-linux.txt, cours-termux.txt et notes.txt.",
                    "Écris des phrases contenant les mots Linux et Termux dans ces fichiers avec echo et >>.",
                    "Utilise find . -type f pour afficher tous les fichiers du laboratoire.",
                    "Utilise find . -name \"*.txt\" pour rechercher les fichiers texte.",
                    "Utilise grep -n \"Linux\" documents/cours-linux.txt après avoir placé le fichier dans le bon dossier.",
                    "Utilise grep -ri \"Termux\" . pour rechercher ce mot dans les fichiers accessibles du laboratoire.",
                    "Enregistre la liste des fichiers dans inventaire.txt avec find . -type f > inventaire.txt.",
                    "Affiche l'inventaire avec cat inventaire.txt.",
                    "Explique la différence entre find et grep."
                ],
                expectedResult: "Tu dois disposer d'un laboratoire organisé, savoir te déplacer dans ses dossiers, retrouver les fichiers par leur nom, rechercher des mots dans leur contenu et enregistrer les résultats dans un fichier."
            },
            keyPoints: [
                "cd change le répertoire courant.",
                "pwd affiche l'emplacement actuel.",
                "ls affiche le contenu d'un répertoire.",
                "find recherche des fichiers et dossiers dans une arborescence.",
                "grep recherche du texte dans des fichiers.",
                "* représente généralement plusieurs caractères.",
                "? représente généralement un caractère.",
                "| transmet la sortie d'une commande à une autre.",
                "> remplace le contenu d'un fichier de destination.",
                ">> ajoute du contenu à la fin d'un fichier.",
                "&& exécute la commande suivante seulement si la précédente réussit.",
                "; sépare des commandes exécutées successivement."
            ],
            evaluation: [
                {
                    question: "Quelle commande permet de changer de répertoire ?",
                    options: ["cd", "pwd", "grep", "touch"],
                    answer: 0,
                    explanation: "cd signifie change directory et sert à changer le répertoire courant."
                },
                {
                    question: "Quelle commande recherche des fichiers dans une arborescence ?",
                    options: ["echo", "find", "mkdir", "cat"],
                    answer: 1,
                    explanation: "find permet de rechercher des fichiers et des répertoires à partir d'un emplacement donné."
                },
                {
                    question: "Quelle commande recherche un mot dans le contenu d'un fichier ?",
                    options: ["grep", "cd", "pwd", "rmdir"],
                    answer: 0,
                    explanation: "grep recherche un motif textuel dans les données qu'il reçoit."
                },
                {
                    question: "Que signifie le motif *.py dans une recherche de noms ?",
                    options: ["Tous les dossiers uniquement", "Les noms correspondant aux fichiers se terminant par .py", "Un fichier nommé py", "Un dossier racine"],
                    answer: 1,
                    explanation: "L'astérisque représente une suite de caractères et .py indique la fin recherchée du nom."
                },
                {
                    question: "Quelle option de grep permet d'afficher les numéros de ligne ?",
                    options: ["-r", "-n", "-i", "-a"],
                    answer: 1,
                    explanation: "L'option -n affiche les numéros de ligne des correspondances."
                },
                {
                    question: "Quel opérateur transmet la sortie d'une commande à une autre ?",
                    options: ["&&", "|", ">", ";"],
                    answer: 1,
                    explanation: "Le tube | transmet la sortie standard d'une commande vers l'entrée standard d'une autre."
                },
                {
                    question: "Que fait la redirection > ?",
                    options: ["Elle change de dossier", "Elle envoie la sortie vers un fichier en remplaçant généralement son contenu", "Elle supprime un dossier", "Elle recherche un mot"],
                    answer: 1,
                    explanation: "La redirection > écrit la sortie dans un fichier et remplace son contenu existant."
                },
                {
                    question: "Quelle est la particularité de l'opérateur && ?",
                    options: ["Il exécute toujours la seconde commande", "Il exécute la seconde commande seulement si la première réussit", "Il supprime les fichiers", "Il recherche des dossiers"],
                    answer: 1,
                    explanation: "&& conditionne l'exécution de la seconde commande à la réussite de la première."
                },
                {
                    question: "Quelle commande permet d'afficher le répertoire personnel ?",
                    options: ["cd ~", "rm ~", "grep ~", "touch ~"],
                    answer: 0,
                    explanation: "cd ~ permet de se rendre dans le répertoire personnel."
                },
                {
                    question: "Quelle différence essentielle existe entre find et grep ?",
                    options: ["Aucune différence", "find recherche des éléments dans les dossiers, grep recherche du texte dans le contenu", "grep crée des dossiers et find les supprime", "find sert uniquement à afficher des images"],
                    answer: 1,
                    explanation: "find travaille sur l'arborescence et les caractéristiques des éléments. grep recherche des motifs dans du texte."
                }
            ]
        }
    ];

    if (typeof lessons !== "undefined" && Array.isArray(lessons)) {
        lessonsModule3.forEach(function (newLesson) {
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
        window.termuxLessonsModule3 = lessonsModule3;
    }

    if (typeof module !== "undefined" && module.exports) {
        module.exports = lessonsModule3;
    }

})();

