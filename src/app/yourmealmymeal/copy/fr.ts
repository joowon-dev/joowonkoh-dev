import type { Copy } from "./types";

const fr: Copy = {
  appName: "Ton repas, mon repas",
  quote: ["« ", " »"],
  store: { download: "Télécharger" },

  landing: {
    meta: {
      title: "Ton repas, mon repas",
      description:
        "Remplis ton plateau case par case avec des photos du petit-déj, du déjeuner et du dîner, et prenez soin les uns des autres en famille ou entre amis. Page de présentation et d’assistance de « Ton repas, mon repas », l’appli iOS et Android.",
      ogTitle: "Ton repas, mon repas — au lieu de demander « T’as mangé ? »",
      ogDescription:
        "Remplis ton plateau case par case avec des photos du petit-déj, du déjeuner et du dîner, et prenez soin les uns des autres en famille ou entre amis.",
      ogAlt: "Image de présentation de « Ton repas, mon repas » : un plateau blanc sur fond jaune d’œuf, seule la case du déjeuner est remplie en rouge tomate",
    },
    trayTitle: "Plateau « Ton repas, mon repas »",
    greetings: [
      "T’as mangé quoi aujourd’hui ?",
      "Tu manges bien, au moins ?",
      "C’était bon, ce midi ?",
      "Ce soir, on dîne ensemble, en pensée",
    ],
    tagline: "Une photo de ton repas, et ton plateau du jour se partage avec ta famille et tes amis.",
    together: {
      title: "Une même tablée",
      lead: "Les plateaux de 2 à 12 personnes réunies par un code d’invitation sont posés sur une même table. Tu vois qui n’a pas encore mangé sans avoir à demander.",
    },
    featuresTitle: "Ce qu’on peut faire",
    features: [
      { title: "Une case à la fois", tail: "Photo ou album, hop, dans la case" },
      { title: "Tu cadres toi-même", tail: "Déplace et zoome pour ne rien couper" },
      { title: "Coucou aux cases vides", tail: "Pas encore mangé ? Un petit signe" },
      { title: "Un seul plateau", tail: "Publié une fois, visible dans tous tes groupes" },
      { title: "Réactions · commentaires", tail: "Un « Ça a l’air bon » suffit" },
      { title: "Ta journée en une image", tail: "Enregistre le plateau du jour dans tes photos" },
    ],
    statement: { before: "Au lieu de « T’as mangé ? », c’est la ", em: "case vide", after: " qui parle en premier." },
    story: [
      "Quand on vit seul, les repas sont la première chose qu’on bâcle. Le seul moyen de vérifier, c’est d’appeler pour demander, et la réponse est presque toujours « Oui, j’ai mangé ».",
      "Alors au lieu de demander, on a rendu ça visible. Ce n’est pas une appli qui automatise les reproches, c’est une appli qui t’épargne l’effort de prendre des nouvelles. C’est pour ça qu’elle ne gronde jamais une case vide. Il y a trois repas, et le goûter, c’est du bonus.",
    ],
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Qui peut voir mes photos ?",
        a: "Seulement les personnes qui sont dans le même groupe que toi. Cette restriction est appliquée dans la base de données elle-même, pas seulement dans l’appli : même avec une appli modifiée, impossible de récupérer les repas des autres. Le stockage des photos est privé et les liens ne restent valides que peu de temps.",
      },
      {
        q: "Je peux être à la fois dans un groupe famille et un groupe amis ?",
        a: "Oui. Chacun n’a qu’un seul plateau : si tu publies ton petit-déj une fois, il apparaît dans tous les groupes dont tu fais partie. Pas besoin de publier séparément pour chaque groupe.",
      },
      {
        q: "Combien de Coucou je peux envoyer ?",
        a: "Pour éviter une avalanche de notifications, le serveur compte combien tu en envoies par jour. Quand tu n’en as plus, tu peux regarder une courte pub pour en obtenir quelques-uns de plus, avec là aussi une limite quotidienne. La case goûter est un bonus, donc on ne peut pas y envoyer de Coucou.",
      },
      {
        q: "Est-ce qu’il y a des pubs ?",
        a: "Il y a une pub d’une ligne, dessinée pour aller avec l’appli, en haut des écrans Caméra, Groupes et Moi, des pubs plein écran qui s’affichent de temps en temps après avoir fermé une photo ou terminé une publication, et des pubs avec récompense que tu regardes seulement si tu veux plus de Coucou. On collecte aussi des statistiques d’utilisation pour améliorer l’appli. Tous les détails sont dans la politique de confidentialité.",
      },
      {
        q: "Que se passe-t-il si je supprime mon compte ?",
        a: "Tu peux le supprimer directement dans l’appli. Toutes tes photos et tous tes repas sont effacés, sans retour possible. Les groupes que tu as créés passent au membre restant le plus ancien, et s’il ne reste personne, le groupe est supprimé lui aussi.",
      },
    ],
    closing: {
      title: "Ce soir, on dîne ensemble, en pensée",
      body: "Une idée de fonctionnalité ou une question ? Écris-nous par e-mail quand tu veux.",
      privacy: "Politique de confidentialité",
      deleteAccount: "Supprimer son compte",
    },
  },

  join: {
    meta: {
      title: "T’as mangé ? · Ton repas, mon repas",
      description:
        "On t’invite à table. Note sur ton plateau ce que tu as mangé aujourd’hui. Copie le code d’invitation et saisis-le dans l’appli pour rejoindre le groupe.",
      ogTitle: "T’as mangé ?",
      ogDescription: "On t’invite à table · Note sur ton plateau ce que tu as mangé aujourd’hui",
      ogAlt: "Image d’invitation : un plateau blanc aux quatre cases vides au centre d’un fond jaune d’œuf clair, avec une cuillère rouge tomate et une fourchette vert menthe de chaque côté",
    },
    trayTitle: "Un plateau vide, encore rien dedans",
    title: "T’as mangé ?",
    sub: "Note ce que tu as mangé aujourd’hui !",
    pill: "On t’attend à table · À remplir ensemble",
    step1: "Copie le code d’invitation",
    copyAria: "Copier le code d’invitation {code}",
    noCodeAria: "Aucun code d’invitation",
    copied: "Copié !",
    missing: ["Le code d’invitation manque ou est coupé dans le lien.", "Redemande le code à la personne qui t’a invité."],
    step2: "Installe l’appli et saisis-le",
    hint: { before: "Dans l’appli, onglet ", tab: "Groupes", after: "", add: "Ajouter un groupe", join: "Rejoindre avec un code" },
    openInApp: "Déjà l’appli ? · Ouvrir dans l’appli",
    limit: "Jusqu’à 12 par groupe. Complet ? On ne peut plus entrer.",
    about: "À propos",
    privacy: "Confidentialité",
  },

  shell: {
    homeAria: "Accueil de Ton repas, mon repas",
    about: "À propos",
    privacy: "Confidentialité",
    terms: "Conditions d’utilisation",
    deleteAccount: "Supprimer le compte",
    language: "Langue",
  },

  legal: {
    badge: "Ton repas, mon repas · Legal",
    updated: "Dernière mise à jour",
    koreanPrevails: "Ceci est une traduction. En cas de divergence avec la version coréenne, la version coréenne prévaut.",
    koreanLink: "Voir la version coréenne",
  },

  privacy: {
    title: "Politique de confidentialité de Ton repas, mon repas",
    description:
      "Les informations traitées par « Ton repas, mon repas », l’appli iOS et Android, qui peut voir tes photos et tes repas, et comment supprimer ton compte.",
    updatedAt: "30 novembre 2026",
    sections: [
      {
        h: "1. Présentation",
        blocks: [
          {
            p: "« Ton repas, mon repas » (네밥내밥, ci-après « l’Application ») est une application iOS et Android qui permet d’enregistrer en photo les repas de la journée et de les partager avec les personnes du même groupe. La présente politique explique quelles informations l’Application traite, dans quel but, et quels choix vous avez.",
          },
          { p: "En résumé :" },
          {
            ul: [
              "Vos photos et vos repas ne sont visibles **que par les personnes du même groupe que vous**.",
              "L’Application affiche des **publicités natives, des publicités plein écran et des publicités avec récompense Google AdMob**. Les publicités natives apparaissent sur une seule ligne, dessinée pour s’accorder aux écrans de l’Application, en haut des écrans Caméra, Groupes et Moi ; les publicités plein écran s’affichent de temps en temps sur tout l’écran après la fermeture d’une photo ou la fin d’une publication ; les publicités avec récompense ne sont regardées que si vous le choisissez, une fois vos Coucou épuisés. Nous utilisons Google Analytics for Firebase pour les statistiques d’utilisation. Votre nom, votre e-mail, vos photos et vos repas ne sont pas transmis à ces services.",
              "Sur iOS, après la connexion, nous vous **demandons d’abord si vous autorisez le suivi publicitaire**, et vous pouvez utiliser toutes les fonctionnalités de l’Application même si vous refusez.",
              "Vous pouvez supprimer votre compte **directement dans l’Application**, et vos photos et vos repas sont supprimés avec lui.",
              "Dans la **Cantine partagée** (un espace en temps réel où l’on s’assoit pour manger ensemble, sans se parler), votre nom, votre personnage et vos mouvements sont visibles par les personnes de la même salle. Dans la cantine solo, ouverte à tous, vos photos ne sont visibles **que si vous activez « Montrer mon repas »**.",
            ],
          },
          { p: "Pour toute question, contactez-nous à [contact@joowonkoh.com](contact)." },
        ],
      },
      {
        h: "2. Informations collectées",
        blocks: [
          {
            ul: [
              "**Adresse e-mail** — Reçue via la connexion avec Apple ou Google. Elle sert uniquement à identifier la personne connectée.",
              "**Nom affiché** — Le nom visible par les membres de vos groupes. Vous le choisissez vous-même et pouvez le modifier à tout moment.",
              "**Photos de repas** — Les photos que vous prenez ou choisissez dans votre album. Elles sont la raison d’être de l’Application.",
              "**Date et moment du repas** — Nécessaires pour savoir de quel repas de quel jour il s’agit.",
              "**Jeton push de l’appareil** — Enregistré pour savoir où envoyer les notifications.",
              "**Commentaires** — Les messages laissés sur les repas des personnes du même groupe. Visibles uniquement par les membres de ce groupe.",
              "**Photo de profil** — Une photo que vous ajoutez vous-même. Visible uniquement par les personnes du même groupe que vous.",
              "**Signalements et blocages** — Qui a signalé quoi et pourquoi, et qui vous avez bloqué. Utilisés uniquement pour traiter les contenus inappropriés.",
              "**Identifiant de compte** — Une chaîne aléatoire créée automatiquement à l’inscription. Il sert uniquement à relier les photos et les repas à leur propriétaire et, contrairement au nom ou à l’e-mail, il n’apparaît jamais à l’écran.",
              "**Surnoms** — Les noms que vous donnez aux personnes de vos groupes. Vous seul pouvez les voir, et la personne surnommée n’en sait rien.",
              "**Clé du widget et jeton push du widget** — Enregistrés sur chaque appareil lorsque vous utilisez le widget de l’écran d’accueil, pour que le widget puisse récupérer les plateaux du jour des personnes choisies et se redessiner quand un nouveau repas est publié. Ils sont supprimés lorsque vous vous déconnectez ou supprimez votre compte.",
              "**Données d’utilisation de la Cantine partagée** — La cantine où vous êtes entré, la place où vous vous êtes assis, les endroits où vous avez marché, les salutations touchées (comme « Bon appétit ! »), ainsi que les repas du plateau que vous portez et les photos choisies. Elles servent uniquement à être montrées aux personnes de la même salle pendant que vous y êtes, et sont supprimées quand vous quittez la salle. Si vous entrez en tant qu’invité depuis un navigateur hors de l’Application, un identifiant d’invité aléatoire est enregistré sur cet appareil.",
            ],
          },
          { p: "Les informations suivantes sont traitées pour la publicité et les statistiques d’utilisation." },
          {
            ul: [
              "**Données d’utilisation de l’Application** — Écrans consultés et fonctionnalités utilisées, ID d’instance de l’application, type d’appareil et système d’exploitation, région approximative. Elles servent à savoir quelles fonctionnalités sont utilisées et à améliorer l’Application, et sont traitées par Google Analytics for Firebase.",
              "**Identifiant publicitaire et données publicitaires** — L’IDFA sur iOS ou l’identifiant publicitaire sur Android, ainsi que les données d’affichage et de clic des publicités. Ils servent à afficher des publicités et à mesurer leurs performances, et sont traités par Google AdMob. Sur iOS, si vous refusez « Autoriser les demandes de suivi des apps », l’IDFA n’est pas utilisé et des publicités non personnalisées sont affichées.",
            ],
          },
          { p: "L’Application n’accède pas à votre position précise, à vos contacts, à votre historique d’appels, à vos données de santé ni à vos informations de paiement." },
          { p: "Le paiement de l’abonnement « Supprimer les pubs » est traité par l’App Store d’Apple ou Google Play, et l’Application ne reçoit ni votre numéro de carte ni aucune autre information de moyen de paiement. Pour vérifier si vous êtes abonné et vous permettre de conserver l’abonnement sur plusieurs appareils, votre identifiant de compte et votre historique d’achat (produit d’abonnement, dates d’achat et d’expiration, identifiants de transaction de la boutique) sont transmis à RevenueCat, un service de gestion d’abonnements." },
        ],
      },
      {
        h: "3. Qui peut voir quoi",
        blocks: [
          {
            p: "Les photos et les repas ne sont visibles que par les personnes du même groupe. Cette restriction est **appliquée dans la base de données elle-même** (Row Level Security), et pas seulement dans l’interface de l’Application : même en modifiant l’Application ou en imitant ses requêtes réseau, il est impossible de récupérer les repas d’autrui.",
          },
          { p: "Le stockage des photos est privé, et les liens permettant de voir les photos ne sont valides que pour une courte durée." },
          {
            p: "Les jetons push sont conservés dans une table distincte que vous seul pouvez lire. Ils ne sont pas visibles, même par les personnes du même groupe, car connaître un jeton permettrait d’envoyer n’importe quelle notification à cet appareil.",
          },
          {
            p: "Les commentaires et les réactions ne sont visibles **qu’au sein du groupe où ils ont été laissés**. Même sur la même photo, les membres d’autres groupes ne les voient pas. Les contenus que vous signalez ou bloquez cessent de vous être visibles dès cet instant.",
          },
          {
            p: "Le widget de l’écran d’accueil suit les mêmes règles que les écrans de l’Application. Comme les widgets peuvent aussi s’afficher sur l’écran verrouillé, le filtre est resserré d’un cran pour que les photos des personnes qui vous ont bloqué n’y apparaissent pas non plus.",
          },
          {
            p: "Dans la **Cantine partagée**, les personnes de la même salle voient en temps réel votre nom affiché (« Invité » pour les visiteurs venus hors de l’Application), la couleur de votre personnage, votre place et vos mouvements, ainsi que vos salutations. Il n’y a pas de messagerie.",
          },
          {
            ul: [
              "Seuls les membres du groupe peuvent entrer à la **table de groupe**. Le serveur vérifie la connexion et l’appartenance au groupe. Les membres du groupe voient les photos des repas du jour choisies par chacun.",
              "La **cantine solo** est ouverte à tous : les photos y sont donc **masquées par défaut** et remplacées par des dessins de riz, de soupe et d’accompagnements. Ce n’est que si vous activez « Montrer mon repas aux gens de la cantine » que les photos choisies pour votre plateau sont transmises aux personnes de cette salle, via des adresses valides pendant une heure seulement. Vous pouvez le désactiver à tout moment.",
              "Vous pouvez « Masquer » d’autres personnes pour ne plus les voir.",
            ],
          },
        ],
      },
      {
        h: "4. Services tiers",
        blocks: [
          {
            p: "L’Application ne vend pas de données personnelles. Votre nom, votre e-mail, vos photos et vos repas ne sont pas fournis à des tiers à des fins publicitaires ou d’analyse. L’Application utilise les services suivants.",
          },
          {
            ul: [
              "**Supabase** — Connexion et stockage des données. Les serveurs sont situés en Corée du Sud (Séoul).",
              "**Cloudflare R2** — Stockage des photos de repas et des photos de profil. Elles sont conservées de façon privée dans la région Asie-Pacifique et ne sont servies, après vérification du droit d’accès, que via des adresses valides pendant une heure.",
              "**Expo** — Envoi des notifications, via Apple APNs sur iOS et Google FCM sur Android. Le texte de la notification et le jeton de l’appareil sont transmis.",
              "**Apple / Google** — Connexion. Nous recevons votre adresse e-mail.",
              "**Apple App Store / Google Play** — paiement et gestion de l’abonnement « Supprimer les pubs ». Les informations de paiement sont traitées par chaque boutique et ne sont pas transmises à l’Application.",
              "**RevenueCat** — vérification et gestion de l’état de l’abonnement « Supprimer les pubs ». Sont transmis votre identifiant de compte, l’historique d’achat (produit d’abonnement, dates d’achat et d’expiration, identifiants de transaction de la boutique), le type d’appareil et le système d’exploitation, la version de l’application et le pays. Ses serveurs se trouvent aux États-Unis.",
              "**Google AdMob** — Publicités natives, publicités plein écran et publicités avec récompense. L’identifiant publicitaire, les données d’affichage et de clic des publicités et les informations sur l’appareil sont transmis.",
              "**Google Analytics for Firebase** — Statistiques d’utilisation. Les données d’utilisation de l’Application, l’ID d’instance de l’application et les informations sur l’appareil sont transmis.",
              "**Cloudflare Workers et Durable Objects** — Écran de la Cantine partagée et connexion en temps réel. Ils traitent votre nom affiché, votre place, vos mouvements et vos salutations pendant que vous êtes dans une salle, ainsi que les adresses des photos que vous avez choisi de montrer, et les suppriment quand vous quittez la salle. Une partie des journaux de requêtes est conservée quelques jours pour corriger les erreurs.",
              "**Apple APNs (widget)** — Prévient le widget iOS via le jeton push du widget pour qu’il se redessine quand un nouveau repas est publié.",
            ],
          },
          { p: "Vous pouvez consulter la façon dont Google traite ces informations sur la page [Comment Google utilise les informations des sites ou applications qui utilisent ses services](google)." },
        ],
      },
      {
        h: "5. Durée de conservation",
        blocks: [
          {
            p: "Nous conservons vos informations tant que votre compte existe et les supprimons lorsque vous supprimez votre compte. Nous ne conservons aucune copie séparée. Les statistiques d’utilisation ne sont pas liées à votre compte et sont supprimées au bout de 2 mois, selon le paramètre par défaut de Google Analytics.",
          },
          {
            p: "Dans la Cantine partagée, la place, les mouvements, les salutations et les adresses des photos sont supprimés quand vous quittez la salle ; seul le nombre de personnes présentes dans chaque cantine est conservé.",
          },
        ],
      },
      {
        h: "6. Suppression du compte",
        blocks: [
          { p: "Vous pouvez supprimer votre compte directement dans l’Application : **Moi > Supprimer le compte**." },
          {
            p: "La suppression efface définitivement votre profil et votre nom affiché, votre photo de profil, les fichiers photo publiés, vos repas, commentaires, réactions, signalements et blocages, vos adhésions aux groupes, vos jetons push, les surnoms (ceux que vous avez donnés et ceux qu’on vous a donnés), ainsi que la clé du widget et le jeton push du widget. Elle est irréversible.",
          },
          {
            p: "Les groupes que vous avez créés passent au membre restant le plus ancien. S’il ne reste personne, le groupe est supprimé lui aussi. Le départ d’une personne ne fait jamais disparaître le groupe pour les autres.",
          },
        ],
      },
      {
        h: "7. Vos droits",
        blocks: [
          {
            ul: [
              "Vous pouvez modifier votre nom affiché à tout moment dans l’Application.",
              "Vous pouvez supprimer immédiatement votre compte et toutes vos données grâce à la méthode décrite au point 6 ci-dessus. Si vous avez déjà désinstallé l’Application, consultez la page [Suppression du compte](deleteAccount).",
              "Vous pouvez débloquer quelqu’un à tout moment dans Moi > Personnes bloquées.",
              "Vous pouvez désactiver les notifications à tout moment dans les réglages de votre appareil.",
              "Vous pouvez désactiver le suivi publicitaire ou supprimer votre identifiant publicitaire à tout moment : sur iOS dans Réglages > Confidentialité et sécurité > Suivi, et sur Android dans Paramètres > Google > Annonces.",
              "Pour toute autre demande d’accès, de rectification ou de suppression, contactez-nous à l’adresse e-mail indiquée ci-dessus.",
            ],
          },
        ],
      },
      {
        h: "8. Données des enfants",
        blocks: [
          {
            p: "L’Application ne s’adresse pas aux enfants de moins de 14 ans, et nous ne collectons pas sciemment d’informations auprès d’utilisateurs de cet âge.",
          },
        ],
      },
      {
        h: "9. Modifications de la politique",
        blocks: [
          {
            p: "La présente politique peut être modifiée pour tenir compte de l’évolution de la loi ou du service. Si les données traitées changent, nous mettrons à jour cette politique ainsi que sa date de « Dernière mise à jour » avant la publication de la version qui inclut la fonctionnalité concernée.",
          },
        ],
      },
    ],
  },

  terms: {
    title: "Conditions d’utilisation de Ton repas, mon repas",
    description:
      "Les conditions d’utilisation de Ton repas, mon repas, l’application pour partager des photos de repas avec les personnes de vos groupes, l’étendue des responsabilités et les informations sur l’exploitant.",
    updatedAt: "30 novembre 2026",
    sections: [
      {
        h: "Article 1 (Objet)",
        blocks: [
          {
            p: "Les présentes conditions ont pour objet de définir les conditions d’utilisation de l’application iOS et Android « Ton repas, mon repas » (le « Service »), fournie par 바리바리스튜디오 (Baribari Studio ; représentant : 고주원 (Joowon Koh) ; l’« Exploitant »), ainsi que les droits, obligations et responsabilités de l’Exploitant et des utilisateurs.",
          },
        ],
      },
      {
        h: "Article 2 (Contenu du Service)",
        blocks: [
          {
            ol: [
              "Le Service permet aux utilisateurs d’enregistrer des photos de leurs repas et de partager photos, réactions et commentaires avec les personnes d’un même groupe.",
              "Le Service comprend notamment la création de groupes et les invitations, les notifications et les Coucou, le calendrier des repas et les collages, les widgets de l’écran d’accueil, ainsi que la Cantine partagée (un espace en temps réel où l’on s’assoit pour manger ensemble).",
              "Le Service est gratuit, et des publicités s’affichent sur ses écrans.",
              "Vous pouvez choisir un abonnement payant qui supprime les publicités (« Supprimer les pubs »). Ses conditions figurent à l’article 11.",
            ],
          },
        ],
      },
      {
        h: "Article 3 (Entrée en vigueur et modification des conditions)",
        blocks: [
          {
            ol: [
              "Les présentes conditions prennent effet dès leur publication sur cette page, et l’utilisateur est réputé les avoir acceptées en se connectant au Service.",
              "L’Exploitant peut modifier les conditions dans le respect de la législation applicable. Il annonce alors sur cette page la date d’application et le motif au moins 7 jours avant cette date, et au moins 30 jours avant pour toute modification défavorable aux utilisateurs.",
              "L’utilisateur qui n’accepte pas les conditions modifiées peut cesser d’utiliser le Service en supprimant son compte.",
            ],
          },
        ],
      },
      {
        h: "Article 4 (Compte)",
        blocks: [
          {
            ol: [
              "L’utilisateur se connecte au Service avec un compte Apple ou Google.",
              "L’utilisateur peut supprimer son compte à tout moment dans l’Application. La suppression efface aussi les photos et les données publiées, et elle est irréversible. Les détails figurent sur la page [Suppression du compte](deleteAccount).",
              "Le traitement des données personnelles est régi par la [Politique de confidentialité](privacy).",
            ],
          },
        ],
      },
      {
        h: "Article 5 (Contenus des utilisateurs)",
        blocks: [
          {
            ol: [
              "Les droits sur les contenus publiés par l’utilisateur, tels que les photos, les commentaires et les noms, appartiennent à l’utilisateur.",
              "L’Exploitant n’utilise ces contenus que dans la mesure nécessaire à la fourniture du Service (stockage, affichage aux personnes du même groupe, création de versions réduites des photos, etc.).",
              "Les contenus ne sont visibles que par les personnes du même groupe. Dans la Cantine partagée, ils sont visibles par les personnes de la même salle, dans la limite de ce que l’utilisateur a choisi de montrer.",
            ],
          },
        ],
      },
      {
        h: "Article 6 (Obligations de l’utilisateur)",
        blocks: [
          { p: "L’utilisateur ne doit pas publier les contenus suivants ni se livrer aux actes suivants." },
          {
            ul: [
              "Contenus obscènes ou violents, ou incitant à la haine ou à la discrimination",
              "Contenus qui harcèlent ou diffament autrui, ou qui portent atteinte aux données personnelles ou au droit à l’image d’autrui",
              "Contenus qui portent atteinte aux droits d’auteur ou à d’autres droits de propriété intellectuelle d’autrui",
              "Actes qui perturbent le fonctionnement normal du Service, ou clics répétés sur des publicités par des moyens frauduleux",
            ],
          },
          {
            p: "L’utilisateur peut signaler ou bloquer des contenus ou des personnes inappropriés dans l’Application. L’Exploitant examine les contenus signalés et, en cas de violation du présent article, peut supprimer le contenu ou restreindre l’utilisation du Service par l’utilisateur concerné.",
          },
        ],
      },
      {
        h: "Article 7 (Publicité)",
        blocks: [
          {
            ol: [
              "Pour faire fonctionner le Service, l’Exploitant affiche des publicités natives, des publicités plein écran et des publicités avec récompense via Google AdMob.",
              "Les transactions portant sur les produits ou services présentés dans les publicités ont lieu entre l’utilisateur et l’annonceur, et l’Exploitant n’est pas responsable de leur contenu.",
              "Tant que vous utilisez l’abonnement payant de l’article 11, les publicités natives et interstitielles ne sont pas affichées, et les avantages normalement obtenus en regardant une publicité avec récompense sont fournis sans publicité.",
            ],
          },
        ],
      },
      {
        h: "Article 8 (Modification et interruption du Service)",
        blocks: [
          {
            ol: [
              "Le Service est fourni en l’état, et son contenu peut être modifié ou interrompu pour des raisons d’exploitation ou techniques.",
              "En cas de fermeture du Service, l’Exploitant l’annonce dans la mesure du possible 30 jours à l’avance sur cette page et dans l’Application.",
            ],
          },
        ],
      },
      {
        h: "Article 9 (Limitation de responsabilité)",
        blocks: [
          {
            ol: [
              "L’Exploitant n’est pas responsable du contenu publié par les utilisateurs ni des litiges entre utilisateurs, sauf en cas de faute intentionnelle ou de faute lourde de sa part.",
              "L’Exploitant n’est pas responsable des conséquences d’une notification non reçue en raison des réglages de l’appareil (notifications désactivées, mode silencieux, économiseur de batterie, etc.).",
              "L’Exploitant n’est pas responsable d’une interruption du Service causée par une catastrophe naturelle ou un cas de force majeure équivalent.",
            ],
          },
        ],
      },
      {
        h: "Article 10 (Règlement des litiges)",
        blocks: [
          {
            ol: [
              "En cas de litige lié à l’utilisation du Service, l’Exploitant et l’utilisateur s’efforcent de le régler de bonne foi par la discussion.",
              "À défaut d’accord, une action peut être portée devant le tribunal compétent selon le Code de procédure civile de la République de Corée. Les présentes conditions sont régies par le droit de la République de Corée.",
            ],
          },
        ],
      },
      {
        h: "Article 11 (Abonnement payant)",
        blocks: [
          {
            ol: [
              "« Supprimer les pubs » est un abonnement payant renouvelé automatiquement chaque mois. Tant que vous êtes abonné, aucune publicité n’est affichée sur les écrans du Service. Le prix est indiqué sur l’écran d’achat et peut varier selon le pays et la boutique.",
              "Le paiement s’effectue via l’App Store d’Apple ou Google Play. L’abonnement est lié à votre compte du Service : en vous connectant avec le même compte, vous en bénéficiez sans publicité sur n’importe quel appareil, iOS ou Android. Le changement de moyen de paiement, la résiliation et les remboursements se font dans la boutique par laquelle vous avez payé.",
              "Sauf résiliation au moins 24 heures avant la fin de la période en cours, l’abonnement est renouvelé automatiquement pour la même durée et le prix de l’abonnement alors en vigueur vous est facturé. Vous pouvez résilier à tout moment dans la gestion des abonnements de l’App Store ou de Google Play ; après résiliation, vous continuez d’en bénéficier jusqu’à la fin de la période déjà payée.",
              "Supprimer votre compte dans le Service ou désinstaller l’application ne résilie pas l’abonnement. Pour y mettre fin, vous devez le résilier vous-même dans la gestion des abonnements de la boutique.",
              "Les remboursements suivent la politique de remboursement de la boutique par laquelle vous avez payé et se demandent auprès de celle-ci. Lorsque la loi applicable vous accorde un droit de rétractation ou des droits similaires, le présent article ne les limite pas.",
              "En cas de modification du prix ou du contenu de l’abonnement, vous en êtes informé à l’avance selon la procédure prévue par la boutique.",
            ],
          },
        ],
      },
      {
        h: "Informations sur l’exploitant",
        blocks: [
          {
            ul: [
              "Nom commercial : 바리바리스튜디오 (Baribari Studio)",
              "Représentant : 고주원 (Joowon Koh)",
              "Numéro d’immatriculation de l’entreprise : 895-14-03120",
              "Numéro de déclaration de vente à distance : 2026-서울서초-3693",
              "Adresse : 서울특별시 서초구 바우뫼로 91, 2층 가2호 (91 Baumoe-ro, 2F Ga-2, Seocho-gu, Seoul, Republic of Korea)",
              "Contact : [contact@joowonkoh.com](contact)",
            ],
          },
        ],
      },
    ],
  },

  deleteAccount: {
    title: "Supprimer son compte « Ton repas, mon repas »",
    description:
      "Comment supprimer votre compte « Ton repas, mon repas » ainsi que les photos et les repas publiés. Vous pouvez le faire directement dans l’Application, ou en faire la demande par e-mail si vous ne l’avez plus.",
    updatedAt: "18 septembre 2026",
    mailSubject: "[네밥내밥] Demande de suppression de compte",
    sections: [
      {
        h: "Supprimer directement dans l’appli",
        blocks: [
          { p: "C’est la méthode la plus rapide. Pas de demande à attendre : la suppression est immédiate." },
          {
            ol: [
              "Ouvrez « Ton repas, mon repas » et touchez l’onglet **Moi** en bas de l’écran.",
              "Touchez **Supprimer le compte**.",
              "Saisissez **supprimer** pour confirmer : le bouton devient alors actif.",
            ],
          },
          {
            p: "L’onglet Moi est toujours visible, même si vous n’êtes dans aucun groupe. Vous pouvez supprimer votre compte même si vous venez d’ouvrir l’Application pour la première fois et que vous vous êtes seulement connecté.",
          },
        ],
      },
      {
        h: "Si vous n’avez plus l’appli",
        blocks: [
          {
            p: "Si vous avez changé d’appareil ou déjà désinstallé l’Application, faites votre demande par e-mail. Envoyez-la depuis l’adresse e-mail utilisée lors de l’inscription afin que nous puissions vérifier votre identité.",
          },
          { p: "Destinataire : [contact@joowonkoh.com](deleteMail)" },
          { p: "Nous traitons la demande sous 7 jours ouvrés et vous répondons avec le résultat." },
        ],
      },
      {
        h: "Ce qui est supprimé",
        blocks: [
          { p: "Les éléments suivants sont supprimés **immédiatement et de façon irréversible**." },
          {
            ul: [
              "Le compte et les informations de connexion (adresse e-mail, identifiant de compte)",
              "Le nom affiché",
              "Tous les fichiers photo de repas publiés",
              "Les repas enregistrés et leurs dates",
              "Les réactions laissées sur les repas des autres",
              "Les adhésions aux groupes",
              "Les jetons push de l’appareil enregistrés pour recevoir les notifications",
            ],
          },
          {
            p: "Les groupes que vous avez créés ne disparaissent pas. Ils passent au membre restant le plus ancien, et s’il ne reste personne, le groupe est supprimé lui aussi. Les données des autres ne sont jamais supprimées avec les vôtres.",
          },
        ],
      },
      {
        h: "Combien de temps restent les données",
        blocks: [
          {
            p: "Il n’y a pas de durée de conservation : les données sont supprimées au moment où vous touchez Supprimer. Les copies restant sur les supports de sauvegarde disparaissent elles aussi dans un délai maximal de 30 jours, selon le cycle de sauvegarde.",
          },
        ],
      },
      {
        h: "Voir aussi",
        blocks: [{ p: "Les informations que nous collectons et pourquoi sont décrites dans la [Politique de confidentialité](privacy)." }],
      },
    ],
  },
};

export default fr;
