"use strict";

/* ==================================================
   TERMUX ACADEMY SCHOOL
   Fichier : data/lessons.js
   Cours détaillés : Formation Termux sur Android
================================================== */

const lessons = [

/* ==================================================
   LEÇON 1
================================================== */

{
    id: "termux-001-l01",
    courseSlug: "maitriser-termux-debutant",
    title: "Qu'est-ce que Termux ?",
    duration: "2 heures",

    introduction:
        "Bienvenue dans ta première véritable leçon de Termux Academy School. Avant d'apprendre à programmer, à utiliser des outils Linux ou à développer des projets sur Android, tu dois comprendre l'environnement dans lequel tu vas travailler. Termux est un outil particulièrement intéressant parce qu'il permet d'utiliser un terminal Linux directement depuis un téléphone Android. Dans cette leçon, nous allons avancer progressivement. Tu vas découvrir ce qu'est Termux, comprendre son fonctionnement, apprendre ce qu'est un terminal, identifier ses possibilités et ses limites, puis réaliser tes premières manipulations. Même si tu n'as jamais utilisé une commande informatique, tu pourras suivre cette leçon.",

    objectives: [
        "Définir précisément Termux et comprendre son fonctionnement.",
        "Comprendre la différence entre Android, Linux et un environnement de terminal.",
        "Découvrir le rôle d'un terminal et d'un interpréteur de commandes.",
        "Comprendre la structure générale d'une commande.",
        "Découvrir les principaux domaines d'utilisation de Termux.",
        "Comprendre les notions de paquets, dépôts, répertoires et scripts.",
        "Identifier les possibilités et les limites de Termux sur Android.",
        "Adopter les bonnes pratiques de sécurité.",
        "Exécuter tes premières commandes et interpréter leurs résultats."
    ],

    sections: [

        {
            heading: "1. Comprendre pourquoi Termux existe",
            paragraphs: [
                "Les téléphones Android sont devenus de véritables outils informatiques. Ils permettent de communiquer, de consulter Internet, de prendre des photos et d'utiliser des milliers d'applications. Pourtant, lorsqu'on souhaite apprendre sérieusement l'informatique, on rencontre rapidement certaines limites. La plupart des applications proposent des interfaces graphiques : on touche un bouton, on ouvre un menu ou on sélectionne une option. Cette approche est pratique, mais elle ne permet pas toujours de comprendre comment fonctionne un système informatique.",
                "Dans le monde de l'administration système, de la programmation et du développement, les professionnels utilisent souvent un terminal. Le terminal leur permet d'envoyer des instructions directement à un environnement informatique. Ils peuvent ainsi créer des fichiers, organiser des dossiers, installer des programmes, exécuter des scripts et automatiser certaines opérations.",
                "Termux répond précisément à ce besoin sur Android. Il met à disposition un environnement de terminal dans lequel tu peux utiliser de nombreux outils issus de l'écosystème Linux. Tu n'as donc pas besoin de posséder immédiatement un ordinateur pour commencer à apprendre certaines compétences techniques.",
                "Il faut cependant comprendre une chose : Termux n'est pas une baguette magique qui transforme automatiquement ton téléphone en ordinateur de bureau. Il fournit un environnement logiciel adapté à Android. Certaines fonctions restent limitées par le système Android et les permissions accordées à l'application."
            ],
            bullets: [
                "Les applications classiques utilisent principalement des interfaces graphiques.",
                "Le terminal permet de travailler à l'aide d'instructions textuelles.",
                "Termux apporte un environnement de terminal sur Android.",
                "Il permet d'apprendre et de pratiquer de nombreuses compétences informatiques."
            ]
        },

        {
            heading: "2. Définition complète de Termux",
            paragraphs: [
                "Termux est une application Android qui fournit un environnement de terminal et un ensemble d'outils en espace utilisateur. Elle permet d'exécuter des programmes, d'utiliser un interpréteur de commandes et d'installer des logiciels compatibles avec son environnement.",
                "L'expression espace utilisateur est importante. Dans un système informatique, on distingue notamment les fonctions centrales du système, qui sont gérées par le noyau, et les programmes utilisés par les personnes et les applications. Termux fonctionne principalement dans cet espace utilisateur. Il n'a pas automatiquement les privilèges administrateur du téléphone.",
                "Lorsque tu ouvres Termux, tu accèdes à une interface textuelle. Tu peux y écrire des commandes, consulter des fichiers, installer des paquets et exécuter des programmes. Tu peux également créer tes propres scripts afin d'automatiser des tâches.",
                "Termux est particulièrement intéressant pour les personnes qui veulent apprendre Linux, Python, Bash, Git, le développement web, l'administration système ou certains principes de cybersécurité."
            ],
            code: {
                label: "Première démonstration",
                content: "echo \"Bienvenue dans Termux Academy School\"",
                explanation:
                    "Cette commande demande au terminal d'afficher le message entre guillemets. La commande echo sera étudiée plus en détail dans les prochaines leçons."
            }
        },

        {
            heading: "3. Comprendre la différence entre Android et Linux",
            paragraphs: [
                "Android est un système d'exploitation mobile. Il repose sur un noyau Linux, mais il possède sa propre architecture, ses propres composants et son propre système de gestion des applications.",
                "Linux désigne généralement le noyau utilisé par de nombreux systèmes d'exploitation. Dans le langage courant, on utilise aussi le mot Linux pour parler de distributions complètes telles que Debian, Ubuntu ou Fedora. Ces distributions réunissent un noyau, des bibliothèques, des outils et des applications.",
                "Termux fournit un environnement logiciel qui utilise de nombreux outils issus de l'écosystème Linux. Cela ne signifie pas que ton téléphone devient une installation Ubuntu ou Debian classique. Tu restes sur Android et tu travailles dans l'environnement autorisé à l'application.",
                "Cette distinction permet de comprendre pourquoi certaines commandes fonctionnent dans Termux alors que certaines opérations nécessitent des permissions particulières ou ne sont pas disponibles."
            ],
            bullets: [
                "Android est le système d'exploitation de ton téléphone.",
                "Le noyau Linux constitue une partie fondamentale de l'architecture Android.",
                "Une distribution Linux rassemble plusieurs composants logiciels autour d'un noyau.",
                "Termux fournit un environnement de terminal et des outils compatibles avec Android.",
                "Termux ne donne pas automatiquement les droits root."
            ]
        },

        {
            heading: "4. Qu'est-ce qu'un terminal ?",
            paragraphs: [
                "Un terminal est une interface qui permet à un utilisateur de communiquer avec un système informatique en saisissant du texte. Il reçoit les commandes, affiche les résultats et permet d'interagir avec les programmes.",
                "Imagine que tu souhaites connaître le contenu d'un dossier. Dans une application de gestion de fichiers, tu peux ouvrir ce dossier en touchant son icône. Dans un terminal, tu peux utiliser une commande adaptée pour afficher son contenu.",
                "Le terminal ne comprend pas automatiquement toutes les phrases du langage humain. Il faut lui transmettre des instructions reconnues par les programmes installés. C'est pour cette raison que l'apprentissage des commandes est important.",
                "Une fois la commande saisie, tu appuies généralement sur Entrée. Le programme correspondant exécute l'opération et le terminal affiche le résultat ou un message d'erreur."
            ],
            code: {
                label: "Exemple de communication",
                content: "echo Bonjour\npwd\nwhoami",
                explanation:
                    "La première commande affiche Bonjour. La deuxième indique le répertoire actuel. La troisième affiche le nom de l'utilisateur courant."
            }
        },

        {
            heading: "5. Comprendre ce qu'est une commande",
            paragraphs: [
                "Une commande est une instruction destinée à un programme ou à l'interpréteur de commandes. Elle sert à demander une opération précise. Par exemple, une commande peut afficher un texte, créer un dossier, rechercher un fichier ou lancer un programme.",
                "Une commande simple possède généralement un nom. Certaines commandes acceptent également des options et des arguments. Une option permet souvent de modifier le comportement de la commande. Un argument fournit une information supplémentaire, comme un nom de fichier ou un chemin.",
                "Prenons la commande echo Bonjour. Le mot echo désigne la commande et Bonjour représente le texte à afficher. Dans une autre commande, plusieurs éléments peuvent être nécessaires. Il faudra apprendre à les reconnaître progressivement.",
                "Il est important de ne pas considérer les commandes comme des mots magiques. Chacune possède une fonction précise. Plus tu comprendras leur rôle, plus tu seras capable de travailler de manière autonome."
            ],
            bullets: [
                "Nom : indique le programme ou l'action demandée.",
                "Option : modifie éventuellement le fonctionnement de la commande.",
                "Argument : précise une valeur ou une cible.",
                "Résultat : correspond à ce que le programme affiche ou réalise."
            ],
            code: {
                label: "Exemple simple",
                content: "echo \"Je découvre les commandes Linux\"",
                explanation:
                    "echo est la commande. Le texte placé entre guillemets est son argument."
            }
        },

        {
            heading: "6. Les principales possibilités de Termux",
            paragraphs: [
                "Termux peut être utilisé dans plusieurs domaines de l'informatique. Son intérêt ne se limite pas à apprendre quelques commandes. Il peut devenir un environnement de travail pour réaliser de petits projets et développer des compétences techniques.",
                "En programmation, tu peux installer un langage comme Python et écrire des programmes. Tu peux créer des scripts qui effectuent des calculs, manipulent des fichiers ou automatisent certaines opérations.",
                "En administration système, tu peux apprendre à te déplacer dans les dossiers, consulter les fichiers, gérer les permissions et installer des outils. Ces connaissances sont utiles pour comprendre le fonctionnement de nombreux systèmes informatiques.",
                "En développement web, tu peux apprendre les bases de HTML, CSS et JavaScript, utiliser certains outils de développement et travailler avec Git pour gérer tes projets.",
                "En cybersécurité, tu peux étudier des concepts comme les réseaux, les protocoles, les permissions et les outils d'analyse. Toute expérimentation doit être effectuée sur tes propres appareils ou dans un laboratoire autorisé."
            ],
            bullets: [
                "Programmation : Python, Bash et autres langages compatibles.",
                "Développement : scripts, pages web et petits projets.",
                "Linux : commandes, fichiers, dossiers et permissions.",
                "Réseaux : découverte de certains outils et protocoles.",
                "Automatisation : exécution de tâches répétitives.",
                "Cybersécurité : apprentissage et tests autorisés.",
                "Gestion de versions : utilisation de Git."
            ]
        },

        {
            heading: "7. Comprendre les paquets et les dépôts",
            paragraphs: [
                "Un paquet est un ensemble de fichiers qui permet d'installer un logiciel ou un outil dans un environnement informatique. Au lieu de devoir rechercher et installer manuellement chaque élément, tu peux utiliser un gestionnaire de paquets.",
                "Termux dispose d'un système de gestion de paquets. Il permet notamment de rechercher, installer et mettre à jour des outils compatibles avec l'environnement Termux.",
                "Un dépôt logiciel est un emplacement qui héberge des paquets disponibles au téléchargement. Le gestionnaire de paquets consulte les dépôts configurés pour récupérer les logiciels nécessaires.",
                "Tu rencontreras plus tard des commandes comme pkg install, pkg update et pkg upgrade. Pour le moment, retiens simplement qu'elles servent à gérer les logiciels et leurs mises à jour."
            ],
            code: {
                label: "Découvrir l'aide du gestionnaire",
                content: "pkg --help",
                explanation:
                    "Cette commande affiche les principales possibilités du gestionnaire de paquets pkg. Elle ne nécessite pas d'installer un nouveau logiciel."
            }
        },

        {
            heading: "8. Comprendre les fichiers et les répertoires",
            paragraphs: [
                "Un fichier est un élément qui contient des informations. Il peut s'agir d'un document texte, d'un programme, d'une image ou d'un fichier de configuration.",
                "Un répertoire, aussi appelé dossier, sert à organiser des fichiers et éventuellement d'autres répertoires. Cette organisation permet de retrouver plus facilement les éléments d'un projet.",
                "Dans Termux, tu travailleras régulièrement avec des chemins. Un chemin indique l'emplacement d'un fichier ou d'un dossier. Il peut être absolu, lorsqu'il part de la racine du système, ou relatif, lorsqu'il est exprimé par rapport au dossier actuel.",
                "La gestion des fichiers est une compétence fondamentale. Avant de développer des applications ou d'écrire des programmes complexes, tu dois apprendre à comprendre où se trouvent tes fichiers et comment les organiser."
            ],
            code: {
                label: "Afficher ton emplacement actuel",
                content: "pwd",
                explanation:
                    "La commande pwd affiche le chemin du répertoire dans lequel tu travailles actuellement."
            }
        },

        {
            heading: "9. Faut-il être administrateur ou avoir accès root ?",
            paragraphs: [
                "Le terme root désigne le compte disposant des privilèges les plus élevés dans un environnement Linux traditionnel. Un utilisateur root peut effectuer des opérations qui sont interdites à un utilisateur ordinaire.",
                "Sur Android, les applications sont isolées et disposent de permissions limitées. Termux fonctionne normalement sans accès root. Cela suffit pour apprendre de nombreuses commandes, programmer en Python, organiser des fichiers et utiliser plusieurs outils.",
                "Certaines opérations avancées nécessitent des permissions particulières ou un appareil configuré spécialement. Il ne faut pas chercher à obtenir les droits root sans comprendre les conséquences. Une mauvaise manipulation peut compromettre la sécurité ou le fonctionnement du téléphone.",
                "Pour suivre cette formation de débutant, tu n'as pas besoin de root. Nous utiliserons les fonctionnalités accessibles dans une installation normale de Termux."
            ]
        },

        {
            heading: "10. Les limites de Termux sur Android",
            paragraphs: [
                "Même si Termux est puissant, il ne remplace pas complètement un ordinateur. Android impose des restrictions sur l'accès aux ressources, aux périphériques et à certaines fonctions système.",
                "Certains logiciels conçus pour les ordinateurs de bureau ne fonctionnent pas directement dans Termux. D'autres nécessitent des adaptations ou des dépendances particulières.",
                "Les performances dépendent également du téléphone. La mémoire disponible, l'espace de stockage, le processeur et la version d'Android peuvent influencer les possibilités de travail.",
                "Il faut donc apprendre à choisir des outils compatibles avec son environnement et à vérifier les besoins d'un projet avant de commencer son installation."
            ],
            bullets: [
                "Tous les logiciels Linux ne sont pas compatibles avec Android.",
                "Certaines fonctions nécessitent des permissions non disponibles par défaut.",
                "Les ressources matérielles du téléphone sont limitées.",
                "La connexion Internet peut être nécessaire pour télécharger des paquets.",
                "Certains projets complexes sont plus adaptés à un ordinateur ou à un serveur."
            ]
        },

        {
            heading: "11. Sécurité et bonnes pratiques",
            paragraphs: [
                "Un terminal donne accès à des fonctions puissantes. Une commande mal comprise peut supprimer des fichiers, modifier une configuration ou interrompre une opération. Il faut donc prendre l'habitude de comprendre ce que l'on exécute.",
                "Télécharge Termux depuis une source officielle ou reconnue. Évite les applications modifiées provenant de sites inconnus. Ne communique jamais tes mots de passe ou tes clés privées à un programme dont tu ne connais pas l'origine.",
                "Avant d'exécuter une commande trouvée sur Internet, lis-la et cherche à comprendre son objectif. Méfie-toi particulièrement des commandes qui téléchargent puis exécutent immédiatement un script distant sans vérification.",
                "En cybersécurité, la règle fondamentale est l'autorisation. Tu peux apprendre sur ton propre matériel, sur des machines de laboratoire ou sur des plateformes conçues pour l'entraînement. Tu ne dois pas tester un système tiers sans permission."
            ],
            bullets: [
                "Privilégier les sources officielles.",
                "Lire les commandes avant de les exécuter.",
                "Faire des sauvegardes des fichiers importants.",
                "Ne jamais partager ses identifiants secrets.",
                "Ne pas installer des scripts inconnus sans vérification.",
                "Respecter les lois et les autorisations en cybersécurité."
            ]
        },

        {
            heading: "12. Ce que tu dois retenir avant de continuer",
            paragraphs: [
                "Tu viens de découvrir les bases de l'environnement dans lequel tu vas apprendre. Tu sais maintenant que Termux est un environnement de terminal destiné à Android, qu'il permet d'utiliser de nombreux outils et qu'il peut servir à programmer et à apprendre Linux.",
                "Tu as également découvert les notions de commande, de fichier, de répertoire, de paquet et de dépôt. Ces notions reviendront régulièrement dans les prochaines leçons.",
                "Ne cherche pas à tout mémoriser immédiatement. L'objectif est de comprendre les principes, de pratiquer et de progresser étape par étape. La répétition des manipulations te permettra de devenir plus à l'aise avec le terminal."
            ]
        }
    ],

    practicalWork: {
        title: "Mission pratique : faire connaissance avec Termux",
        instructions: [
            "Ouvre Termux sur ton téléphone Android.",
            "Attends que l'invite de commande soit disponible.",
            "Saisis pwd puis appuie sur Entrée.",
            "Lis le chemin affiché à l'écran.",
            "Saisis ls puis appuie sur Entrée.",
            "Observe les fichiers et dossiers éventuellement affichés.",
            "Saisis whoami puis appuie sur Entrée.",
            "Saisis echo \"Je commence ma formation Termux Academy School\".",
            "Vérifie que le message s'affiche correctement.",
            "Saisis pkg --help pour découvrir l'aide du gestionnaire de paquets."
        ],
        expectedResult:
            "Tu dois réussir à afficher ton répertoire actuel, consulter le contenu du dossier, afficher le nom de ton utilisateur, afficher un message personnalisé et consulter l'aide de pkg. Si une commande renvoie une erreur, note le message pour l'analyser."
    },

    keyPoints: [
        "Termux est un environnement de terminal pour Android.",
        "Le terminal permet d'interagir avec le système grâce à des commandes.",
        "Android repose sur un noyau Linux, mais reste un système distinct des distributions Linux classiques.",
        "Une commande transmet une instruction à un programme.",
        "Les fichiers contiennent des informations et les répertoires organisent ces fichiers.",
        "Les paquets permettent d'installer des outils.",
        "Termux fonctionne sans accès root pour de nombreuses tâches.",
        "Les possibilités de Termux restent soumises aux limites d'Android.",
        "Il faut privilégier les sources fiables et comprendre les commandes.",
        "Les tests de cybersécurité doivent être autorisés."
    ],

    evaluation: [
        {
            question: "Quelle est la meilleure définition de Termux ?",
            options: [
                "Un environnement de terminal et d'outils Linux pour Android",
                "Un système de messagerie",
                "Un système d'exploitation qui remplace automatiquement Android",
                "Un logiciel de montage vidéo"
            ],
            answer: 0,
            explanation:
                "Termux fournit un environnement de terminal et des outils compatibles avec Android. Il ne remplace pas le système d'exploitation du téléphone."
        },
        {
            question: "Quel est le rôle principal d'un terminal ?",
            options: [
                "Afficher uniquement des images",
                "Permettre de saisir et d'exécuter des commandes",
                "Remplacer l'écran du téléphone",
                "Augmenter automatiquement la mémoire"
            ],
            answer: 1,
            explanation:
                "Le terminal permet de communiquer avec le système en transmettant des instructions textuelles."
        },
        {
            question: "Que signifie généralement le terme root ?",
            options: [
                "Un dossier contenant des images",
                "Un compte disposant de privilèges élevés",
                "Un langage de programmation",
                "Un gestionnaire de photos"
            ],
            answer: 1,
            explanation:
                "Root désigne le compte disposant de privilèges administrateur très élevés dans un environnement Linux."
        },
        {
            question: "À quoi sert un gestionnaire de paquets ?",
            options: [
                "À installer et gérer des logiciels",
                "À augmenter la taille de l'écran",
                "À remplacer Android",
                "À envoyer des SMS"
            ],
            answer: 0,
            explanation:
                "Le gestionnaire de paquets facilite l'installation, la mise à jour et la gestion des logiciels."
        },
        {
            question: "Pourquoi faut-il comprendre une commande avant de l'exécuter ?",
            options: [
                "Parce que toutes les commandes sont dangereuses",
                "Parce qu'une commande peut modifier ou supprimer des données",
                "Parce que le terminal ne fonctionne jamais",
                "Parce que les commandes ne donnent aucun résultat"
            ],
            answer: 1,
            explanation:
                "Certaines commandes peuvent modifier le système ou supprimer des fichiers. Il faut comprendre leur effet avant de les utiliser."
        },
        {
            question: "Quelle commande affiche le répertoire actuel ?",
            options: [
                "echo",
                "pwd",
                "whoami",
                "clear"
            ],
            answer: 1,
            explanation:
                "pwd affiche le chemin du répertoire courant."
        },
        {
            question: "Termux nécessite-t-il obligatoirement un accès root pour apprendre Python ?",
            options: [
                "Oui, dans tous les cas",
                "Non, une installation normale suffit généralement",
                "Oui, mais uniquement la nuit",
                "Aucune application Android ne peut utiliser Python"
            ],
            answer: 1,
            explanation:
                "Il est possible d'installer et d'utiliser Python dans Termux sans disposer des privilèges root."
        },
        {
            question: "Que faut-il faire avant de tester un outil de cybersécurité sur un système tiers ?",
            options: [
                "Obtenir une autorisation explicite",
                "Changer le nom du téléphone",
                "Désactiver toutes les protections",
                "Exécuter toutes les commandes trouvées en ligne"
            ],
            answer: 0,
            explanation:
                "Les tests de sécurité doivent être réalisés dans un cadre autorisé."
        }
    ]
},

/* ==================================================
   LEÇON 2
================================================== */

{
    id: "termux-001-l02",
    courseSlug: "maitriser-termux-debutant",
    title: "Découvrir le terminal et les commandes",
    duration: "2 heures",

    introduction:
        "Maintenant que tu sais ce qu'est Termux, nous allons apprendre à utiliser son interface principale : le terminal. Cette leçon est essentielle, car les commandes seront présentes dans presque toutes les activités de la formation. Tu vas apprendre à lire l'invite de commande, comprendre comment saisir une instruction, utiliser plusieurs commandes fondamentales et interpréter les résultats. Nous allons également étudier les erreurs les plus fréquentes et réaliser une mission pratique progressive.",

    objectives: [
        "Reconnaître l'invite de commande de Termux.",
        "Comprendre comment une commande est exécutée.",
        "Distinguer le nom d'une commande, ses options et ses arguments.",
        "Utiliser pwd, ls, whoami, echo et clear.",
        "Comprendre les messages de sortie et les messages d'erreur.",
        "Identifier les erreurs de saisie les plus fréquentes.",
        "Apprendre à consulter l'aide d'une commande.",
        "Réaliser une série de manipulations dans le terminal."
    ],

    sections: [

        {
            heading: "1. Découvrir l'interface du terminal",
            paragraphs: [
                "Lorsque tu ouvres Termux, tu arrives dans une interface principalement textuelle. Contrairement à une application dans laquelle tu navigues entre plusieurs boutons, le terminal attend que tu écrives des instructions.",
                "Tu peux voir du texte, un curseur et une zone dans laquelle saisir tes commandes. L'apparence exacte dépend de la configuration de ton installation. Ne t'inquiète pas si ton écran ne ressemble pas exactement à celui d'un autre utilisateur.",
                "Le terminal est un outil de travail. Il affiche les résultats des opérations, les informations demandées et parfois des messages d'erreur. Ces messages ne signifient pas toujours que l'application est cassée. Ils peuvent simplement indiquer que la commande a été mal écrite ou que le fichier demandé n'existe pas."
            ]
        },

        {
            heading: "2. Comprendre le déroulement d'une commande",
            paragraphs: [
                "Une commande commence généralement par un nom reconnu par le système. Lorsque tu appuies sur Entrée, l'interpréteur de commandes analyse ton instruction et tente de lancer le programme correspondant.",
                "Le programme réalise ensuite l'opération demandée. Il peut afficher un résultat, créer un fichier, modifier une information ou lancer une autre opération.",
                "Si la commande est incorrecte, si le programme n'existe pas ou si une permission manque, le terminal peut afficher un message d'erreur. Ce message constitue une information utile pour comprendre le problème.",
                "Une bonne habitude consiste à exécuter une commande à la fois lorsque tu apprends. Tu peux ainsi observer précisément ce qui se passe et identifier plus facilement une erreur."
            ],
            code: {
                label: "Ta première commande de cette leçon",
                content: "echo \"Je comprends le fonctionnement du terminal\"",
                explanation:
                    "Saisis cette ligne dans Termux, puis appuie sur Entrée. Le terminal doit afficher le texte entre guillemets."
            }
        },

        {
            heading: "3. Comprendre le nom, les options et les arguments",
            paragraphs: [
                "Une commande peut être très simple ou comporter plusieurs éléments. Le nom indique le programme à exécuter. Les options servent à modifier son fonctionnement. Les arguments indiquent souvent les fichiers, dossiers ou valeurs sur lesquels agir.",
                "Prenons un exemple avec la commande ls. Elle permet d'afficher le contenu d'un dossier. Selon les options utilisées, elle peut afficher des informations supplémentaires ou modifier la présentation du résultat.",
                "Les options sont souvent précédées d'un tiret. Leur signification dépend de la commande. Il ne faut donc pas supposer qu'une option possède le même effet dans tous les programmes.",
                "Au début, utilise les commandes simples et consulte leur documentation avant de tester des options inconnues."
            ],
            code: {
                label: "Exemple",
                content: "ls -a",
                explanation:
                    "La commande ls affiche le contenu du dossier. L'option -a demande également d'afficher les éléments cachés. Tu découvriras progressivement les autres options."
            }
        },

        {
            heading: "4. La commande pwd : connaître son emplacement",
            paragraphs: [
                "La commande pwd signifie print working directory. Elle permet d'afficher le chemin du répertoire de travail actuel.",
                "Pourquoi est-ce important ? Parce que le terminal travaille toujours dans un contexte de dossiers. Si tu souhaites créer un fichier ou rechercher un élément, tu dois savoir dans quel emplacement tu te trouves.",
                "Le résultat peut ressembler à un chemin commençant par /data/data/com.termux/files/home. Il s'agit d'un emplacement propre à l'environnement Termux. Le résultat exact peut varier selon l'installation.",
                "Prends l'habitude d'utiliser pwd lorsque tu ne sais plus dans quel dossier tu travailles."
            ],
            code: {
                label: "Commande à exécuter",
                content: "pwd",
                explanation:
                    "Le terminal affiche le chemin complet du répertoire de travail actuel."
            }
        },

        {
            heading: "5. La commande ls : consulter le contenu d'un dossier",
            paragraphs: [
                "La commande ls permet d'afficher le contenu d'un répertoire. Elle peut présenter les noms de fichiers et de dossiers disponibles dans l'emplacement actuel.",
                "Si le dossier est vide, la commande peut ne rien afficher. Ce comportement n'indique pas nécessairement une erreur.",
                "Tu peux également demander à ls d'afficher le contenu d'un autre dossier en indiquant son chemin comme argument. Pour le moment, concentre-toi sur le dossier actuel.",
                "Cette commande sera très utile lorsque tu commenceras à organiser tes projets et à rechercher des fichiers."
            ],
            code: {
                label: "Commandes à essayer",
                content: "ls\nls -a",
                explanation:
                    "La première commande affiche le contenu visible. La seconde affiche également les éléments cachés."
            }
        },

        {
            heading: "6. La commande whoami : identifier l'utilisateur",
            paragraphs: [
                "La commande whoami affiche le nom de l'utilisateur courant dans l'environnement. Elle permet de savoir sous quelle identité les commandes sont exécutées.",
                "Dans Termux, le résultat correspond généralement à l'utilisateur associé à l'environnement de l'application. Il ne faut pas confondre cet utilisateur avec un compte administrateur root.",
                "Cette commande est simple, mais elle permet de découvrir une notion importante : les systèmes informatiques utilisent des utilisateurs et des permissions pour contrôler l'accès aux ressources."
            ],
            code: {
                label: "Commande à exécuter",
                content: "whoami",
                explanation:
                    "Le terminal affiche le nom de l'utilisateur courant."
            }
        },

        {
            heading: "7. La commande echo : afficher un texte",
            paragraphs: [
                "La commande echo affiche le texte ou les valeurs qui lui sont transmis. Elle est souvent utilisée dans les scripts pour afficher des informations à l'écran.",
                "Elle est également utile pour effectuer des tests simples. Lorsque tu veux vérifier qu'une commande est bien exécutée, tu peux utiliser echo pour afficher un message.",
                "Les guillemets permettent notamment de regrouper plusieurs mots afin qu'ils soient traités comme un même argument. Dans les prochaines leçons, tu apprendras pourquoi les guillemets sont importants dans certaines situations."
            ],
            code: {
                label: "Exemples",
                content: "echo Bonjour\necho \"Bienvenue dans ma formation\"\necho \"Je progresse chaque jour\"",
                explanation:
                    "Chaque ligne affiche un message différent. Exécute les lignes séparément pour observer les résultats."
            }
        },

        {
            heading: "8. La commande clear : nettoyer l'affichage",
            paragraphs: [
                "Lorsque tu exécutes plusieurs commandes, l'écran peut rapidement devenir rempli de textes. La commande clear permet de nettoyer l'affichage actuel du terminal.",
                "Elle ne supprime pas tes fichiers et ne désinstalle aucun logiciel. Elle sert uniquement à rendre l'affichage plus lisible.",
                "Tu peux utiliser cette commande lorsque tu commences un nouvel exercice ou lorsque tu souhaites retrouver un écran plus propre."
            ],
            code: {
                label: "Commande à essayer",
                content: "clear",
                explanation:
                    "Le terminal efface le contenu visible de l'écran. Les fichiers et les programmes installés ne sont pas supprimés."
            }
        },

        {
            heading: "9. Comprendre les messages du terminal",
            paragraphs: [
                "Le terminal peut afficher plusieurs types de résultats. Une commande peut produire un texte normal, ne rien afficher, ou présenter un message indiquant qu'une opération n'a pas pu être effectuée.",
                "Un message d'erreur est une information qui permet de comprendre pourquoi le programme n'a pas pu réaliser l'action demandée. Il peut signaler une commande inconnue, un fichier introuvable, une permission insuffisante ou un argument incorrect.",
                "Lorsque tu rencontres une erreur, ne te précipite pas. Relis la commande, vérifie son orthographe et observe le message affiché. Il contient souvent une indication utile.",
                "Dans cette formation, nous allons apprendre à analyser les erreurs plutôt qu'à les considérer comme des échecs. Savoir résoudre un problème fait partie des compétences d'un informaticien."
            ],
            bullets: [
                "Command not found : le programme ou la commande n'est pas reconnu.",
                "No such file or directory : le chemin ou le fichier demandé est introuvable.",
                "Permission denied : l'opération n'est pas autorisée avec les permissions actuelles.",
                "Invalid option : une option n'est pas reconnue par la commande."
            ]
        },

        {
            heading: "10. Consulter l'aide d'une commande",
            paragraphs: [
                "Tu n'as pas besoin de mémoriser toutes les commandes. Les outils informatiques disposent souvent d'une documentation ou d'une aide intégrée.",
                "De nombreuses commandes acceptent l'option --help pour afficher un résumé de leur fonctionnement. Certaines disposent également de pages de manuel, accessibles lorsque la documentation correspondante est disponible.",
                "Consulter l'aide est une habitude professionnelle. Elle permet de comprendre les possibilités d'un outil, ses options et les arguments qu'il attend.",
                "Attention : toutes les commandes ne gèrent pas exactement les mêmes options d'aide. Si --help ne fonctionne pas, consulte la documentation propre à l'outil."
            ],
            code: {
                label: "Exemples",
                content: "pkg --help\nls --help",
                explanation:
                    "Ces commandes tentent d'afficher l'aide des outils concernés. Le résultat dépend de la version et de l'implémentation disponibles."
            }
        },

        {
            heading: "11. Les erreurs fréquentes chez les débutants",
            paragraphs: [
                "La première erreur fréquente est de saisir une commande avec une faute de frappe. Le terminal ne devine pas toujours ce que tu voulais écrire. Une lettre oubliée peut suffire à empêcher l'exécution.",
                "La deuxième erreur est de copier plusieurs commandes sans comprendre leur ordre. Certaines opérations dépendent du résultat des précédentes. Pour apprendre, exécute une instruction à la fois.",
                "Une autre erreur consiste à confondre le nom d'une commande et le texte qu'elle doit afficher. Par exemple, dans echo Bonjour, echo est la commande et Bonjour est le texte.",
                "Enfin, certains débutants exécutent des commandes trouvées sur Internet sans les comprendre. Cette habitude peut provoquer des pertes de données ou des problèmes de sécurité. Prends toujours le temps de vérifier une instruction."
            ],
            bullets: [
                "Vérifier l'orthographe de chaque commande.",
                "Respecter les espaces et les caractères spéciaux.",
                "Lire les messages d'erreur.",
                "Éviter de copier des commandes inconnues.",
                "Exécuter les exercices progressivement."
            ]
        },

        {
            heading: "12. Méthode pour apprendre efficacement le terminal",
            paragraphs: [
                "La maîtrise du terminal ne vient pas uniquement de la lecture. Elle demande de la pratique régulière. Après avoir étudié une commande, exécute-la dans Termux et observe son résultat.",
                "Essaie ensuite de modifier légèrement l'exemple. Si tu as appris echo Bonjour, essaie d'afficher ton propre message. Si tu as appris pwd, exécute-le après plusieurs manipulations pour vérifier ton emplacement.",
                "Note les commandes importantes dans un carnet ou un fichier de révision. Pour chacune, écris son rôle, un exemple et une explication du résultat.",
                "Lorsque tu rencontres une erreur, conserve le message et cherche à comprendre sa cause. Cette démarche développe ton autonomie et ta capacité à résoudre des problèmes."
            ]
        },

        {
            heading: "13. Préparation à la suite de la formation",
            paragraphs: [
                "Tu connais maintenant plusieurs commandes fondamentales. Dans les prochaines leçons, nous allons apprendre à naviguer entre les dossiers, créer des répertoires, manipuler des fichiers et organiser un espace de travail.",
                "Ces compétences constituent la base de nombreux projets. Elles seront utiles lorsque tu installeras Python, développeras un bot Telegram ou créeras des scripts d'automatisation.",
                "Ne cherche pas à aller trop vite. Il vaut mieux maîtriser quelques commandes essentielles que connaître beaucoup de noms sans comprendre leur fonctionnement."
            ]
        }
    ],

    practicalWork: {
        title: "Mission pratique : maîtriser tes premières commandes",
        instructions: [
            "Ouvre Termux.",
            "Saisis clear pour nettoyer l'écran.",
            "Saisis pwd et observe ton emplacement.",
            "Saisis ls pour consulter le contenu du dossier.",
            "Saisis ls -a pour afficher également les éléments cachés.",
            "Saisis whoami pour connaître ton utilisateur.",
            "Saisis echo \"Je suis en formation informatique\".",
            "Saisis pkg --help pour consulter l'aide du gestionnaire de paquets.",
            "Relis les résultats de toutes les commandes.",
            "Note dans un carnet le rôle de chaque commande."
        ],
        expectedResult:
            "Tu dois pouvoir expliquer avec tes propres mots le rôle de pwd, ls, whoami, echo et clear. Tu dois également savoir consulter l'aide de pkg et identifier les messages affichés par le terminal."
    },

    keyPoints: [
        "Le terminal permet d'exécuter des commandes.",
        "Une commande peut contenir un nom, des options et des arguments.",
        "pwd affiche le répertoire actuel.",
        "ls affiche le contenu d'un dossier.",
        "whoami affiche l'utilisateur courant.",
        "echo affiche un texte.",
        "clear nettoie l'affichage du terminal.",
        "Les messages d'erreur donnent des indications sur les problèmes rencontrés.",
        "L'aide intégrée permet de découvrir les possibilités d'un outil.",
        "La pratique régulière est indispensable pour progresser."
    ],

    evaluation: [
        {
            question: "Quelle commande affiche le chemin du répertoire actuel ?",
            options: [
                "echo",
                "pwd",
                "clear",
                "whoami"
            ],
            answer: 1,
            explanation:
                "pwd signifie print working directory et affiche le chemin du répertoire courant."
        },
        {
            question: "Quelle commande permet de consulter le contenu d'un dossier ?",
            options: [
                "ls",
                "whoami",
                "echo",
                "clear"
            ],
            answer: 0,
            explanation:
                "ls affiche les fichiers et les répertoires contenus dans l'emplacement demandé."
        },
        {
            question: "Dans la commande echo Bonjour, quel élément est le nom de la commande ?",
            options: [
                "Bonjour",
                "echo",
                "Les deux",
                "Aucun"
            ],
            answer: 1,
            explanation:
                "echo est la commande. Bonjour est l'argument qui contient le texte à afficher."
        },
        {
            question: "Quelle commande affiche le nom de l'utilisateur courant ?",
            options: [
                "pwd",
                "ls",
                "whoami",
                "clear"
            ],
            answer: 2,
            explanation:
                "whoami affiche l'identité de l'utilisateur courant."
        },
        {
            question: "Que fait la commande clear ?",
            options: [
                "Elle supprime tous les fichiers",
                "Elle désinstalle Termux",
                "Elle nettoie l'affichage du terminal",
                "Elle installe Python"
            ],
            answer: 2,
            explanation:
                "clear nettoie l'affichage visible. Elle ne supprime pas les fichiers."
        },
        {
            question: "Que signifie généralement Command not found ?",
            options: [
                "La commande n'est pas reconnue",
                "Le téléphone est éteint",
                "La batterie est vide",
                "Le réseau Wi-Fi est désactivé"
            ],
            answer: 0,
            explanation:
                "Ce message indique généralement que le programme demandé n'est pas disponible ou que son nom a été mal saisi."
        },
        {
            question: "Pourquoi consulter l'aide d'une commande ?",
            options: [
                "Pour comprendre ses options et son fonctionnement",
                "Pour supprimer automatiquement les erreurs",
                "Pour changer le système Android",
                "Pour augmenter la mémoire du téléphone"
            ],
            answer: 0,
            explanation:
                "La documentation permet de comprendre les possibilités et les paramètres d'un outil."
        },
        {
            question: "Quelle est la meilleure méthode pour apprendre les commandes ?",
            options: [
                "Copier tout ce que l'on trouve sur Internet",
                "Lire uniquement sans pratiquer",
                "Pratiquer, observer les résultats et comprendre les erreurs",
                "Exécuter plusieurs commandes inconnues simultanément"
            ],
            answer: 2,
            explanation:
                "La pratique progressive et l'analyse des résultats permettent de développer une véritable compréhension."
        }
    ]
}

];


/* ==================================================
   FONCTIONS DE GESTION DES LEÇONS
================================================== */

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


/* ==================================================
   EXPORT POUR LE NAVIGATEUR
================================================== */

if (typeof window !== "undefined") {
    window.lessons = lessons;
    window.getAllLessons = getAllLessons;
    window.getLessonById = getLessonById;
    window.getLessonsByCourse = getLessonsByCourse;
    window.getLessonsCount = getLessonsCount;
}


/* ==================================================
   EXPORT COMPATIBLE NODE.JS
================================================== */

if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        lessons,
        getAllLessons,
        getLessonById,
        getLessonsByCourse,
        getLessonsCount
    };
}
