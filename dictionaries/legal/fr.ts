import type { LegalDictionary } from "@/lib/legal";

export const legalFr: LegalDictionary = {
  footer: {
    developedBy: "SaldoProof est développé et exploité par {name}, développeur logiciel indépendant basé en Pologne.",
    payments: "Les paiements, factures et la TVA sont gérés par Polar Software, Inc. en tant que revendeur officiel (merchant of record).",
    links: { imprint: "Mentions légales", privacy: "Politique de confidentialité", terms: "Conditions d’utilisation", cookies: "Cookies" },
  },
  updated: "Dernière mise à jour : {date}",
  addressLabel: "Adresse",
  docs: {
    imprint: {
      title: "Mentions légales",
      description: "Qui exploite SaldoProof et comment nous contacter.",
      sections: [
        {
          h: "Éditeur du service",
          p: [
            "SaldoProof (saldoproof.com) est développé et exploité par {name}, personne physique exerçant comme développeur logiciel indépendant en Pologne.",
            "E-mail : {email}",
          ],
        },
        {
          h: "Vente et facturation",
          p: [
            "Les formules payantes sont vendues par Polar Software, Inc. (3500 South DuPont Highway, Dover, DE 19901, États-Unis), qui agit en tant que revendeur officiel (merchant of record). Polar traite le paiement, émet les factures et gère la TVA. Les conditions d’achat de Polar s’appliquent à votre commande.",
          ],
        },
        {
          h: "Avertissement",
          p: [
            "SaldoProof vérifie la cohérence arithmétique des montants d’un relevé bancaire. Il ne s’agit ni d’un audit, ni d’une prestation comptable ou juridique, et le résultat ne remplace pas votre propre contrôle professionnel.",
          ],
        },
      ],
    },
    privacy: {
      title: "Politique de confidentialité",
      description: "Comment SaldoProof traite vos données — en bref : vos relevés ne sont jamais conservés.",
      sections: [
        { h: "Responsable du traitement", p: ["Le responsable du traitement au sens du RGPD est {name}, Pologne. Questions et demandes : {email}."] },
        {
          h: "Relevés bancaires importés",
          p: [
            "Les PDF importés sont traités uniquement dans la mémoire du serveur afin de produire le résultat de vérification, renvoyé directement à votre navigateur. Le fichier et les données extraites sont supprimés dès l’envoi de la réponse. Ils ne sont jamais écrits sur disque, ni stockés en base de données, ni journalisés, ni utilisés pour entraîner un modèle.",
            "Base légale : exécution du service que vous demandez (art. 6, par. 1, point b du RGPD).",
          ],
        },
        {
          h: "Clés de licence",
          p: [
            "Lorsque vous activez une licence, la clé est enregistrée dans le stockage local de votre navigateur afin que l’accès reste débloqué. Pour la vérifier, la clé est transmise au service de licences de Polar. Vous pouvez la retirer à tout moment depuis la fenêtre d’export.",
          ],
        },
        {
          h: "Paiements",
          p: [
            "Le paiement s’effectue sur les pages de Polar. Polar Software, Inc. traite vos données de paiement et de facturation en tant que responsable de traitement indépendant, selon sa propre politique de confidentialité. Nous ne recevons que les informations nécessaires à la gestion de votre abonnement.",
          ],
        },
        {
          h: "Formulaire de contact",
          p: [
            "Les messages envoyés via le formulaire de contact sont acheminés vers notre boîte e-mail par le service de formulaires Web3Forms (web3forms.com). Nous utilisons votre nom, votre adresse e-mail et votre message uniquement pour vous répondre, sur la base de notre intérêt légitime à traiter les demandes, et les supprimons une fois la demande close.",
          ],
        },
        {
          h: "Hébergement et journaux serveur",
          p: [
            "Le site est hébergé par Vercel Inc. Lors de votre visite, des données techniques telles que l’adresse IP, l’heure et l’URL demandée sont traitées brièvement pour afficher le site et le protéger contre les abus (intérêt légitime, art. 6, par. 1, point f du RGPD). Le contenu des requêtes — y compris les fichiers importés — n’est pas journalisé. Les transferts vers les États-Unis reposent sur les clauses contractuelles types de l’UE.",
            "Les polices sont servies depuis notre propre domaine. Nous n’utilisons aucun outil publicitaire.",
          ],
        },
        {
          h: "Statistiques (MMPboard)",
          p: [
            "Nous utilisons MMPboard (mmpboard.com) pour compter les pages vues, les clics sur les principaux boutons et quelques événements, comme une vérification terminée ou une licence activée. Ces événements ne contiennent jamais le contenu des relevés, de montants, de numéros de compte ni de clés de licence. Ces statistiques nous aident à améliorer le service (intérêt légitime, art. 6, par. 1, point f du RGPD).",
          ],
        },
        {
          h: "Vos droits",
          p: [
            "Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, de portabilité et d’opposition. Écrivez à {email}. Vous pouvez également introduire une réclamation auprès d’une autorité de contrôle — en Pologne, le président de l’Office de protection des données personnelles (UODO) ; en France, la CNIL.",
          ],
        },
      ],
    },
    terms: {
      title: "Conditions d’utilisation",
      description: "Les règles d’utilisation de SaldoProof.",
      sections: [
        {
          h: "Le service",
          p: [
            "SaldoProof convertit les relevés bancaires PDF numériques en CSV et XLSX et vérifie la cohérence arithmétique des soldes. La formule gratuite comprend la preuve complète des soldes et l’export des 10 premières lignes. Les formules payantes débloquent l’export complet.",
          ],
        },
        {
          h: "Votre responsabilité",
          p: [
            "N’importez que des relevés que vous êtes autorisé à traiter. Contrôlez toujours le résultat avant de l’utiliser en comptabilité. Le statut « vérifié » signifie que les montants extraits s’équilibrent ; il ne garantit pas que le relevé lui-même est authentique ou complet.",
          ],
        },
        {
          h: "Abonnements",
          p: [
            "Pro (29 € par mois) et Cabinet (99 € par mois), prix HT, sont vendus et facturés par Polar Software, Inc. en tant que revendeur officiel. Les abonnements se renouvellent chaque mois et peuvent être résiliés à tout moment, avec effet à la fin de la période en cours. Les droits légaux des consommateurs ne sont pas affectés.",
          ],
        },
        { h: "Clés de licence", p: ["Les clés de licence sont personnelles à l’acheteur, ou aux utilisateurs d’une formule Cabinet, et ne peuvent être ni partagées publiquement ni revendues."] },
        {
          h: "Disponibilité et responsabilité",
          p: [
            "Nous mettons tout en œuvre pour que SaldoProof soit exact et disponible, mais le service est fourni « en l’état ». Dans la mesure permise par la loi, la responsabilité est limitée à la faute intentionnelle et à la faute lourde. Les responsabilités impératives, notamment envers les consommateurs, demeurent.",
          ],
        },
        { h: "Droit applicable", p: ["Les présentes conditions sont régies par le droit polonais. Les règles impératives de protection des consommateurs de votre pays de résidence restent applicables."] },
      ],
    },
    cookies: {
      title: "Cookies",
      description: "SaldoProof n’utilise aucun cookie publicitaire.",
      sections: [
        {
          h: "Ce que nous utilisons",
          p: [
            "SaldoProof ne dépose aucun cookie publicitaire. Pour les statistiques de fréquentation, nous utilisons MMPboard, qui charge un petit script depuis mmpboard.com et enregistre les pages vues et les clics. Les détails figurent dans la politique de confidentialité.",
            "Si vous activez une licence, la clé est conservée dans le stockage local de votre navigateur. Elle est strictement nécessaire à la fonctionnalité demandée et ne quitte votre appareil que pour être vérifiée.",
          ],
        },
        { h: "Tiers", p: ["Lorsque vous passez au paiement, vous êtes redirigé vers Polar, qui peut déposer les cookies nécessaires à un paiement sécurisé, selon sa propre politique."] },
      ],
    },
  },
};
