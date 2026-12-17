export const portfolio = {
  fullName: "Haritiana Randriamampionona",
  displayName: "Haritiana",
  role: "Développeur full-stack senior",
  location: "Antananarivo, Madagascar",
  email: "dev.haritianakely@gmail.com",
  phones: [
    { display: "+261 32 69 206 94", href: "tel:+261326920694" },
    { display: "+261 38 59 327 02", href: "tel:+261385932702" },
  ],
  github: {
    label: "newhart",
    href: "https://github.com/newhart",
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/haritiana-randriamampionona-207790344/",
  },
  website: {
    label: "Portfolio",
    href: "https://haritiana-randria.vercel.app",
  },
  summary:
    "Développeur full-stack senior avec plus de cinq ans d’expérience dans la conception et le développement d’applications web et mobiles. Spécialisé en Laravel, Vue.js, React et Node.js, j’interviens de la conception des API à la mise en production et pilote plusieurs projets clients en parallèle.",
  skillGroups: [
    { title: "Langages", items: ["JavaScript", "PHP", "Python"] },
    { title: "Front-end", items: ["React.js", "Next.js", "Vue.js", "Nuxt.js", "Angular", "jQuery"] },
    { title: "Back-end", items: ["Laravel", "Symfony", "Adonis.js", "Django", "Node.js"] },
    { title: "Mobile & desktop", items: ["React Native", "Ionic", "Electron", "SQLite"] },
    { title: "CMS & e-commerce", items: ["Shopify", "Liquid", "PrestaShop", "WooCommerce", "WordPress"] },
    { title: "Données", items: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"] },
    { title: "DevOps & API", items: ["Linux", "Docker", "CI/CD", "REST", "GraphQL", "Microservices", "ElasticSearch"] },
    { title: "Outils & méthodes", items: ["PhpStorm", "Visual Studio", "Android Studio", "Git", "Notion", "ClickUp", "Agile Scrum", "MCD / UML"] },
  ],
  experience: [
    {
      role: "Développeur full-stack senior",
      company: "BIGDEV",
      period: "Octobre 2022 – aujourd’hui",
      details: [
        "Conception et développement de plus de huit applications web et mobiles pour différents clients.",
        "Développement d’applications multiplateformes avec React Native et de sites WordPress.",
        "Conception d’architectures évolutives et pilotage de plusieurs projets en parallèle.",
      ],
    },
    {
      role: "Développeur full-stack",
      company: "MKWEBLINKS",
      period: "Février 2021 – septembre 2022",
      details: [
        "Développement de fonctionnalités avec Laravel et Nuxt.js.",
        "Réalisation d’applications mobiles hybrides avec Ionic et Angular.",
        "Automatisation de la collecte de données avec Python.",
      ],
    },
    {
      role: "Développeur web",
      company: "RANDEV TEAM",
      period: "Novembre 2019 – mars 2020",
      details: [
        "Développement de sites sur mesure avec Laravel.",
        "Personnalisation de WordPress et PrestaShop pour des sites e-commerce.",
        "Développement front-end avec jQuery et React.js.",
      ],
    },
  ],
  education: [
    "Licence en informatique, CNTEMAD, Antananarivo (2020)",
    "Baccalauréat, Antananarivo (2016)",
  ],
  awards: [
    "1re place, Hackathon interuniversitaire de Techzara, Antananarivo (2019)",
    "Participation au DEVFEST Antananarivo, organisé par GDG Madagascar (2019)",
    "Participation au CREATHON sur l’accessibilité numérique, Antananarivo (2019)",
  ],
  projects: [
    {
      title: "Mintizy",
      description: {
        FR: "Solution de gestion de la maintenance qui réunit techniciens, responsables et clients afin de réduire les arrêts et d’automatiser les processus métier.",
        EN: "Maintenance management platform bringing technicians, managers, and customers together to reduce downtime and automate workflows.",
      },
      technologies: {
        FR: ["Plateforme web", "Maintenance", "Automatisation"],
        EN: ["Web platform", "Maintenance", "Automation"],
      },
      image: "/img/works/mintizy.png",
      href: "https://mintizy.com",
    },
    {
      title: "Oxentt Business",
      description: {
        FR: "Réseau social professionnel B2B pour échanger autour de sujets métier, d’intérêts professionnels et de passions.",
        EN: "B2B professional network for discussions around industries, business interests, and personal passions.",
      },
      technologies: {
        FR: ["Réseau social B2B", "Forum", "Messagerie"],
        EN: ["B2B social network", "Forum", "Messaging"],
      },
      image: "/img/works/oxentt.png",
      href: "https://oxentt-business.com",
    },
    {
      title: "Stay to Stay",
      description: {
        FR: "Plateforme de mise en relation pour l’échange de propriétés, le prêt réciproque et le prêt simple de logements.",
        EN: "Property matching platform for home exchanges, reciprocal stays, and direct property lending.",
      },
      technologies: {
        FR: ["Immobilier", "Échange de logements"],
        EN: ["Real estate", "Home exchange"],
      },
      image: "/img/works/stay-to-stay.png",
      href: "https://stay2stayjp.com",
    },
    {
      title: "Talenteum",
      description: {
        FR: "Plateforme de recrutement à distance qui met en relation les entreprises avec des talents prêts à travailler depuis l’Afrique.",
        EN: "Remote hiring platform connecting companies with Africa-based, remote-ready talent.",
      },
      technologies: {
        FR: ["Recrutement", "Travail à distance", "Afrique"],
        EN: ["Recruitment", "Remote work", "Africa"],
      },
      image: "/img/works/talenteuim.png",
      href: "https://talenteum.com",
    },
    {
      title: "Wipicut",
      description: {
        FR: "Application desktop d’analyse vidéo sportive, utilisable hors ligne, avec synchronisation SQLite et serveur Node.js local.",
        EN: "Offline-capable desktop sports video analysis app with SQLite synchronization and a local Node.js server.",
      },
      technologies: {
        FR: ["Electron", "Laravel", "Vue.js", "SQLite"],
        EN: ["Electron", "Laravel", "Vue.js", "SQLite"],
      },
      image: "/img/works/wipicut.png",
      href: "https://wipicut.com/en",
    },
    {
      title: "DIA Taxibrousse",
      description: {
        FR: "Plateforme de réservation qui relie voyageurs et coopératives de taxi-brousse à Madagascar : sièges en temps réel, paiement mobile et billet instantané.",
        EN: "Booking platform connecting travelers with bush-taxi cooperatives across Madagascar: real-time seat availability, mobile payment, and instant tickets.",
      },
      technologies: {
        FR: ["Réservation en ligne", "Paiement mobile", "Transport"],
        EN: ["Online booking", "Mobile payment", "Transport"],
      },
      image: "/img/works/dia.png",
      href: "https://cooperative.109.123.249.69.sslip.io",
    },
    {
      title: "Olona Talents",
      description: {
        FR: "Application mobile de mise en relation entre talents et recruteurs : profils de compétences, offres d’emploi urgentes, prestations et candidatures.",
        EN: "Mobile app connecting talent with recruiters: skill profiles, urgent job offers, services, and applications.",
      },
      technologies: {
        FR: ["Application mobile", "Android", "Recrutement"],
        EN: ["Mobile app", "Android", "Recruitment"],
      },
      image: "/img/works/olona.png",
      href: "https://play.google.com/store/apps/details?id=com.mobileOlona.MonApp",
    },
    {
      title: "Noah Voyages",
      description: {
        FR: "Plateforme touristique digitale proposant des circuits dans le monde entier, des départs garantis et des offres spéciales pour les voyageurs de France et d’ailleurs.",
        EN: "Digital travel platform offering tours worldwide, guaranteed departures, and special offers for travelers from France and beyond.",
      },
      technologies: {
        FR: ["Tourisme", "Réservation de circuits", "Plateforme web"],
        EN: ["Tourism", "Tour booking", "Web platform"],
      },
      image: "/img/works/noah-voyages.png",
      href: "https://noah-voyages.com",
    },
    {
      title: "Portfolio",
      description: {
        FR: "Portfolio personnel au style terminal : présentation, projets, parcours et CV téléchargeable, avec animations de saisie et sélecteur de langue.",
        EN: "Terminal-style personal portfolio: introduction, projects, experience, and a downloadable CV, with typing animations and a language switcher.",
      },
      technologies: {
        FR: ["Nuxt.js", "Vue.js", "TypeScript", "Vercel"],
        EN: ["Nuxt.js", "Vue.js", "TypeScript", "Vercel"],
      },
      image: "/img/works/image.png",
      href: "https://haritiana-randria.vercel.app",
    },
  ],
};