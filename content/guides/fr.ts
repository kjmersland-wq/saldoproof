import type { LocaleGuides } from "./types";

export const fr: LocaleGuides = {
  ui: {
    hub: {
      slug: "guides",
      name: "Guides",
      title: "Guides : relevé bancaire vers Excel, CSV et comptabilité | SaldoProof",
      description:
        "Guides pour experts-comptables et équipes finance : convertir un relevé bancaire PDF en Excel ou CSV, l’importer en comptabilité et contrôler les soldes.",
      h1: "Guides : relevés bancaires, Excel et données vérifiées",
      lead: "Des guides pratiques pour les experts-comptables, les comptables et les équipes finance qui ont besoin des opérations d’un relevé bancaire dans un tableur ou un logiciel comptable, sans ressaisie et sans approximation.",
    },
    labels: {
      home: "SaldoProof",
      guides: "Guides",
      cta: "Convertir un relevé gratuitement",
      ctaSecondary: "Comment fonctionne la vérification",
      ctaNote: "Sans création de compte. Le PDF est traité en mémoire et n’est jamais conservé.",
      faqTitle: "Questions fréquentes",
      related: "Autres guides",
      checkLink: "Vérifier qu’un relevé tombe juste",
      accountantsLink: "Comment les experts-comptables utilisent SaldoProof",
      proofTitle: "Le contrôle SaldoProof",
      proofBody:
        "Chaque solde progressif doit découler de la ligne précédente, et le relevé entier doit s’équilibrer : solde d’ouverture + crédits − débits = solde de clôture, au centime près. Si un seul chiffre est mal lu, la ligne est signalée.",
      bottomTitle: "Essayez avec votre propre relevé",
      bottomBody:
        "Déposez un PDF et obtenez la preuve des soldes en quelques secondes. La vérification est gratuite et les 10 premières lignes s’exportent gratuitement en CSV ou Excel.",
    },
    homeFaq: {
      title: "Questions fréquentes",
      items: [
        {
          q: "Comment convertir un relevé bancaire PDF en Excel ?",
          a: "Téléchargez le relevé au format PDF depuis votre banque en ligne et déposez-le dans SaldoProof. Le moteur reconstitue les opérations ligne par ligne, prouve chaque solde et vous permet de télécharger un fichier XLSX avec de vrais nombres et de vraies dates, accompagné d’une feuille de vérification.",
          link: { to: "excel", label: "Voir ce que contient le fichier Excel" },
        },
        {
          q: "Puis-je vérifier plusieurs mois à la fois ?",
          a: "Oui. Sélectionnez ou déposez tous les PDF ensemble, jusqu’à 24. SaldoProof prouve chaque relevé séparément, puis la continuité entre eux : chaque solde final doit être égal au solde initial suivant au centime près, sans jour manquant et sur le même compte. Un relevé manquant ou modifié apparaît exactement là où la chaîne se rompt. La preuve de continuité est gratuite.",
        },
        {
          q: "SaldoProof est-il gratuit ?",
          a: "La vérification est gratuite et sans compte : vous obtenez la preuve complète des soldes sur toutes les lignes et pouvez exporter les 10 premières lignes en CSV ou XLSX. Pro (29 € par mois) débloque un nombre illimité de lignes et l’export complet ; Cabinet (99 € par mois) ajoute 5 postes pour les cabinets.",
        },
        {
          q: "Mes relevés sont-ils conservés ?",
          a: "Non. Les PDF sont traités en mémoire et supprimés dès l’envoi de la réponse. Rien n’est écrit sur disque, journalisé ou utilisé pour entraîner des modèles.",
          link: { to: "privacy", label: "Lire la politique de confidentialité" },
        },
        {
          q: "SaldoProof utilise-t-il l’IA ou l’OCR ?",
          a: "Non. L’extraction est déterministe : chaque montant est lu dans la couche texte du PDF d’après sa position exacte sur la page. Le même PDF donne toujours le même résultat, et la preuve des soldes indique s’il est juste.",
        },
        {
          q: "Quelles banques sont prises en charge ?",
          a: "SaldoProof lit les relevés numériques comportant des colonnes date, libellé et montant ou débit/crédit, comme ceux de BNP Paribas, du Crédit Agricole, de la Société Générale ou de LCL. Les formats 1 250,50 et JJ/MM/AAAA sont reconnus. Si nous ne trouvons pas les colonnes, nous le disons au lieu de deviner.",
          link: { to: "contact", label: "Demander si le format de votre banque est lu" },
        },
        {
          q: "Peut-il lire un relevé scanné ?",
          a: "Pas encore. SaldoProof lit les PDF téléchargés depuis la banque en ligne, qui possèdent une couche texte. Un scan ou une photo ne contient que des pixels, et nous préférons refuser le fichier plutôt que deviner.",
        },
      ],
    },
  },
  guides: [
    {
      key: "excel",
      slug: "releve-bancaire-pdf-excel",
      name: "Relevé bancaire PDF vers Excel",
      title: "Convertir un relevé bancaire PDF en Excel, vérifié | SaldoProof",
      description:
        "Convertissez un relevé bancaire PDF en Excel avec de vrais nombres et de vraies dates, et une preuve que chaque ligne est juste. Essai gratuit, rien n’est conservé.",
      eyebrow: "PDF vers Excel",
      h1: "Convertir un relevé bancaire PDF en Excel, avec la preuve que tout est juste",
      lead: "La plupart des convertisseurs PDF vers Excel recopient ce qu’ils voient et vous laissent chercher les erreurs. SaldoProof reconstitue les opérations de votre relevé et les prouve : chaque solde progressif est contrôlé par rapport à la ligne précédente, et le relevé entier doit s’équilibrer au centime près.",
      sections: [
        {
          h: "Pourquoi le copier-coller et les convertisseurs classiques échouent",
          p: [
            "Un relevé bancaire est conçu pour être imprimé, pas analysé. Les colonnes se décalent d’une page à l’autre, les libellés passent sur deux lignes, et les montants s’écrivent 1 250,50 ou -1 250,50. Les convertisseurs PDF classiques lisent la page dans l’ordre de lecture : un débit peut atterrir dans la colonne crédit, ou un libellé coupé devenir une opération à part.",
            "Le résultat ressemble à un tableau, mais personne ne peut dire s’il est complet. Pour un rapprochement bancaire, un audit ou un dossier de prêt, ce n’est pas suffisant.",
          ],
        },
        {
          h: "Ce que contient le fichier Excel",
          p: ["L’export XLSX est pensé pour le travail comptable, pas seulement pour la lecture :"],
          list: [
            "De vrais nombres et de vraies dates : SOMME, filtres et tableaux croisés dynamiques fonctionnent immédiatement",
            "Des colonnes séparées pour le débit, le crédit et le solde progressif",
            "Les libellés que la banque coupe sur plusieurs lignes sont correctement réunis",
            "Une feuille de vérification avec le solde d’ouverture, les totaux, le solde de clôture et le résultat du contrôle",
          ],
        },
        {
          h: "Comment fonctionne la preuve",
          p: [
            "SaldoProof lit chaque mot de la page avec ses coordonnées et ancre les colonnes sur la ligne d’en-tête : les montants par leur bord droit, le texte par son bord gauche. Il vérifie ensuite le calcul. Si le relevé imprime un solde par ligne, chaque ligne doit égaler le solde précédent plus ou moins son montant. Enfin, solde d’ouverture + crédits − débits doit égaler le solde de clôture.",
            "Si quelque chose ne colle pas, vous voyez exactement quelle ligne rompt la chaîne et pourquoi, par exemple un signe dans la mauvaise colonne ou deux chiffres inversés.",
          ],
        },
      ],
      steps: {
        h: "Du PDF à Excel en quatre étapes",
        items: [
          "Téléchargez le relevé au format PDF depuis votre banque en ligne (pas de scan ni de photo).",
          "Déposez le PDF dans SaldoProof sur la page d’accueil.",
          "Lisez le rapport de vérification : vert signifie que chaque solde est prouvé.",
          "Téléchargez le fichier Excel (XLSX) ou CSV.",
        ],
      },
      faq: [
        {
          q: "Puis-je convertir un relevé de plusieurs pages ?",
          a: "Oui. Les relevés jusqu’à 60 pages et 4,4 Mo sont pris en charge, et les reports de solde d’une page à l’autre sont reconnus. La preuve couvre toutes les lignes ; la version gratuite exporte les 10 premières, Pro les exporte toutes.",
        },
        {
          q: "Excel reconnaîtra-t-il les montants comme des nombres ?",
          a: "Oui. Le fichier XLSX enregistre les montants comme des nombres et les dates comme des dates, quels que soient les paramètres régionaux d’Excel.",
        },
        {
          q: "Et si la mise en page de ma banque n’est pas reconnue ?",
          a: "Vous verrez un message clair plutôt qu’un tableau à moitié juste. Indiquez-nous la banque via la page de contact et nous étudierons sa prise en charge.",
        },
      ],
    },
    {
      key: "csv",
      updated: "2026-12-22",
      slug: "releve-bancaire-pdf-csv",
      name: "Relevé bancaire PDF vers CSV",
      title: "Relevé bancaire PDF en CSV, prêt à importer | SaldoProof",
      description:
        "Transformez vos relevés bancaires PDF en CSV propre pour votre logiciel comptable ou votre tableur. Chaque solde vérifié au centime, rien n’est conservé.",
      eyebrow: "PDF vers CSV",
      h1: "Relevé bancaire PDF en CSV, prêt à importer",
      lead: "Le CSV est le format qu’attendent les logiciels comptables, les scripts et les outils de reporting. SaldoProof extrait les opérations de votre relevé dans un fichier CSV propre et cohérent, et prouve que les données correspondent aux soldes de la banque avant que vous n’importiez la moindre ligne.",
      sections: [
        {
          h: "Un CSV qu’il n’est pas nécessaire de nettoyer",
          p: [
            "Chaque ligne correspond à une opération : date d’opération, date de valeur si la banque l’indique, libellé, référence, débit, crédit et solde progressif. Les libellés coupés sont réunis, les en-têtes de page et les reports supprimés, et les montants sont normalisés à partir de formats comme 1 250,50 ou -1 250,50.",
          ],
          list: [
            "Point-virgule comme séparateur et virgule décimale, comme l’attend Excel en français",
            "Les mêmes colonnes quelle que soit la banque",
            "Encodage UTF-8, pour que les accents passent l’import sans dommage",
          ],
        },
        {
          h: "Pourquoi vérifier les données avant l’import",
          p: [
            "Une fois les opérations dans la comptabilité, une ligne manquante ou un signe inversé coûte cher à retrouver. SaldoProof ne valide pas un CSV qui ne concorde pas avec les soldes d’ouverture et de clôture, et désigne précisément la ligne qui rompt la chaîne.",
          ],
        },
        {
          h: "CSV ou Excel ?",
          p: [
            "Choisissez le CSV pour un import dans un logiciel comptable, une base de données ou un script. Choisissez le XLSX si quelqu’un doit travailler sur les chiffres ou si vous voulez joindre la feuille de vérification comme justificatif.",
          ],
        },
      ],
      steps: {
        h: "Du PDF au CSV",
        items: [
          "Téléchargez le relevé original au format PDF depuis votre banque en ligne.",
          "Déposez-le dans SaldoProof et attendez la preuve (en général quelques secondes).",
          "Vérifiez que le rapport indique Vérifié au centime près.",
          "Téléchargez le CSV et importez-le là où vous en avez besoin.",
        ],
      },
      faq: [
        {
          q: "Quel séparateur utilise le fichier CSV ?",
          a: "Le point-virgule avec la virgule décimale, comme l’attend Excel en français. Certains logiciels comptables exigent une autre présentation : vérifiez ce qu’accepte le vôtre avant l’import.",
        },
        {
          q: "Les comptes en devises sont-ils pris en charge ?",
          a: "Oui. EUR, CHF, GBP, USD, PLN, les couronnes scandinaves et d’autres devises sont reconnues ; la devise est lue sur le relevé ou déduite de l’IBAN.",
        },
        {
          q: "Existe-t-il une API ?",
          a: "Le moteur de vérification fonctionne derrière un simple point d’accès HTTP. Pour traiter de nombreux relevés automatiquement, contactez-nous via la page de contact.",
        },
      ],
    },
    {
      key: "accountants",
      slug: "expert-comptable",
      name: "Pour les experts-comptables",
      title: "Relevés bancaires PDF en Excel pour experts-comptables | SaldoProof",
      description:
        "Fini la ressaisie des relevés clients. SaldoProof convertit les PDF en Excel et CSV et prouve chaque solde, pour un rapprochement documenté.",
      eyebrow: "Pour les cabinets",
      h1: "Des relevés bancaires en Excel, conçus pour les experts-comptables",
      lead: "Les clients envoient des PDF. Votre logiciel a besoin d’opérations. SaldoProof comble l’écart avec une extraction auditable : chaque montant lu de façon déterministe, chaque solde prouvé, et une feuille de vérification à joindre au dossier de travail.",
      sections: [
        {
          h: "Situations courantes",
          list: [
            "Clôture annuelle quand le client n’a que des relevés PDF pour un compte non synchronisé",
            "Reprise d’une comptabilité en retard pour un nouveau client",
            "Comptes dans des banques étrangères que votre logiciel ne sait pas récupérer",
            "Audit et due diligence, lorsqu’il faut démontrer l’exhaustivité des données",
          ],
          p: [],
        },
        {
          h: "Documenté, pas seulement converti",
          p: [
            "Chaque export Excel comporte une feuille de vérification : solde d’ouverture, total des crédits, total des débits, solde de clôture calculé et imprimé, et l’écart (zéro lorsque tout est vérifié). Joignez-la au dossier : le rapprochement se documente tout seul.",
            "Si un relevé ne s’équilibre pas, SaldoProof le signale et indique la ligne. C’est souvent le premier indice d’une page manquante ou d’un PDF modifié.",
          ],
        },
        {
          h: "Une confidentialité acceptable pour vos clients",
          p: [
            "Les relevés sont traités en mémoire et supprimés immédiatement. Rien n’est conservé, journalisé ni utilisé pour entraîner des modèles, et aucun compte n’est nécessaire. C’est simple à expliquer au client comme dans votre registre des traitements RGPD.",
          ],
        },
      ],
      steps: {
        h: "Offres pour les cabinets",
        items: [
          "Gratuit : vérification complète de chaque relevé et export de 10 lignes, sans compte.",
          "Pro, 29 € par mois : lignes illimitées, export CSV et XLSX complet et rapport d’écart ligne par ligne.",
          "Cabinet, 99 € par mois : tout Pro avec 5 postes, prise en charge prioritaire des nouvelles mises en page bancaires et facture avec TVA intracommunautaire.",
        ],
      },
      faq: [
        {
          q: "Tout le cabinet peut-il utiliser un seul abonnement ?",
          a: "L’offre Cabinet comprend 5 postes. La clé de licence s’active dans chaque navigateur qui doit l’utiliser.",
        },
        {
          q: "Cela remplace-t-il la synchronisation bancaire ?",
          a: "Non. Utilisez la synchronisation bancaire quand elle existe. SaldoProof sert lorsque vous n’avez qu’un PDF, et pour prouver que le PDF et le tableau disent la même chose.",
        },
        {
          q: "Signez-vous un contrat de sous-traitance RGPD ?",
          a: "Comme aucune donnée de relevé n’est conservée, le traitement est minime. Contactez-nous si votre cabinet a besoin d’un contrat de sous-traitance.",
        },
      ],
    },
    {
      key: "check",
      slug: "verifier-releve-bancaire",
      name: "Vérifier un relevé bancaire",
      title: "Vérifier un relevé bancaire : erreur ou falsification ? | SaldoProof",
      description:
        "Vérifiez qu’un relevé bancaire PDF s’équilibre : SaldoProof prouve chaque solde progressif et signale la ligne où un montant a été mal lu ou modifié.",
      eyebrow: "Contrôle",
      h1: "Vérifier qu’un relevé bancaire s’équilibre",
      lead: "Un relevé bancaire est un système fermé : le solde d’ouverture plus toutes les opérations doit donner le solde de clôture. SaldoProof vérifie exactement cela, ligne par ligne, et vous montre où le relevé cesse de s’équilibrer.",
      sections: [
        {
          h: "Ce que le contrôle détecte",
          list: [
            "Un montant modifié sans mise à jour des soldes",
            "Des chiffres inversés, par exemple 1 520 au lieu de 1 250 (l’écart est divisible par 9)",
            "Un signe dans la mauvaise colonne : un débit présenté comme un crédit",
            "Des lignes manquantes ou une page manquante entre deux soldes",
            "Un IBAN dont la clé de contrôle est invalide",
          ],
          p: [],
        },
        {
          h: "Ce qu’il ne peut pas prouver",
          p: [
            "SaldoProof vérifie la cohérence arithmétique du relevé. Un faussaire qui recalcule parfaitement chaque solde peut produire un faux cohérent. Pour une décision qui dépend de l’authenticité, comme une location ou un prêt, demandez aussi le relevé directement à la banque.",
            "Utilisé ainsi, le contrôle est un premier filtre rapide : la plupart des PDF modifiés le sont à un seul endroit, et un seul endroit suffit à rompre la chaîne.",
          ],
        },
        {
          h: "Essayez avec un exemple falsifié",
          p: [
            "Sur la page d’accueil, vous pouvez charger un relevé fictif dont un chiffre a été modifié. SaldoProof signale exactement cette ligne, affiche le solde attendu et l’écart, et explique la cause probable.",
          ],
        },
      ],
      faq: [
        {
          q: "Qui l’utilise ?",
          a: "Experts-comptables et commissaires aux comptes, bailleurs et prêteurs qui reçoivent des relevés en PDF, et équipes finance qui contrôlent les relevés avant import.",
        },
        {
          q: "Le contrôle est-il gratuit ?",
          a: "Oui. La preuve complète des soldes est gratuite pour chaque relevé, sans compte.",
        },
        {
          q: "Le relevé est-il conservé après le contrôle ?",
          a: "Non. Il est traité en mémoire et supprimé dès l’envoi du résultat.",
        },
      ],
    },
    {
      key: "software",
      updated: "2026-12-22",
      slug: "importer-releve-bancaire-logiciel-comptable",
      name: "Import dans Pennylane, Sage ou EBP",
      title: "Importer un relevé bancaire PDF dans Pennylane | SaldoProof",
      description:
        "Vous n’avez que le relevé PDF ? Convertissez-le en CSV ou Excel vérifié, puis voyez ce qu’acceptent Pennylane, EBP et Sage pour l’import bancaire.",
      eyebrow: "Import comptable",
      h1: "Importer un relevé bancaire PDF dans votre logiciel comptable",
      lead: "Quand un compte n’est pas synchronisé, ou qu’il vous faut l’historique antérieur à la synchronisation, le relevé PDF est parfois tout ce dont vous disposez. SaldoProof le transforme en fichiers Excel et CSV vérifiés. Voici ce qu’acceptent les logiciels et ce qu’il faut adapter avant l’import.",
      sections: [
        {
          h: "À quoi ressemble le fichier SaldoProof",
          p: [
            "SaldoProof ne se connecte pas à votre logiciel comptable. Vous obtenez un fichier CSV ou Excel avec les colonnes Date, Value date, Description, Reference, Debit, Credit, Balance et Row verified. Le CSV utilise le point-virgule, la virgule décimale et des dates JJ.MM.AAAA.",
            "Si l’import demande un seul montant signé, ouvrez le fichier Excel, ajoutez une colonne avec la formule =F2-E2 et recopiez-la vers le bas. Les entrées deviennent positives et les sorties négatives.",
          ],
        },
        {
          h: "Ce qu’acceptent les logiciels",
          p: [
            "Vérifié en décembre 2026. Les formats évoluent : comparez avec l’aide de votre logiciel.",
          ],
          list: [
            "Pennylane : CSV, XLS ou OFX. Il faut une date, un libellé et soit des colonnes débit et crédit séparées, soit un montant signé. Vous associez les colonnes après l’envoi. Choisissez le type « Transactions bancaires ».",
            "EBP Comptabilité : OFX, QIF ou CFONB. L’aide d’EBP ne mentionne pas le CSV pour les relevés. Demandez donc l’un de ces formats à votre banque.",
            "Sage : les formats dépendent du produit et de la version. Consultez l’aide de votre version avant de convertir.",
          ],
        },
        {
          h: "Conseils pour un import propre",
          p: [],
          list: [
            "Supprimez les colonnes inutiles, par exemple Balance et Row verified : dans Pennylane, une colonne remplie mais non associée provoque une erreur",
            "Commencez par une courte période et vérifiez les dates et les montants",
            "Comparez le solde de clôture avec la feuille de vérification",
            "Conservez le fichier XLSX d’origine avec la feuille de vérification comme justificatif",
          ],
        },
      ],
      steps: {
        h: "Du PDF à la comptabilité",
        items: [
          "Convertissez le relevé dans SaldoProof et vérifiez qu’il est prouvé.",
          "Téléchargez le fichier et supprimez les colonnes inutiles.",
          "Ouvrez l’import de relevés bancaires de votre logiciel et choisissez le fichier.",
          "Associez les colonnes, puis contrôlez le solde de clôture après l’import.",
        ],
      },
      faq: [
        {
          q: "SaldoProof est-il connecté directement à Pennylane ?",
          a: "Non. Vous téléchargez un fichier CSV ou XLSX et utilisez l’import de votre logiciel. Vous n’ouvrez ainsi pas votre comptabilité à un tiers.",
        },
        {
          q: "SaldoProof produit-il des fichiers CFONB ou OFX ?",
          a: "Non, SaldoProof exporte en CSV et XLSX. Si votre logiciel n’accepte qu’un autre format, écrivez-nous pour nous dire lequel.",
        },
      ],
    },
    {
      key: "bank-bnp-paribas",
      slug: "releve-bnp-paribas-excel",
      name: "BNP Paribas : relevé en Excel",
      title: "Relevé BNP Paribas PDF en Excel et CSV, vérifié | SaldoProof",
      description:
        "Convertissez vos relevés de compte BNP Paribas (PDF) en Excel et CSV pour la comptabilité. Chaque solde vérifié au centime, rien n’est conservé.",
      eyebrow: "BNP Paribas",
      h1: "Relevé de compte BNP Paribas : du PDF à Excel",
      lead: "Vous avez besoin des opérations d’un relevé BNP Paribas dans Excel ou dans votre comptabilité, par exemple pour une clôture ou un compte non synchronisé ? SaldoProof lit le PDF téléchargé depuis la banque en ligne, reconstitue les opérations et prouve que les soldes concordent.",
      sections: [
        {
          h: "Obtenir le relevé au format PDF",
          p: [
            "Connectez-vous à votre espace BNP Paribas, particulier ou professionnel, choisissez le compte et ouvrez la rubrique des relevés et documents. Téléchargez le relevé de la période voulue en PDF. Utilisez le fichier d’origine : un relevé scanné ou photographié n’a pas de couche texte et ne peut pas être lu.",
          ],
        },
        {
          h: "Ce que SaldoProof fait du relevé",
          p: [
            "Le moteur repère les colonnes date, libellé, date de valeur, débit et crédit, où qu’elles se trouvent sur la page. Les montants au format français comme 12 450,00 et les dates comme 15/10/2026 sont correctement interprétés.",
            "Si le relevé imprime un solde par ligne, chaque ligne est prouvée. S’il ne comporte que l’ancien et le nouveau solde, c’est le total qui est prouvé : ancien solde + crédits − débits = nouveau solde.",
          ],
        },
        {
          h: "Usages",
          list: [
            "Clôture annuelle et rapprochement bancaire",
            "Saisie a posteriori d’une période",
            "Justificatifs pour la banque, le commissaire aux comptes ou l’administration fiscale",
            "Budget et analyse dans Excel",
          ],
          p: [],
        },
      ],
      faq: [
        {
          q: "SaldoProof est-il lié à BNP Paribas ?",
          a: "Non. SaldoProof est un outil indépendant qui lit le relevé que vous avez vous-même téléchargé. BNP Paribas est une marque de BNP Paribas SA.",
        },
        {
          q: "Et si mon relevé n’est pas lu ?",
          a: "Les banques modifient parfois leur mise en page. Si un message indique que les colonnes n’ont pas été trouvées, écrivez-nous via la page de contact et nous traiterons cette mise en page en priorité.",
        },
        {
          q: "Cela fonctionne-t-il pour les comptes professionnels ?",
          a: "Oui. Comptes particuliers et professionnels fonctionnent, tant que le PDF a été téléchargé depuis la banque en ligne.",
        },
      ],
    },
    {
      key: "bank-credit-agricole",
      slug: "releve-credit-agricole-excel",
      name: "Crédit Agricole : relevé en Excel",
      title: "Relevé Crédit Agricole PDF en Excel et CSV | SaldoProof",
      description:
        "Convertissez vos relevés Crédit Agricole en PDF en Excel et CSV avec preuve des soldes au centime. Pour cabinets, entreprises et particuliers.",
      eyebrow: "Crédit Agricole",
      h1: "Relevé de compte Crédit Agricole : du PDF à Excel",
      lead: "Les relevés du Crédit Agricole sont disponibles en PDF dans la banque en ligne. SaldoProof les convertit en Excel et CSV et contrôle que chaque opération et chaque solde concordent, pour utiliser les chiffres en toute confiance en comptabilité et en rapprochement.",
      sections: [
        {
          h: "Télécharger le PDF depuis la banque en ligne",
          p: [
            "Connectez-vous à l’espace en ligne de votre caisse régionale, ouvrez le compte et rendez-vous dans les relevés ou e-documents. Téléchargez la période voulue en PDF et utilisez le fichier tel quel. Un relevé scanné n’a pas de couche texte et ne peut pas être lu.",
          ],
        },
        {
          h: "Vérifié, pas seulement recopié",
          p: [
            "SaldoProof ancre les colonnes sur la ligne d’en-tête, si bien qu’un débit ne glisse jamais dans la colonne crédit. Si le relevé imprime un solde par ligne, chaque ligne est contrôlée par rapport à la précédente. Et l’ancien solde + crédits − débits doit donner le nouveau solde, au centime près.",
            "Si le contrôle trouve un écart, vous voyez la ligne concernée et la cause probable, par exemple deux chiffres inversés.",
          ],
        },
        {
          h: "Pour toutes les caisses régionales",
          p: [
            "Les caisses régionales du Crédit Agricole utilisent des relevés très proches, tout comme de nombreuses banques françaises. Si un message indique malgré tout que les colonnes n’ont pas été trouvées, écrivez-nous et nous examinerons la mise en page.",
          ],
        },
      ],
      faq: [
        {
          q: "SaldoProof est-il lié au Crédit Agricole ?",
          a: "Non. SaldoProof est un outil indépendant qui lit le relevé que vous avez vous-même téléchargé. Crédit Agricole est une marque de Crédit Agricole SA.",
        },
        {
          q: "Combien de mois puis-je convertir à la fois ?",
          a: "Un PDF jusqu’à 60 pages et 4,4 Mo à la fois. Les périodes plus longues peuvent être converties en plusieurs fichiers.",
        },
        {
          q: "Le relevé est-il conservé ?",
          a: "Non. Il est traité en mémoire et supprimé dès l’envoi du résultat.",
        },
      ],
    },
  ],
};
