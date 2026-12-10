"use strict";

/* =========================================================
   TERMUX ACADEMY SCHOOL
   MODULE 3 : MAÎTRISER LES COMMANDES LINUX ESSENTIELLES
   Fichier : data/lesson-07-09.js

   Trois cours complets :
   - Leçon 7 : Comprendre le système de fichiers Linux
   - Leçon 8 : Créer, déplacer, copier et supprimer
   - Leçon 9 : Navigation et recherche

   Dépendance : data/lessons.js doit être chargé avant ce fichier.
========================================================= */

(function () {
    const lessonsModule3 = [

        /* =====================================================
           LEÇON 7
           COMPRENDRE LE SYSTÈME DE FICHIERS LINUX
        ===================================================== */

        {
            id: "termux-001-l07",
            courseSlug: "maitriser-termux-debutant",
            title: "Comprendre le système de fichiers Linux",
            duration: "3 heures",

            introduction:
                "Dans cette septième leçon, tu vas découvrir comment Linux organise les données d'un appareil. Lorsque tu utilises Android, tu manipules habituellement des applications, des photos, des vidéos et des documents à travers des icônes et des menus. Dans Termux, tu vas apprendre à retrouver et à manipuler ces éléments à l'aide du terminal. Pour devenir autonome, il est indispensable de comprendre la différence entre un fichier et un dossier, le rôle du répertoire racine, les chemins absolus et relatifs, les répertoires personnels et les permissions. Nous allons étudier ces notions progressivement, avec des exemples adaptés à Android et à Termux. Tu apprendras également à observer l'organisation de ton environnement sans supprimer ni modifier accidentellement des données.",

            objectives: [
                "Définir un système de fichiers et expliquer son utilité.",
                "Distinguer un fichier, un dossier et un répertoire.",
                "Comprendre l'organisation générale des répertoires Linux.",
                "Identifier le répertoire racine / et le répertoire personnel.",
                "Comprendre les chemins absolus et les chemins relatifs.",
                "Reconnaître les fichiers cachés et les extensions.",
                "Comprendre les notions de propriétaire et de permissions.",
                "Utiliser pwd, ls, stat, file et les commandes d'observation.",
                "Identifier les particularités du système de fichiers de Termux.",
                "Réaliser un exercice d'exploration sans risque."
            ],

            sections: [
                {
                    heading: "1. Définition : qu'est-ce qu'un système de fichiers ?",
                    paragraphs: [
                        "Un système de fichiers est une méthode utilisée par un système d'exploitation pour organiser, nommer, stocker, retrouver et gérer les données sur un support de stockage. Ce support peut être la mémoire interne d'un téléphone, une carte mémoire, un disque dur ou une clé USB.",
                        "Imagine une bibliothèque. Les livres sont rangés dans des rayons, les rayons dans des salles et chaque livre possède un titre ou une référence. Un système de fichiers fonctionne selon une idée comparable : les données sont organisées dans des fichiers et des répertoires afin que le système et l'utilisateur puissent les retrouver.",
                        "Sans organisation, les données seraient difficiles à identifier. Le système de fichiers permet donc de savoir où se trouve un élément, comment il est nommé et quelles opérations sont autorisées sur lui.",
                        "Linux utilise une organisation hiérarchique en forme d'arbre. Cette organisation commence à un point principal appelé répertoire racine. À partir de ce point, on trouve des répertoires, puis d'autres répertoires et des fichiers."
                    ],
                    bullets: [
                        "Stocker les données de manière organisée.",
                        "Retrouver rapidement un fichier.",
                        "Distinguer les différents utilisateurs et leurs accès.",
                        "Contrôler les opérations autorisées.",
                        "Faciliter la gestion des programmes et des ressources."
                    ]
                },

                {
                    heading: "2. Comprendre les fichiers et les répertoires",
                    paragraphs: [
                        "Un fichier est un élément qui contient des données. Il peut s'agir d'un texte, d'une image, d'une vidéo, d'un programme, d'une configuration ou d'une base de données. Chaque fichier possède un nom et peut être associé à des informations comme sa taille, sa date de modification et ses permissions.",
                        "Un répertoire, souvent appelé dossier, est un espace qui permet de regrouper des fichiers et d'autres répertoires. Par exemple, un dossier nommé Documents peut contenir un fichier cours.txt et un sous-dossier Informatique.",
                        "Le nom d'un fichier peut contenir une extension. Dans cours.txt, l'extension .txt indique généralement un fichier texte. Dans photo.jpg, .jpg indique généralement une image JPEG. Attention : une extension est une indication de format, elle ne garantit pas à elle seule le véritable contenu du fichier.",
                        "Linux distingue généralement les majuscules et les minuscules dans les noms. Ainsi, Rapport.txt et rapport.txt peuvent être deux fichiers différents. Il est important de respecter exactement les noms lorsque tu écris une commande.",
                        "Un nom peut contenir des espaces, mais il faut alors faire attention à la manière de le saisir dans le terminal. Nous étudierons les guillemets et les caractères d'échappement dans les prochaines manipulations."
                    ],
                    code: {
                        label: "Exemples de noms de fichiers et de dossiers",
                        content: "cours.txt\nphoto.jpg\nprogramme.py\nconfiguration.conf\nDocuments/\nProjets/\nnotes-de-cours.md",
                        explanation:
                            "Les quatre premiers exemples sont des noms de fichiers. Documents/ et Projets/ représentent des répertoires dans cette convention d'écriture. Le caractère / final est seulement une manière de montrer qu'il s'agit d'un dossier."
                    }
                },

                {
                    heading: "3. L'organisation hiérarchique et le répertoire racine",
                    paragraphs: [
                        "Dans Linux, le répertoire racine porte le symbole /. Il constitue le point de départ de l'arborescence. Tous les chemins absolus du système commencent à partir de ce répertoire.",
                        "Le répertoire /home contient souvent les répertoires personnels des utilisateurs sur un système Linux classique. Le répertoire /etc contient des fichiers de configuration du système. Le répertoire /usr contient notamment de nombreux programmes, bibliothèques et ressources. Le répertoire /tmp est généralement destiné à des fichiers temporaires.",
                        "D'autres répertoires ont des fonctions particulières : /dev représente des périphériques sous forme de fichiers, /proc expose des informations sur le noyau et les processus, et /var accueille des données variables comme certains journaux.",
                        "Cette présentation décrit l'organisation Linux générale. Android possède sa propre architecture et des mécanismes de sécurité spécifiques. Termux fonctionne dans un environnement adapté à Android : tous les répertoires d'une distribution Linux classique ne sont donc pas nécessairement présents ou accessibles de la même façon.",
                        "Dans Termux, ton environnement personnel se trouve généralement dans un chemin ressemblant à /data/data/com.termux/files/home. Tu n'as pas besoin de mémoriser immédiatement ce chemin : la commande pwd te permettra de connaître ton emplacement réel."
                    ],
                    bullets: [
                        "/ : racine de l'arborescence.",
                        "/home : répertoires personnels sur de nombreux Linux classiques.",
                        "/etc : fichiers de configuration.",
                        "/usr : programmes et ressources.",
                        "/tmp : données temporaires.",
                        "/var : données variables.",
                        "/dev : représentation des périphériques.",
                        "/proc : informations sur le système et les processus."
                    ],
                    code: {
                        label: "Observer les répertoires accessibles",
                        content: "ls /\nls /data\npwd\nls -la",
                        explanation:
                            "La première commande affiche le contenu de la racine visible depuis ton environnement. La deuxième tente d'observer /data, si cet accès est autorisé. pwd affiche ton emplacement actuel. ls -la affiche aussi les éléments cachés et plusieurs détails. Un refus d'accès à certains emplacements Android est normal."
                    }
                },

                {
                    heading: "4. Le répertoire personnel de Termux",
                    paragraphs: [
                        "Le répertoire personnel est l'espace de travail associé à ton utilisateur. Dans Termux, il est généralement désigné par le symbole ~. C'est dans cet espace que tu peux organiser tes cours, tes scripts, tes projets et tes fichiers personnels.",
                        "Le symbole ~ est un raccourci vers ton répertoire personnel. Il évite de devoir écrire le chemin complet à chaque commande. Par exemple, ls ~ demande l'affichage du contenu du répertoire personnel.",
                        "Le répertoire courant est le dossier dans lequel le terminal se trouve au moment où tu exécutes une commande. Le connaître est essentiel : une commande utilisant un chemin relatif agit par rapport à cet emplacement.",
                        "Ne confonds pas le répertoire personnel avec la racine /. La racine représente le début de toute l'arborescence, tandis que le répertoire personnel correspond à ton espace de travail."
                    ],
                    code: {
                        label: "Commandes de découverte",
                        content: "pwd\nprintf '%s\\n' \"$HOME\"\nls ~\ncd ~\npwd",
                        explanation:
                            "pwd affiche le répertoire courant. $HOME contient généralement le chemin du répertoire personnel. ls ~ affiche son contenu. cd ~ permet de s'y déplacer. Le dernier pwd confirme le nouvel emplacement."
                    }
                },

                {
                    heading: "5. Chemin absolu et chemin relatif : deux notions fondamentales",
                    paragraphs: [
                        "Un chemin est une suite de noms qui indique comment atteindre un fichier ou un répertoire. Il existe deux grandes manières de décrire cette localisation : le chemin absolu et le chemin relatif.",
                        "Un chemin absolu commence à partir de la racine /. Il décrit l'emplacement sans dépendre du répertoire courant. Par exemple, /home/alex/Documents/cours.txt est un chemin absolu dans un système où cette organisation existe.",
                        "Un chemin relatif est interprété à partir du répertoire courant. Si tu te trouves dans /home/alex et que tu saisis Documents/cours.txt, le système recherche ce fichier dans /home/alex/Documents.",
                        "Le symbole . désigne le répertoire courant. Le symbole .. désigne le répertoire parent, c'est-à-dire le dossier qui contient le dossier actuel. Ces deux symboles sont très utilisés dans les chemins relatifs.",
                        "Il faut donc toujours savoir où tu te trouves avant d'exécuter une commande utilisant un chemin relatif. La commande pwd est ton premier outil de vérification."
                    ],
                    code: {
                        label: "Exemples de chemins",
                        content: "Chemin absolu : /data/data/com.termux/files/home/Documents/cours.txt\nChemin relatif : Documents/cours.txt\nRépertoire courant : .\nRépertoire parent : ..\nDepuis le dossier courant : ./script.py\nDepuis le dossier parent : ../notes.txt",
                        explanation:
                            "Le chemin absolu commence par /. Les autres exemples sont relatifs à l'emplacement actuel. Les chemins sont des illustrations : le fichier doit réellement exister pour être ouvert."
                    }
                },

                {
                    heading: "6. Les fichiers cachés, les extensions et les informations",
                    paragraphs: [
                        "Sous Linux, un nom qui commence par un point est généralement considéré comme caché par les outils d'affichage classiques. Par exemple, .bashrc ou .profile peuvent contenir des paramètres de configuration.",
                        "Caché ne signifie pas secret ni protégé. Cela signifie principalement que les commandes d'affichage ordinaires ne montrent pas cet élément par défaut. La commande ls -a permet de voir les fichiers cachés.",
                        "L'extension est une partie du nom qui donne souvent une indication sur le type de fichier. Un fichier .py contient habituellement du code Python, tandis qu'un fichier .sh contient habituellement un script shell. Linux peut néanmoins déterminer le type réel à partir du contenu et de sa structure.",
                        "La commande file permet d'obtenir une indication sur le type d'un fichier. La commande stat fournit des informations détaillées comme la taille, les dates et les permissions, si elle est disponible dans ton environnement.",
                        "La taille d'un fichier est souvent exprimée en octets. Les unités courantes sont le kilo-octet (Ko), le mégaoctet (Mo) et le gigaoctet (Go). Dans les usages informatiques, les conventions décimales et binaires peuvent différer : 1 Ko décimal vaut 1 000 octets, tandis que 1 Kio vaut 1 024 octets."
                    ],
                    code: {
                        label: "Afficher les détails",
                        content: "ls -a\nls -lh\nfile nom-du-fichier\nstat nom-du-fichier",
                        explanation:
                            "Remplace nom-du-fichier par un fichier qui existe réellement. ls -a montre les éléments cachés. ls -lh présente les tailles dans un format lisible. file identifie le type probable. stat affiche des métadonnées détaillées."
                    }
                },

                {
                    heading: "7. Comprendre les permissions Linux",
                    paragraphs: [
                        "Les permissions déterminent les opérations autorisées sur un fichier ou un répertoire. Dans le modèle classique de Linux, les permissions principales sont la lecture, l'écriture et l'exécution.",
                        "La lecture, représentée par r, permet de consulter le contenu d'un fichier. L'écriture, représentée par w, permet de modifier le fichier. L'exécution, représentée par x, permet de lancer un programme ou de traverser un répertoire selon le contexte.",
                        "Les permissions sont généralement présentées pour trois catégories : le propriétaire du fichier, le groupe associé et les autres utilisateurs. La commande ls -l permet d'observer une représentation de ces permissions.",
                        "Un exemple courant est rwxr-xr--. Les trois premiers caractères concernent le propriétaire : rwx. Les trois suivants concernent le groupe : r-x. Les trois derniers concernent les autres : r--.",
                        "Les permissions peuvent aussi être représentées par des nombres en notation octale. r vaut 4, w vaut 2 et x vaut 1. On additionne les valeurs pour chaque catégorie. Ainsi, 7 correspond à 4 + 2 + 1, soit rwx ; 5 correspond à 4 + 1, soit r-x ; 4 correspond à r--.",
                        "La valeur 755 correspond donc à rwxr-xr-x. La valeur 644 correspond à rw-r--r--. Ces notations sont utiles pour comprendre chmod, mais il ne faut pas modifier les permissions au hasard. Dans Android, certaines restrictions supplémentaires s'appliquent et ne sont pas supprimées par chmod."
                    ],
                    code: {
                        label: "Lire une permission",
                        content: "ls -l\n\nExemple de résultat :\n-rwxr-xr-- 1 utilisateur groupe 1200 Dec 10 10:00 script.sh\n\nNotation numérique :\n7 = 4 + 2 + 1 = rwx\n5 = 4 + 0 + 1 = r-x\n4 = 4 + 0 + 0 = r--\n\n755 = rwxr-xr-x\n644 = rw-r--r--",
                        explanation:
                            "Le premier caractère indique généralement le type d'élément : - pour un fichier ordinaire et d pour un répertoire. Les neuf caractères suivants décrivent les permissions du propriétaire, du groupe et des autres."
                    }
                },

                {
                    heading: "8. Formules et syntaxes à connaître",
                    paragraphs: [
                        "Une syntaxe est la forme correcte à respecter pour écrire une commande. Une commande Linux peut être composée d'un nom, d'options et d'arguments.",
                        "Forme générale : commande [options] [arguments]. Les crochets indiquent ici des éléments facultatifs dans cette représentation pédagogique. Ils ne doivent pas être saisis littéralement.",
                        "Un argument indique souvent la cible sur laquelle agir. Une option modifie le comportement de la commande. Par exemple, dans ls -la, ls est la commande et -la regroupe deux options : -l pour le format détaillé et -a pour afficher les éléments cachés.",
                        "Une formule utile pour les permissions est : valeur d'une catégorie = valeur de r + valeur de w + valeur de x. La valeur maximale est 7, obtenue par 4 + 2 + 1.",
                        "Pour convertir une taille en octets vers des kilo-octets décimaux, on peut utiliser la formule : Ko = octets / 1 000. Pour les kibioctets : Kio = octets / 1 024. Cette différence explique certains écarts entre les affichages."
                    ],
                    code: {
                        label: "Exemples de syntaxes",
                        content: "commande [option] [cible]\nls -la\nstat fichier.txt\nfile image.png\nchmod 755 script.sh",
                        explanation:
                            "Ces commandes illustrent la structure commande-option-argument. chmod 755 est présenté pour expliquer la syntaxe ; ne l'applique qu'à un fichier dont tu comprends les permissions et le besoin."
                    }
                },

                {
                    heading: "9. Atelier guidé : explorer sans rien supprimer",
                    paragraphs: [
                        "Nous allons maintenant effectuer une exploration contrôlée de ton environnement Termux. L'objectif n'est pas de modifier le système, mais de reconnaître les emplacements et d'apprendre à lire les informations.",
                        "Commence toujours par pwd. Cette commande te donne un point de repère. Ensuite, observe ton répertoire personnel avec ls -la. Tu peux comparer le résultat de ls et de ls -a pour comprendre la différence.",
                        "Essaie ensuite de consulter quelques emplacements accessibles. Si Android refuse l'accès à un répertoire, ne cherche pas à contourner la protection. Cette restriction protège les données des applications et fait partie du fonctionnement normal d'Android.",
                        "Enfin, observe les informations d'un fichier de configuration ou d'un fichier personnel que tu connais. Ne modifie pas son contenu pendant cet atelier."
                    ],
                    code: 
