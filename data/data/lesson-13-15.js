
"use strict";

/* =========================================================
   TERMUX ACADEMY SCHOOL
   MODULE 5 : ORGANISATION ET EDITION DES FICHIERS
   Fichier : data/lesson-13-15.js
========================================================= */

(function () {
    const lessonsModule5 = [

        /* =====================================================
           LEÇON 13 : ORGANISER SES PROJETS DANS TERMUX
        ===================================================== */

        {
            id: "termux-001-l13",
            courseSlug: "maitriser-termux-debutant",
            title: "Organiser ses projets dans Termux",
            duration: "2 heures 30 minutes",

            introduction:
                "Dans les modules précédents, tu as appris à utiliser le terminal, naviguer dans le système de fichiers Linux, créer des dossiers, installer des paquets et exécuter des commandes. Tu vas maintenant apprendre à organiser correctement ton espace de travail. Un développeur ne doit pas seulement savoir écrire des commandes : il doit aussi savoir où ranger ses programmes, comment nommer ses fichiers, comment séparer ses projets et comment retrouver rapidement ses travaux. Cette leçon présente les méthodes professionnelles d'organisation des fichiers et dossiers dans Termux. Tu réaliseras progressivement une structure de travail qui pourra accueillir tes futurs projets Python, tes scripts Bash, tes applications et tes outils informatiques.",

            objectives: [
                "Comprendre la notion d'espace de travail.",
                "Comprendre l'organisation hiérarchique des dossiers.",
                "Identifier les dossiers importants de Termux.",
                "Créer une structure de projets organisée.",
                "Utiliser pwd, ls, cd, mkdir et tree.",
                "Adopter des règles de nommage professionnelles.",
                "Séparer les projets, les ressources et les sauvegardes.",
                "Éviter les erreurs d'organisation courantes.",
                "Construire un espace de travail réutilisable."
            ],

            sections: [
                {
                    heading: "1. Qu'est-ce qu'un espace de travail ?",
                    paragraphs: [
                        "Un espace de travail est un emplacement dans lequel tu ranges les fichiers, dossiers et ressources nécessaires à tes activités. En informatique, il peut contenir des programmes, des documents, des images, des fichiers de configuration, des bases de données et des sauvegardes.",
                        "Dans Termux, ton espace de travail se trouve généralement dans le système de fichiers privé de l'application. Tu peux y créer autant de dossiers que nécessaire, dans la limite de l'espace de stockage disponible.",
                        "Imagine que tu apprennes simultanément Python, Linux et la cybersécurité. Si tu ranges tous tes fichiers dans un seul dossier sans organisation, tu risques rapidement de ne plus retrouver tes travaux. Un espace de travail structuré permet de résoudre ce problème.",
                        "Une bonne organisation améliore la lisibilité, facilite la maintenance et réduit les erreurs. Elle est particulièrement importante lorsque tes projets deviennent plus complexes."
                    ],
                    bullets: [
                        "Un projet doit avoir un emplacement identifiable.",
                        "Les fichiers d'un même projet doivent être regroupés.",
                        "Les sauvegardes doivent être séparées des fichiers de travail.",
                        "Les noms doivent être compréhensibles et cohérents.",
                        "Une structure claire facilite la collaboration."
                    ]
                },
                {
                    heading: "2. Comprendre la structure des dossiers Linux",
                    paragraphs: [
                        "Linux organise les données sous la forme d'une arborescence. Une arborescence est une structure hiérarchique composée de dossiers et de fichiers. Elle ressemble à un arbre : un dossier peut contenir plusieurs sous-dossiers, qui peuvent eux-mêmes contenir d'autres éléments.",
                        "Le symbole / représente la racine du système de fichiers. C'est le point de départ de l'arborescence. Dans Termux, ton environnement possède son propre espace privé et ton répertoire personnel est généralement accessible avec le raccourci ~.",
                        "Le répertoire personnel est l'emplacement de départ recommandé pour organiser tes travaux. Tu peux le retrouver avec la commande pwd.",
                        "Un chemin absolu décrit l'emplacement complet d'un fichier depuis la racine. Un chemin relatif décrit son emplacement à partir du dossier dans lequel tu te trouves actuellement."
                    ],
                    code: {
                        label: "Identifier son emplacement",
                        content: "pwd\nls\nls -la\ncd ~\npwd",
                        explanation:
                            "pwd affiche le répertoire actuel. ls affiche son contenu. ls -la affiche également les éléments cachés et des informations supplémentaires. cd ~ permet de revenir au répertoire personnel."
                    }
                },
                {
                    heading: "3. Les commandes essentielles pour organiser son travail",
                    paragraphs: [
                        "La commande mkdir permet de créer un dossier. Elle accepte plusieurs noms de dossiers et peut créer une structure complète avec l'option -p.",
                        "La commande cd permet de changer de répertoire. Elle peut recevoir un chemin absolu ou relatif.",
                        "La commande ls permet de consulter le contenu d'un dossier. L'option -l donne une présentation détaillée et l'option -a affiche aussi les fichiers cachés.",
                        "La commande mv permet de déplacer ou renommer un élément. La commande cp permet de copier un fichier ou un dossier. Pour copier un dossier avec son contenu, on utilise généralement l'option -r.",
                        "La commande tree peut présenter une structure sous forme d'arbre lorsqu'elle est installée. Elle n'est pas indispensable : ls -R peut aussi afficher récursivement le contenu des sous-dossiers."
                    ],
                    code: {
                        label: "Créer et explorer des dossiers",
                        content: "mkdir -p ~/Academy/{Python,Linux,Bash,Cybersecurite}\ncd ~/Academy\npwd\nls -la\nmkdir -p Python/exercices\nmkdir -p Python/projets\nls -R",
                        explanation:
                            "Cette démonstration crée un dossier Academy et plusieurs sous-dossiers. La syntaxe avec accolades permet de créer plusieurs répertoires en une commande dans les shells qui prennent en charge cette expansion, notamment Bash."
                    }
                },
                {
                    heading: "4. Concevoir une structure professionnelle",
                    paragraphs: [
                        "Une structure professionnelle doit être suffisamment simple pour être comprise rapidement et suffisamment complète pour accompagner l'évolution de tes projets.",
                        "Tu peux créer un dossier principal nommé Academy. À l'intérieur, chaque domaine possède son propre dossier. Python contient les exercices et les programmes Python. Linux contient les commandes et les notes. Bash contient les scripts shell. Cybersecurite contient les exercices et les ressources autorisées.",
                        "Pour un projet important, crée un dossier indépendant avec des sous-dossiers dédiés au code source, aux documents et aux sauvegardes. Cette séparation évite de mélanger les différents types de fichiers.",
                        "Il est préférable d'utiliser des noms simples, descriptifs et cohérents. Évite les noms comme nouveau, test2 ou fichierfinalfinal. Préfère des noms qui décrivent précisément le contenu."
                    ],
                    code: {
                        label: "Structure recommandée",
                        content: "mkdir -p ~/Academy/Python/exercices\nmkdir -p ~/Academy/Python/projets\nmkdir -p ~/Academy/Linux/commandes\nmkdir -p ~/Academy/Bash/scripts\nmkdir -p ~/Academy/Cybersecurite/laboratoire\nmkdir -p ~/Academy/Ressources\nmkdir -p ~/Academy/Sauvegardes\nls -R ~/Academy",
                        explanation:
                            "Tu obtiens une structure organisée par domaine. Le dossier laboratoire est destiné aux exercices autorisés et isolés, pas aux systèmes appartenant à des tiers."
                    }
                },
                {
                    heading: "5. Les règles de nommage des fichiers et dossiers",
                    paragraphs: [
                        "Le nommage consiste à choisir des noms pour les fichiers et les dossiers. Une bonne convention de nommage permet de reconnaître rapidement le contenu d'un élément.",
                        "Tu peux utiliser des lettres minuscules, des chiffres et des tirets. Les noms sans espaces sont souvent plus faciles à manipuler dans le terminal. Par exemple, exercice-python-01.py est plus pratique que Mon premier exercice Python.py.",
                        "L'extension d'un fichier indique généralement son type ou le programme auquel il est destiné. Un fichier .py contient habituellement du code Python, un fichier .sh contient un script shell et un fichier .txt contient du texte brut.",
                        "L'extension ne garantit cependant pas à elle seule le contenu réel du fichier. Un fichier renommé en .py ne devient pas automatiquement un programme Python valide."
                    ],
                    bullets: [
                        "Utiliser des noms descriptifs.",
                        "Éviter les espaces lorsque cela simplifie les commandes.",
                        "Conserver des extensions cohérentes.",
                        "Numéroter les exercices si cela aide à les classer.",
                        "Éviter les noms ambigus et les doublons."
                    ]
                },
                {
                    heading: "6. Déplacer, copier et renommer les projets",
                    paragraphs: [
                        "L'organisation d'un espace de travail évolue. Tu peux avoir besoin de déplacer un projet, d'en faire une copie avant une modification ou de renommer un dossier.",
                        "La commande mv sert à déplacer un élément d'un emplacement vers un autre. Elle sert également à renommer un fichier ou un dossier.",
                        "La commande cp permet de réaliser une copie. Pour copier un dossier et son contenu, utilise cp -r. Vérifie toujours le chemin de destination avant une opération importante.",
                        "Attention : déplacer ou remplacer un fichier peut avoir des conséquences. Avant une opération qui risque d'écraser des données, vérifie les noms et les emplacements."
                    ],
                    code: {
                        label: "Copier et déplacer",
                        content: "mkdir -p ~/Academy/Archives\ncp -r ~/Academy/Python ~/Academy/Archives/Python-copie\nmv ~/Academy/Bash ~/Academy/Scripts-Bash\nls -la ~/Academy\nls -R ~/Academy/Archives",
                        explanation:
                            "La première commande prépare un dossier d'archives. La deuxième copie le dossier Python. La troisième renomme Bash en Scripts-Bash."
                    }
                },
                {
                    heading: "7. Sauvegardes et bonnes pratiques",
                    paragraphs: [
                        "Une sauvegarde est une copie de données conservée pour pouvoir les récupérer en cas de suppression accidentelle, de panne ou de modification incorrecte.",
                        "Pour un débutant, une première méthode consiste à copier régulièrement les dossiers importants dans un dossier Sauvegardes. Pour des projets plus avancés, des outils de gestion de versions comme Git permettent de conserver l'historique des modifications.",
                        "Une sauvegarde stockée uniquement dans le même emplacement que les fichiers originaux ne protège pas contre toutes les situations. Une copie externe ou distante peut être utile, mais elle doit être protégée et gérée avec prudence.",
                        "Ne supprime jamais un dossier important simplement parce que son nom te semble inutile. Vérifie d'abord son contenu et son rôle."
                    ],
                    code: {
                        label: "Créer une copie de sécurité",
                        content: "mkdir -p ~/Academy/Sauvegardes\ncp -r ~/Academy/Python ~/Academy/Sauvegardes/Python-avant-modification\nls -R ~/Academy/Sauvegardes",
                        explanation:
                            "Cette opération crée une copie locale. Pour une véritable stratégie de sauvegarde, conserve également une copie sur un support ou un service distinct et sécurisé."
                    }
                },
                {
                    heading: "8. Erreurs fréquentes et solutions",
                    paragraphs: [
                        "Erreur : No such file or directory. Cela signifie généralement que le chemin indiqué n'existe pas. Vérifie ton emplacement avec pwd et le contenu avec ls.",
                        "Erreur : Permission denied. Tu ne disposes pas des droits nécessaires pour effectuer l'opération. Vérifie le dossier concerné et évite de modifier les permissions au hasard.",
                        "Erreur : File exists. Un élément portant déjà ce nom existe. Consulte le contenu du dossier avant de choisir un autre nom.",
                        "Erreur : tu ne retrouves plus ton projet. Utilise pwd pour connaître ton emplacement, puis ls pour examiner les dossiers disponibles. Tu peux aussi revenir à ton répertoire personnel avec cd ~."
                    ],
                    code: {
                        label: "Diagnostic rapide",
                        content: "pwd\nls -la\ncd ~\nfind ~/Academy -maxdepth 3 -type d",
                        explanation:
                            "Ces commandes permettent de retrouver son emplacement et de rechercher les dossiers de travail dans Academy."
                    }
                }
            ],

            practicalWork: {
                title: "Atelier pratique : construire ton espace de travail",
                instructions: [
                    "Ouvre Termux.",
                    "Vérifie ton répertoire avec pwd.",
                    "Crée le dossier Academy.",
                    "Crée les dossiers Python, Linux, Bash, Cybersecurite, Ressources et Sauvegardes.",
                    "Ajoute les sous-dossiers exercices et projets dans Python.",
                    "Ajoute un dossier commandes dans Linux.",
                    "Affiche toute la structure créée.",
                    "Copie le dossier Python dans Sauvegardes.",
                    "Vérifie que la copie existe."
                ],
                commands:
                    "cd ~\nmkdir -p Academy/{Python/{exercices,projets},Linux/commandes,Bash/scripts,Cybersecurite/laboratoire,Ressources,Sauvegardes}\nls -R Academy\ncp -r Academy/Python Academy/Sauvegardes/Python-copie\nls -R Academy/Sauvegardes",
                expectedResult:
                    "Tu dois obtenir un dossier Academy contenant les domaines de travail et une copie du dossier Python dans Sauvegardes."
            },

            keyPoints: [
                "Un espace de travail organise les projets et leurs ressources.",
                "Linux utilise une arborescence de fichiers et de dossiers.",
                "Le symbole ~ représente le répertoire personnel.",
                "mkdir crée des dossiers.",
                "cd change de répertoire.",
                "pwd affiche l'emplacement actuel.",
                "ls affiche le contenu d'un dossier.",
                "cp -r copie un dossier et son contenu.",
                "mv déplace ou renomme un élément.",
                "Les sauvegardes protègent contre certaines pertes de données."
            ],

            evaluation: [
                {
                    question: "À quoi sert un espace de travail ?",
                    options: [
                        "À organiser les fichiers et projets",
                        "À augmenter automatiquement la mémoire RAM",
                        "À supprimer les applications Android",
                        "À remplacer Internet"
                    ],
                    answer: 0,
                    explanation: "Un espace de travail regroupe et organise les ressources nécessaires aux projets."
                },
                {
                    question: "Quelle commande affiche le répertoire actuel ?",
                    options: ["ls", "pwd", "mkdir", "mv"],
                    answer: 1,
                    explanation: "pwd signifie print working directory."
                },
                {
                    question: "Que représente le symbole ~ dans Termux ?",
                    options: [
                        "La racine Android",
                        "Le répertoire personnel",
                        "Un fichier caché",
                        "Une commande de suppression"
                    ],
                    answer: 1,
                    explanation: "Le tilde ~ est un raccourci vers le répertoire personnel."
                },
                {
                    question: "Quelle commande crée un dossier ?",
                    options: ["mkdir", "pwd", "cat", "clear"],
                    answer: 0,
                    explanation: "mkdir signifie make directory."
                },
                {
                    question: "Quelle option permet de copier un dossier avec son contenu ?",
                    options: ["-l", "-a", "-r", "-p"],
                    answer: 2,
                    explanation: "L'option -r effectue une copie récursive."
                },
                {
                    question: "Quelle commande peut renommer un dossier ?",
                    options: ["mv", "pwd", "whoami", "date"],
                    answer: 0,
                    explanation: "mv permet de déplacer ou renommer un élément."
                },
                {
                    question: "Pourquoi créer des sauvegardes ?",
                    options: [
                        "Pour rendre les fichiers invisibles",
                        "Pour récupérer des données en cas de problème",
                        "Pour désinstaller Linux",
                        "Pour accélérer automatiquement Internet"
                    ],
                    answer: 1,
                    explanation: "Une sauvegarde permet de restaurer des données perdues ou modifiées."
                },
                {
                    question: "Que faire devant No such file or directory ?",
                    options: [
                        "Supprimer Termux",
                        "Vérifier le chemin et l'emplacement",
                        "Redémarrer obligatoirement Android",
                        "Désactiver toutes les protections"
                    ],
                    answer: 1,
                    explanation: "Il faut vérifier que le chemin indiqué existe réellement."
                }
            ]
        },

        /* =====================================================
           LEÇON 14 : CREER ET MODIFIER UN FICHIER TEXTE
        ===================================================== */

        {
            id: "termux-001-l14",
            courseSlug: "maitriser-termux-debutant",
            title: "Créer et modifier un fichier texte",
            duration: "2 heures 45 minu
