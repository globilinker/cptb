export type Language = "fr" | "en" | "ru";

export interface DomainItem {
  title: string;
  description: string;
}

export interface ArticleItem {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
}

export interface EventItem {
  title: string;
  description: string;
  tag: string;
  category: "all" | "tech" | "entrepreneurship" | "art" | "sport";
}

export interface TranslationSchema {
  meta: {
    title: string;
    description: string;
  };
  navigation: {
    brand: string;
    brandDescriptor: string;
    home: string;
    about: string;
    domains: string;
    articles: string;
    events: string;
    dashboard: string;
    contact: string;
    join: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    badge: string;
    hubTitle: string;
    interactiveLabel: string;
    talentId: string;
    activeState: string;
    placementId: string;
    optimalState: string;
    philosophyTag: string;
    philosophyTitle: string;
    philosophyDesc: string;
  };
  mission: {
    title: string;
    content: string;
  };
  vision: {
    title: string;
    content: string;
  };
  about: {
    title: string;
    heading: string;
    intro: string;
    para1: string;
    para2: string;
    para3: string;
    ecosystemTitle: string;
    ecosystemSubtitle: string;
    pillarLabel: string;
    pillar1Title: string;
    pillar2Title: string;
    pillar3Title: string;
    heritageLabel: string;
    colorRed: string;
    colorWhite: string;
    colorGreen: string;
  };
  domains: {
    title: string;
    subtitle: string;
    artCulture: DomainItem;
    education: DomainItem;
    entrepreneurship: DomainItem;
    innovation: DomainItem;
    sport: DomainItem;
    development: DomainItem;
    badgeArt: string;
    badgeEducation: string;
    badgeEntrepreneurship: string;
    badgeInnovation: string;
    badgeSport: string;
    badgePersonal: string;
  };
  articles: {
    title: string;
    subtitle: string;
    readMore: string;
    modalDateLabel: string;
    modalAuthorLabel: string;
    closeBtn: string;
    editorialLabel: string;
    readTimeLabel: string;
  };
  events: {
    title: string;
    subtitle: string;
    galleryTeaser: string;
    galleryCta: string;
    seasonLabel: string;
    freeAccessLabel: string;
    filters: {
      all: string;
      tech: string;
      entrepreneurship: string;
      art: string;
      sport: string;
    };
  };
  dashboard: {
    title: string;
    subtitle: string;
    currentYouth: string;
    currentYouthDesc: string;
    targetInTenYears: string;
    targetInTenYearsDesc: string;
    successRate: string;
    successRateDesc: string;
    partnershipsActive: string;
    partnershipsActiveDesc: string;
    programsOffered: string;
    programsOfferedDesc: string;
    yearsExperience: string;
    yearsExperienceDesc: string;
    impactTitle: string;
    impactDescription: string;
    statsTab: string;
    chartTab: string;
    growthProjection: string;
    growthProjectionDesc: string;
    youthLabel: string;
    projections: {
      p2026: string;
      p2028: string;
      p2030: string;
      p2032: string;
      p2034: string;
    };
  };
  contact: {
    title: string;
    heading: string;
    description: string;
    form: {
      name: string;
      email: string;
      subject: string;
      message: string;
      messagePlaceholder: string;
      send: string;
      success: string;
      error: string;
    };
    subjects: {
      placeholder: string;
      general: string;
      artCulture: string;
      education: string;
      entrepreneurship: string;
      innovation: string;
      sport: string;
      joinUs: string;
      investInUs: string;
    };
    info: {
      phone: string;
      email: string;
    };
    banking: {
      title: string;
      subtitle: string;
      accountName: string;
      accountNumber: string;
      beneficiaryBank: string;
      swiftCode: string;
      address: string;
      copied: string;
    };
  };
  footer: {
    description: string;
    quickLinks: string;
    followUs: string;
    contactUs: string;
    copyright: string;
    legalNotices: string;
    privacyPolicy: string;
    address: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  fr: {
    meta: {
      title: "CPTB - Centre de Promotion des Talents du Burundi",
      description: "Identifier, former et accompagner les jeunes talents burundais de 6 à 30 ans dans l’art, l’éducation, la technologie et le sport."
    },
    navigation: {
      brand: "CPTB",
      brandDescriptor: "Talents Burundi",
      home: "Accueil",
      about: "À Propos",
      domains: "Domaines",
      articles: "Articles",
      events: "Événements",
      dashboard: "Statistiques",
      contact: "Contact",
      join: "Devenir partenaire"
    },
    hero: {
      title: "Du Potentiel à l'Impact",
      subtitle: "Nous identifions les jeunes talents burundais de 6 à 30 ans et les accompagnons vers l’épanouissement professionnel et personnel par des programmes structurés.",
      cta: "Rejoindre le Mouvement",
      badge: "Révéler • Former • Propulser",
      hubTitle: "APERÇU DE L'ACTIVITÉ",
      interactiveLabel: "Interactif",
      talentId: "Identification des talents",
      activeState: "Actif",
      placementId: "Insertion Professionnelle",
      optimalState: "Optimal",
      philosophyTag: "PHILOSOPHIE",
      philosophyTitle: "Là où le Talent Devient une Force",
      philosophyDesc: "Art et culture, éducation, innovation technologique et sport réunis pour construire des parcours durables."
    },
    mission: {
      title: "Notre Mission",
      content: "Identifier les jeunes talents âgés de 6 à 30 ans et les accompagner, à travers des programmes structurés en art, culture, éducation, innovation technologique et sport, vers l’épanouissement professionnel et personnel."
    },
    vision: {
      title: "Notre Vision",
      content: "Faire du CPTB un centre d’excellence et de référence régionale et internationale dans la promotion des talents, du leadership et de l’innovation, en formant une génération de jeunes compétents, visionnaires et engagés."
    },
    about: {
      title: "À Propos de Nous",
      heading: "Qui Sommes-Nous ?",
      intro: "Le Centre de Promotion des Talents du Burundi (CPTB) est une organisation locale dédiée à l’identification, la formation et l’accompagnement des jeunes talents burundais.",
      para1: "Nous intervenons à Bujumbura et dans les provinces du Burundi auprès des jeunes de 6 à 30 ans, en collaboration avec les communautés, les écoles, les familles et les associations locales.",
      para2: "Nos quatre domaines principaux sont l’art et la culture, l’éducation, l’innovation technologique et le sport.",
      para3: "Nos actions reposent sur l’excellence, l’inclusion, la transparence, la pérennité et la collaboration.",
      ecosystemTitle: "Points Forts de l'Écosystème CPTB",
      ecosystemSubtitle: "Nos piliers structurels en un coup d'œil",
      pillarLabel: "Pilier",
      pillar1Title: "Intégration Globale des Compétences",
      pillar2Title: "Accompagnement Individualisé au Leadership",
      pillar3Title: "Espace Sécurisé d'Incubation",
      heritageLabel: "Symbolique des Couleurs du Drapeau",
      colorRed: "Rouge Cramoisi (Lutte)",
      colorWhite: "Blanc (Paix)",
      colorGreen: "Vert (Espérance)"
    },
    domains: {
      title: "Nos Axes d’Excellence",
      subtitle: "Quatre domaines structurés pour identifier, former et accompagner les jeunes talents burundais.",
      artCulture: {
        title: "Art & Culture",
        description: "Promouvoir les arts visuels, la musique, la danse traditionnelle et moderne, le théâtre, la gymnastique et la comédie, tout en valorisant la culture burundaise."
      },
      education: {
        title: "Éducation",
        description: "Compléter la formation scolaire par l’éducation artistique et sportive ainsi que par des compétences pratiques et culturelles essentielles pour l’avenir."
      },
      entrepreneurship: {
        title: "Entrepreneuriat",
        description: "Mentorer les esprits audacieux dans la modélisation, le lancement et la viabilisation de startups éthiques ayant une utilité sociale forte au Burundi."
      },
      innovation: {
        title: "Innovation technologique",
        description: "Utiliser les nouvelles technologies pour promouvoir et numériser les œuvres artistiques et faciliter l’accès aux plateformes et outils modernes de création."
      },
      sport: {
        title: "Sport",
        description: "Développer le football et le basketball comme outils d’épanouissement, d’inclusion sociale, de discipline et de construction de projets de vie."
      },
      development: {
        title: "Développement Personnel",
        description: "Cultiver l'intelligence émotionnelle, le leadership éthique, la confiance en soi, et la responsabilité citoyenne pour former des adultes équilibrés."
      },
      badgeArt: "🎨 Art & Expression",
      badgeEducation: "📚 Compétences du XXIe Siècle",
      badgeEntrepreneurship: "💼 Espace Incubateur",
      badgeInnovation: "💡 Science Algorithmique",
      badgeSport: "⚽ Ligue Athlétique",
      badgePersonal: "🌟 Accompagnement Éthique"
    },
    articles: {
      title: "Articles Inspirants",
      subtitle: "Récits de réussite, analyses technologiques, et réflexions éducatives pour nourrir l'esprit.",
      readMore: "Lire la Suite",
      modalDateLabel: "Publié le",
      modalAuthorLabel: "Par",
      closeBtn: "Fermer",
      editorialLabel: "ÉDITORIAL CPTB",
      readTimeLabel: "★ 5 min de lecture"
    },
    events: {
      title: "Notre Agenda Vivant",
      subtitle: "Des moments authentiques, de partage et de saine émulation. Parce qu'apprendre, c'est aussi vibrer et célébrer ensemble l'effort collectif.",
      galleryTeaser: "Des clichés capturant la fougue, le travail d'équipe et la joie brute de nos jeunes pousses sur le terrain.",
      galleryCta: "Parcourir la Galerie Photo",
      seasonLabel: "Saison 2026",
      freeAccessLabel: "Accès Libre",
      filters: {
        all: "Tous",
        tech: "Technologie",
        entrepreneurship: "Entreprendre",
        art: "Art",
        sport: "Sport"
      }
    },
    dashboard: {
      title: "Tableau d'Impact",
      subtitle: "Les résultats documentés après une année d’activité sur le terrain.",
      currentYouth: "Jeunes accompagnés",
      currentYouthDesc: "36 en art et 178 dans les académies sportives",
      targetInTenYears: "Jeunes sur scène",
      targetInTenYearsDesc: "Lors de l’événement culturel du 15 août 2025",
      successRate: "Académies actives",
      successRateDesc: "4 de football et 1 de basketball",
      partnershipsActive: "Alliances Actives",
      partnershipsActiveDesc: "Entreprises, parrains et institutions partenaires",
      programsOffered: "Provinces couvertes",
      programsOfferedDesc: "Implantation documentée dans deux provinces",
      yearsExperience: "Années d'Expérience",
      yearsExperienceDesc: "Au service du potentiel de la jeunesse",
      impactTitle: "Notre Impact Social",
      impactDescription: "Le CPTB a accompagné 216 jeunes, impliqué 265 parents et organisé un événement réunissant 98 artistes devant plus de 1 000 spectateurs.",
      statsTab: "Indicateurs clés",
      chartTab: "Visualisation de croissance",
      growthProjection: "Portée documentée des activités",
      growthProjectionDesc: "Données tirées de la fiche officielle de présentation du CPTB.",
      youthLabel: "Jeunes",
      projections: {
        p2026: "Talents artistiques formés (36)",
        p2028: "Artistes sur scène (98)",
        p2030: "Jeunes en académies sportives (178)",
        p2032: "Total accompagné (216)",
        p2034: "Parents impliqués (265)"
      }
    },
    contact: {
      title: "Formulaire de Contact",
      heading: "Entrons en Relation !",
      description: "Pour inscrire un jeune talent, visiter nos cinq académies ou proposer un partenariat formel, contactez l’équipe du CPTB.",
      form: {
        name: "Nom complet",
        email: "Adresse e-mail",
        subject: "Sujet de votre message",
        message: "Votre message",
        messagePlaceholder: "Écrivez votre message...",
        send: "Envoyer le message",
        success: "Merci ! Votre message a été transmis avec succès. Notre équipe vous répondra très rapidement.",
        error: "Veuillez remplir correctement tous les champs requis du formulaire."
      },
      subjects: {
        placeholder: "-- Sélectionnez l'objet de votre démarche --",
        general: "Demande de renseignements généraux",
        artCulture: "Axe Art & Culture",
        education: "Axe Éducation Novatrice",
        entrepreneurship: "Axe Entrepreneuriat",
        innovation: "Axe Tech & Innovation",
        sport: "Axe Sport & Discipline",
        joinUs: "Rejoindre l'équipe / Devenir Bénévole",
        investInUs: "Devenir Donateur ou Partenaire Financier"
      },
      info: {
        phone: "Notre Ligne Directe",
        email: "Messagerie Générale"
      },
      banking: {
        title: "Détails de Soutien Bancaire",
        subtitle: "Aidez-nous à pérenniser nos actions gratuites en faveur de la jeunesse talentueuse burundaise par vos contributions volontaires.",
        accountName: "Nom du Compte bénéficiaire",
        accountNumber: "Numéro de Compte",
        beneficiaryBank: "Banque Réceptrice",
        swiftCode: "Code SWIFT International",
        address: "Adresse de l'Institution Financière",
        copied: "Copié !"
      }
    },
    footer: {
      description: "Développer la force créatrice de la jeunesse burundaise pour concevoir et mener l'avenir de notre continent.",
      quickLinks: "Accès Rapide",
      followUs: "Suivez notre actualité",
      contactUs: "Nous trouver",
      copyright: "© 2026 Centre de Promotion des Talents du Burundi. Tous droits réservés.",
      legalNotices: "Mentions Légales",
      privacyPolicy: "Politique de Confidentialité",
      address: "Excellence House, 3e étage, bureau 3.03, Bujumbura, Burundi"
    }
  },
  en: {
    meta: {
      title: "CPTB - Burundi Talent Promotion Center",
      description: "Identifying, training and supporting Burundian talent aged 6 to 30 through arts, education, technology and sport."
    },
    navigation: {
      brand: "CPTB",
      brandDescriptor: "Burundi Talents",
      home: "Home",
      about: "About Us",
      domains: "Domains",
      articles: "Articles",
      events: "Events",
      dashboard: "Impact & Stats",
      contact: "Contact",
      join: "Partner With Us"
    },
    hero: {
      title: "From Potential to Lasting Impact",
      subtitle: "We identify Burundian talent aged 6 to 30 and support each young person toward professional and personal fulfilment through structured programs.",
      cta: "Join the Movement",
      badge: "Discover • Develop • Elevate",
      hubTitle: "CPTB HUB INSIGHT",
      interactiveLabel: "Interactive",
      talentId: "Talent Detection",
      activeState: "Active",
      placementId: "Career Placement",
      optimalState: "Optimal",
      philosophyTag: "PHILOSOPHY",
      philosophyTitle: "Where Talent Becomes a Force",
      philosophyDesc: "Arts and culture, education, technology innovation and sport working together to build lasting pathways."
    },
    mission: {
      title: "Our Mission",
      content: "Identify young talent aged 6 to 30 and support them through structured programs in arts, culture, education, technology innovation and sport toward professional and personal fulfilment."
    },
    vision: {
      title: "Our Vision",
      content: "To make CPTB a regional and international center of excellence for talent promotion, leadership and innovation, developing skilled, visionary and committed young people."
    },
    about: {
      title: "About CPTB",
      heading: "Who Are We?",
      intro: "The Burundi Talent Promotion Center (CPTB) is a local organization dedicated to identifying, training and supporting young Burundian talent.",
      para1: "We work in Bujumbura and across Burundi with young people aged 6 to 30, alongside communities, schools, families and local associations.",
      para2: "Our four principal fields are arts and culture, education, technology innovation and sport.",
      para3: "Our work is guided by excellence, inclusion, transparency, sustainability and collaboration.",
      ecosystemTitle: "CPTB Ecosystem Highlights",
      ecosystemSubtitle: "Our structural pillars at a glance",
      pillarLabel: "Pillar",
      pillar1Title: "Holistic Skills Integration",
      pillar2Title: "1-on-1 Dedicated Leadership Coaching",
      pillar3Title: "Safe Local Tech Incubation Desk",
      heritageLabel: "Flag Heritage Code",
      colorRed: "Crimson Red (Struggle)",
      colorWhite: "White (Peace)",
      colorGreen: "Green (Hope/Progress)"
    },
    domains: {
      title: "Our Fields of Focus",
      subtitle: "Four structured fields for identifying, training and supporting young Burundian talent.",
      artCulture: {
        title: "Art & Culture",
        description: "Promote visual arts, music, traditional and modern dance, theatre, gymnastics and comedy while celebrating Burundian culture."
      },
      education: {
        title: "Education",
        description: "Complement formal schooling with artistic and sports education plus practical and cultural skills that matter for the future."
      },
      entrepreneurship: {
        title: "Entrepreneurship",
        description: "Coaching bold hearts to design, launch, and operate sustainable local businesses addressing crucial societal challenges."
      },
      innovation: {
        title: "Technology Innovation",
        description: "Use new technology to promote and digitize creative work, giving young talent access to digital platforms and modern creation tools."
      },
      sport: {
        title: "Sports",
        description: "Develop football and basketball as tools for fulfilment, social inclusion, discipline and the construction of positive life plans."
      },
      development: {
        title: "Personal Growth",
        description: "Foster modern emotional intelligence, ethical responsibility, public communication, and citizenship values."
      },
      badgeArt: "🎨 Art & Expression",
      badgeEducation: "📚 21st Century Skills",
      badgeEntrepreneurship: "💼 Incubator Space",
      badgeInnovation: "💡 Algorithmic Science",
      badgeSport: "⚽ Athletic League",
      badgePersonal: "🌟 Ethical Guidance"
    },
    articles: {
      title: "Thoughtful Insights",
      subtitle: "Inspiring essays, tech articles, and community stories to power your intellectual growth.",
      readMore: "Read Full Article",
      modalDateLabel: "Published on",
      modalAuthorLabel: "By",
      closeBtn: "Dismiss",
      editorialLabel: "CPTB EDITORIAL",
      readTimeLabel: "★ 5 min read"
    },
    events: {
      title: "Vibrant Community Agenda",
      subtitle: "Plain meetups, high spirits, and pure peer joy. Learning is meant to be an adventure of collective fun and excitement.",
      galleryTeaser: "Moments of intense focus, sweat, and absolute high-fives captured in Action across our Burundi fields.",
      galleryCta: "Open Action Gallery",
      seasonLabel: "2026 Season",
      freeAccessLabel: "Free Access",
      filters: {
        all: "All",
        tech: "Technology",
        entrepreneurship: "Entrepreneurship",
        art: "Art",
        sport: "Sport"
      }
    },
    dashboard: {
      title: "Our Impact Scorecard",
      subtitle: "Documented results after one year of activity in the field.",
      currentYouth: "Youth supported",
      currentYouthDesc: "36 in arts and 178 in sports academies",
      targetInTenYears: "Youth on stage",
      targetInTenYearsDesc: "At the major cultural event on 15 August 2025",
      successRate: "Active academies",
      successRateDesc: "4 football academies and 1 basketball academy",
      partnershipsActive: "Key Partnerships",
      partnershipsActiveDesc: "Corporate networks and supportive institutional boards",
      programsOffered: "Provinces covered",
      programsOfferedDesc: "Documented operations across two provinces",
      yearsExperience: "Years Active",
      yearsExperienceDesc: "Fostering excellence on the Burundian ground",
      impactTitle: "Sustained Social Change",
      impactDescription: "CPTB has supported 216 young people, involved 265 parents and organized a major event featuring 98 artists before more than 1,000 spectators.",
      statsTab: "Performance KPIs",
      chartTab: "Growth Projection",
      growthProjection: "Documented program reach",
      growthProjectionDesc: "Figures taken from CPTB’s official organizational presentation.",
      youthLabel: "Youth",
      projections: {
        p2026: "Arts participants trained (36)",
        p2028: "Artists on stage (98)",
        p2030: "Youth in sports academies (178)",
        p2032: "Total youth supported (216)",
        p2034: "Parents involved (265)"
      }
    },
    contact: {
      title: "Get in Touch",
      heading: "We'd Love to Connect !",
      description: "To register young talent, visit one of our five academies or propose a formal partnership, contact the CPTB team.",
      form: {
        name: "Full name",
        email: "E-mail address",
        subject: "Subject of inquiry",
        message: "Your message",
        messagePlaceholder: "Write your message here...",
        send: "Send message",
        success: "Success! Your message has been safely delivered. Our administrative desk will reach out shortly.",
        error: "Please complete all mandatory fields with valid content."
      },
      subjects: {
        placeholder: "-- Select subject category --",
        general: "General Corporate Inquiry",
        artCulture: "Art & Culture Academy",
        education: "Modernized Education Desk",
        entrepreneurship: "Start-up Incubator",
        innovation: "Tech Innovation Lab",
        sport: "Youth League & Sport Academy",
        joinUs: "Career & Voluntary Openings",
        investInUs: "Donation, Grant, or Strategic Funding"
      },
      info: {
        phone: "Direct Administrative Line",
        email: "Official CPTB Mailbox"
      },
      banking: {
        title: "Financial Support & Safe Transfer Info",
        subtitle: "Support our fully-funded scholarship slots for exceptional talents through institutional bank routing.",
        accountName: "Beneficiary Account",
        accountNumber: "Account Number",
        beneficiaryBank: "Receiving Bank Group",
        swiftCode: "International BIC Code",
        address: "Bank Headquarters Location",
        copied: "Copied!"
      }
    },
    footer: {
      description: "Empowering young Burundian talent to build the tomorrow of our country and inspire our continent.",
      quickLinks: "Quick Navigation",
      followUs: "Follow our social channels",
      contactUs: "Where to find us",
      copyright: "© 2026 Burundi Talent Promotion Center (CPTB). All rights reserved.",
      legalNotices: "Legal Notices",
      privacyPolicy: "Privacy Policy",
      address: "Excellence House, 3rd floor, office 3.03, Bujumbura, Burundi"
    }
  },
  ru: {
    meta: {
      title: "CPTB - Центр Развития Талантов в Бурунди",
      description: "Развитие молодых талантов Бурунди - Образование, Технологии, Предпринимательство, Искусство и Спорт"
    },
    navigation: {
      brand: "CPTB",
      brandDescriptor: "Таланты Бурунди",
      home: "Главная",
      about: "О Центре",
      domains: "Направления",
      articles: "Статьи",
      events: "События",
      dashboard: "Статистика",
      contact: "Контакты",
      join: "Стать партнёром"
    },
    hero: {
      title: "От Потенциала к Реальным Результатам",
      subtitle: "Мы раскрываем таланты молодёжи Бурунди и превращаем их в практические навыки, уверенность и устойчивые возможности.",
      cta: "Присоединиться к Движению",
      badge: "Раскрывать • Развивать • Продвигать",
      hubTitle: "ОБЗОР ХАБА CPTB",
      interactiveLabel: "Интерактивный",
      talentId: "Выявление талантов",
      activeState: "Активно",
      placementId: "Трудоустройство",
      optimalState: "Оптимально",
      philosophyTag: "ФИЛОСОФИЯ",
      philosophyTitle: "Талант, Который Становится Силой",
      philosophyDesc: "Образование, спорт, культура, технологии и предпринимательство создают новые пути для молодёжи."
    },
    mission: {
      title: "Наша Миссия",
      content: "Выявлять, бережно растить и продвигать выдающиеся способности бурундийской молодежи, создавая комплексную среду обучения, сочетающую передовое образование, инновации, стартап-культуру, искусство и спорт."
    },
    vision: {
      title: "Наше Видение",
      content: "Быть главным катализатором раскрытия человеческого капитала Нового Бурунди, воспитывая поколение лидеров, технологических первопроходцев и социальных реформаторов, известных во всем мире."
    },
    about: {
      title: "О Нашем Центре",
      heading: "Кто Мы Такие?",
      intro: "Центр развития талантов в Бурунди (CPTB) — это инновационная организация, объединяющая опытных наставников для содействия раскрытию талантов у детей и молодежи.",
      para1: "Мы твердо убеждены: внутри каждого ребенка кроется мощный созидательный импульс. Наш долг — создать безопасную, стимулирующую и дружную атмосферу, где этот талант может окрепнуть.",
      para2: "Через шесть ключевых векторов — Искусство и Культура, Современное школьное образование, Практическое предпринимательство, Научно-технические инновации, Спортивное мастерство и Личностный рост — мы прокладываем эффективные долгосрочные маршруты.",
      para3: "Истинное мастерство и великие успехи не приходят сами по себе. Они рождаются, когда страсть встречается с регулярным наставничеством, современным оборудованием и вдохновляющим здоровым окружением.",
      ecosystemTitle: "Главное об Экосистеме CPTB",
      ecosystemSubtitle: "Наши структурные столпы с первого взгляда",
      pillarLabel: "Столп",
      pillar1Title: "Комплексная Интеграция Навыков",
      pillar2Title: "Индивидуальный Менторинг Лидерства",
      pillar3Title: "Безопасное Пространство ИТ-Инкубации",
      heritageLabel: "Символика Цветов Флага",
      colorRed: "Багровый (Борьба)",
      colorWhite: "Белый (Мир)",
      colorGreen: "Зеленый (Надежда)"
    },
    domains: {
      title: "Направления Компетенций",
      subtitle: "Тщательно сбалансированная междисциплинарная программа для всестороннего развития способностей.",
      artCulture: {
        title: "Искусство и Культура",
        description: "Поддерживать творческое наследие Бурунди через живопись, национальную музыку, современный танец и литературные кружки."
      },
      education: {
        title: "Инновационная Школа",
        description: "Обучение жизненным навыкам XXI века: научно-критическое мышление, эффективное общение и кросс-проектные форматы."
      },
      entrepreneurship: {
        title: "Предпринимательство",
        description: "Обучение монетизации идей, запуску финансово устойчивых стартапов и социальному проектированию с пользой для Бурунди."
      },
      innovation: {
        title: "Технологии и ИТ",
        description: "Основы программирования, робототехники и искусственного интеллекта для сборки реальных систем, решающих локальные задачи."
      },
      sport: {
        title: "Спорт",
        description: "Развитие физической силы, командного инстинкта, настойчивости и преодоления трудностей в регулярных тренировках."
      },
      development: {
        title: "Личностный Рост",
        description: "Воспитание эмоционального интеллекта, лидерской этики, ораторского искусства и здоровой гражданской ответственности."
      },
      badgeArt: "🎨 Искусство и Самовыражение",
      badgeEducation: "📚 Навыки XXI Века",
      badgeEntrepreneurship: "💼 Инк-Хаб",
      badgeInnovation: "💡 Алгоритмика и Код",
      badgeSport: "⚽ Лига Атлетов",
      badgePersonal: "🌟 Духовный Наставник"
    },
    articles: {
      title: "Вдохновляющие Статьи",
      subtitle: "Интервью с успешными выпускниками, аналитика IT-сектора Африки и методики воспитания гениальности.",
      readMore: "Читать дальше",
      modalDateLabel: "Опубликовано",
      modalAuthorLabel: "Автор",
      closeBtn: "Закрыть",
      editorialLabel: "РЕДАКЦИЯ CPTB",
      readTimeLabel: "★ 5 мин чтения"
    },
    events: {
      title: "Афиша Активностей",
      subtitle: "Абсолютно живые встречи, улыбки и теплое общение. Учиться в удовольствие — наше золотое правило, сплачивающее коллектив.",
      galleryTeaser: "Реальные снимки с полей Бурунди: искра в глазах, командный дух и чистая радость новых побед.",
      galleryCta: "В Галерею Снимков",
      seasonLabel: "Сезон 2026",
      freeAccessLabel: "Свободный Вход",
      filters: {
        all: "Все",
        tech: "Технологии",
        entrepreneurship: "Бизнес",
        art: "Искусство",
        sport: "Спорт"
      }
    },
    dashboard: {
      title: "Показатели Развития",
      subtitle: "Объективные цифры нашей работы и наши стратегические цели на десятилетие.",
      currentYouth: "Активных ребят",
      currentYouthDesc: "Которых мы обучаем и ведем прямо сейчас",
      targetInTenYears: "Цель за 10 лет",
      targetInTenYearsDesc: "Достичь 25 000 сертифицированных выпускников к 2034 году",
      successRate: "Трудоустройство / ВУЗ",
      successRateDesc: "Выпускников, успешно сдавших личные проекты",
      partnershipsActive: "Официальных союзов",
      partnershipsActiveDesc: "С бизнесом, ВУЗами и международными организациями",
      programsOffered: "Учебных курсов",
      programsOfferedDesc: "Авторских модулей, проводимых нашими преподавателями",
      yearsExperience: "Лет Опыта",
      yearsExperienceDesc: "Профессиональной работы на земле Бурунди",
      impactTitle: "Наше Влияние на Общество",
      impactDescription: "Смещая фокус с зубрежки на практические индивидуальные стартапы и менторскую поддержку, мы выпускаем волевых, уверенных в себе лидеров. Наши выпускники строят предприятия, создают культурные объекты и помогают своей стране.",
      statsTab: "Основные метрики",
      chartTab: "Прогноз роста",
      growthProjection: "Прогноз числа прямых бенефициаров",
      growthProjectionDesc: "Стратегический 10-летний план роста, согласованный с целями человеческого развития в Бурунди.",
      youthLabel: "Ребят",
      projections: {
        p2026: "Сейчас (400)",
        p2028: "Этап I (2.5 тыс.)",
        p2030: "Этап II (8 тыс.)",
        p2032: "Этап III (16 тыс.)",
        p2034: "Цель (25 тыс.)"
      }
    },
    contact: {
      title: "Написать Нам",
      heading: "Свяжитесь с Нами !",
      description: "Хотите записать талантливого ребенка, стать наставником на общественных началах или вложить средства в инфраструктуру центра? Напишите нам прямо сейчас.",
      form: {
        name: "ФИО или Организация",
        email: "Электронная почта",
        subject: "Тема Вашего обращения",
        message: "Текст обращения",
        messagePlaceholder: "Введите текст обращения...",
        send: "Отправить сообщение",
        success: "Спасибо! Ваше обращение отправлено. Мы свяжемся с Вами в самое ближайшее время.",
        error: "Пожалуйста, заполните корректно все обязательные строки обратной связи."
      },
      subjects: {
        placeholder: "-- Выберите тему из меню --",
        general: "Общие вопросы о центре",
        artCulture: "Вопросы академии культуры",
        education: "Вопросы школьного образования",
        entrepreneurship: "Вопросы инкубатора стартапов",
        innovation: "Информационные технологии в CPTB",
        sport: "Спортивная секция и соревнования",
        joinUs: "Стать волонтером или преподавателем",
        investInUs: "Помощь фонду / Спонсорское участие"
      },
      info: {
        phone: "Прямой телефон офиса",
        email: "Официальная почта"
      },
      banking: {
        title: "Реквизиты Валютной Поддержки",
        subtitle: "Каждое пожертвование идет строго на закупку оборудования и оплату бесплатных ученических мест для одаренных детей Бурунди.",
        accountName: "Получатель платежа",
        accountNumber: "Номер счета",
        beneficiaryBank: "Банк-получатель в Кении",
        swiftCode: "Международный SWIFT-код",
        address: "Адрес центрального офиса банка",
        copied: "Скопировано!"
      }
    },
    footer: {
      description: "Раскрываем потенциал каждого ребенка в Бурунди для счастливого будущего нашей прекрасной страны.",
      quickLinks: "Быстрые ссылки",
      followUs: "Мы в соцсетях",
      contactUs: "Где мы находимся",
      copyright: "© 2026 Центр Развития Талантов в Бурунди (CPTB). Все права сохранены.",
      legalNotices: "Юридическая информация",
      privacyPolicy: "Политика конфиденциальности",
      address: "Холм CPTB, Бужумбура, Бурунди"
    }
  }
};

// Official Russian copy aligned with the CPTB organizational presentation.
Object.assign(translations.ru.meta, {
  title: "CPTB — Центр продвижения талантов Бурунди",
  description: "Выявление, обучение и поддержка молодых талантов Бурунди в возрасте от 6 до 30 лет в искусстве, образовании, технологиях и спорте."
});
Object.assign(translations.ru.hero, {
  subtitle: "Мы выявляем молодые таланты Бурунди в возрасте от 6 до 30 лет и сопровождаем их профессиональное и личностное развитие через структурированные программы.",
  philosophyDesc: "Искусство и культура, образование, технологические инновации и спорт объединены для создания устойчивых возможностей."
});
translations.ru.mission.content = "Выявлять таланты молодых людей от 6 до 30 лет и сопровождать их профессиональное и личностное развитие через структурированные программы в искусстве, культуре, образовании, технологиях и спорте.";
translations.ru.vision.content = "Сделать CPTB региональным и международным центром передового опыта в продвижении талантов, лидерства и инноваций, формируя компетентное, дальновидное и ответственное молодое поколение.";
Object.assign(translations.ru.about, {
  intro: "Центр продвижения талантов Бурунди (CPTB) — местная организация, занимающаяся выявлением, обучением и сопровождением молодых талантов.",
  para1: "Мы работаем в Бужумбуре и провинциях Бурунди с молодежью от 6 до 30 лет совместно с сообществами, школами, семьями и местными ассоциациями.",
  para2: "Наши четыре основных направления: искусство и культура, образование, технологические инновации и спорт.",
  para3: "Наша работа основана на совершенстве, инклюзивности, прозрачности, устойчивости и сотрудничестве."
});
Object.assign(translations.ru.domains, {
  subtitle: "Четыре структурированных направления для выявления, обучения и поддержки молодых талантов Бурунди."
});
Object.assign(translations.ru.domains.artCulture, {
  description: "Развитие изобразительного искусства, музыки, традиционного и современного танца, театра, гимнастики и комедии с сохранением культуры Бурунди."
});
Object.assign(translations.ru.domains.education, {
  title: "Образование",
  description: "Дополнение школьного обучения художественным и спортивным образованием, практическими и культурными навыками, важными для будущего."
});
Object.assign(translations.ru.domains.innovation, {
  title: "Технологические инновации",
  description: "Использование новых технологий для продвижения и оцифровки творческих работ, доступа к цифровым платформам и современным инструментам."
});
Object.assign(translations.ru.domains.sport, {
  description: "Развитие футбола и баскетбола как инструментов самореализации, социальной интеграции, дисциплины и построения жизненных планов."
});
Object.assign(translations.ru.dashboard, {
  subtitle: "Документированные результаты после одного года работы.",
  currentYouth: "Молодых людей охвачено",
  currentYouthDesc: "36 в искусстве и 178 в спортивных академиях",
  targetInTenYears: "Участников на сцене",
  targetInTenYearsDesc: "На культурном событии 15 августа 2025 года",
  successRate: "Действующих академий",
  successRateDesc: "4 футбольные и 1 баскетбольная академия",
  programsOffered: "Охвачено провинций",
  programsOfferedDesc: "Документированная работа в двух провинциях",
  impactDescription: "CPTB поддержал 216 молодых людей, вовлек 265 родителей и организовал мероприятие с участием 98 артистов перед аудиторией более 1 000 зрителей.",
  growthProjection: "Документированный охват программ",
  growthProjectionDesc: "Данные из официальной презентации CPTB."
});
Object.assign(translations.ru.dashboard.projections, {
  p2026: "Обучено в искусстве (36)",
  p2028: "Артистов на сцене (98)",
  p2030: "В спортивных академиях (178)",
  p2032: "Всего охвачено (216)",
  p2034: "Вовлечено родителей (265)"
});
translations.ru.contact.description = "Чтобы зарегистрировать молодого таланта, посетить одну из пяти академий или предложить официальное партнерство, свяжитесь с командой CPTB.";
translations.ru.footer.copyright = "© 2026 Центр продвижения талантов Бурунди (CPTB). Все права защищены.";
translations.ru.footer.address = "Excellence House, 3-й этаж, офис 3.03, Бужумбура, Бурунди";

export const articlesList: Record<Language, ArticleItem[]> = {
  fr: [
    {
      id: 1,
      title: "L'Avenir de l'Écosystème Tech au Burundi",
      excerpt: "Comment l'émergence de incubateurs technologiques formés de jeunes résout des problématiques burundaises avec brio.",
      content: "La transformation numérique est en marche au Burundi. Grâce aux initiatives pragmatiques et aux formations d'initiation au code, des jeunes conçoivent des solutions adaptées issues de leur environnement quotidien. De la micro-irrigation intelligente gérée par mobile jusqu'aux plateformes d'apprentissage décentralisées pour les collines isolées, le talent burundais démontre qu'il n'a rien à envier au reste du continent. Le rôle des infrastructures d'incubation devient capital pour aider ces jeunes pousses à lever des fonds et à structurer leur croissance professionnelle de manière pérenne sur le long terme.",
      date: "15 Mai 2026",
      author: "Dr. Jean Nkurunziza"
    },
    {
      id: 2,
      title: "L'Art Contemporain comme Ciment Social",
      excerpt: "Découvrez comment nos jeunes créateurs utilisent la peinture de rue et le tambour sacré pour apaiser les esprits.",
      content: "Au Burundi, l'art n'est pas qu'une simple distraction esthétique; c'est un langage historique, un messager de justice, et un exceptionnel ciment de cohésion. Nos artistes en herbe marient habilement la puissance ancestrale des batteurs de tambour traditionnels aux techniques contemporaines de deuil créatif et de fresques murales collectives. Ces fresques créées par la jeunesse racontent des récits de pardon, d'ambition industrielle, d'éducation universelle des filles, et d'amour immuable de l'environnement, transformant des espaces délaissés en galeries d'espoir à ciel ouvert.",
      date: "10 Mai 2026",
      author: "Marie Habimana"
    },
    {
      id: 3,
      title: "Entrepreneuriat Réel face à l'Assistanat",
      excerpt: "Les leçons tirées de notre programme d'incubation pour lancer des projets à autofinancement rapide.",
      content: "L'assistanat passif s'efface lentement devant une mentalité conquérante de création de valeur directe. Grâce aux modules de gestion pratique de micro-entreprises, nos jeunes apprennent à repérer des carences locales de chaîne logistique, à concevoir des plans de vente résilients à bas coûts initiaux, et à réinvestir immédiatement leurs premiers bénéfices. Du recyclage des biodéchets organiques à la transformation de fruits tropicaux locaux avec emballages biodégradables, le génie entrepreneurial burundais prouve son utilité sanitaire et économique.",
      date: "05 Mai 2026",
      author: "Alain Kubwimana"
    },
    {
      id: 4,
      title: "Excellence Athlétique et Mental d'Acier",
      excerpt: "Comment l'entraînement physique à CPTB forge des champions résolus à franchir tous les obstacles du quotidien.",
      content: "Contrairement à la vision classique du sport loisir, nous le considérons comme le plus extraordinaire vecteur de structuration mentale de l'individu. L'endurance sur le terrain de football, la rigueur de l'athlétisme sur piste, et l'apprentissage de la défaite forment une école de vie inégalée. Les jeunes développent une résilience physique et morale qui les protège contre le découragement scolaire et renforce leur force d'engagement dans tous les projets qu'ils entreprennent au quotidien.",
      date: "01 Mai 2026",
      author: "Coach Déo Ndayizigiye"
    },
    {
      id: 5,
      title: "Impact du Leadership Féminin Autonome",
      excerpt: "Pleins feux sur nos jeunes femmes formées qui révolutionnent le secteur des télécommunications et de l'ingénierie.",
      content: "Historiquement sous-représentées dans les filières d'encadrement supérieur, les jeunes filles formées au CPTB renversent la donne en prenant la direction technique de nos hackathons internes. Qu'il s'agisse de diriger une équipe d'installation solaire ou de gérer des budgets d'approvisionnement, elles affichent une assurance et une rigueur exemplaires. Le mentorat féminin actif de notre réseau permet à ces futures leaders de briser l'autocensure et d'envisager des carrières ambitieuses à vocation internationale.",
      date: "27 Avril 2026",
      author: "Sylvie Uwimana"
    },
    {
      id: 6,
      title: "L'Éducation Numérique Mobile sur les Collines",
      excerpt: "Amener des laboratoires d'apprentissage itinerants équipés de tablettes de secours et d'encyclopédies locales.",
      content: "Les limites de la connectivité réseau et de l'accès aux réseaux électriques ne doivent plus être des barrières infranchissables pour le savoir. Nos caravanes d'apprentissage voyagent de colline en colline, alimentées par panneaux solaires robustes, transportant des bibliothèques logicielles consultables hors-ligne. En formant les instituteurs locaux à utiliser des ressources éducatives dynamiques, nous comblons le fossé numérique auprès des populations paysannes les plus éloignées.",
      date: "20 Avril 2026",
      author: "Prof. Claude Havyarimana"
    }
  ],
  en: [
    {
      id: 1,
      title: "The Future of Tech Ecosystem in Burundi",
      excerpt: "How the emergence of teen tech labs solves tangible local problems with brilliant community devices.",
      content: "A silent digital revolution is rewriting history in Burundi. Through coding workshops and tech bootcamps, teenagers are designing practical answers to immediate community issues. From gravity-fed solar-powered crop monitors to local community sharing platforms, these youngsters prove that talent thrives everywhere. CPTB is active in scaling these prototypes into robust solutions capable of creating durable jobs for youth.",
      date: "May 15, 2026",
      author: "Dr. Jean Nkurunziza"
    },
    {
      id: 2,
      title: "Contemporary Arts as a Healing Force",
      excerpt: "Discover how street murals and standard Burundi sacred drums inspire hope across borders.",
      content: "Art in Burundi goes beyond simple illustration; it acts as a cultural bridge, a historical memory holder, and a powerful peacebuilder. Our students masterfully mix ancestral drums with modern spray-painting. Collective street wall murals celebrate stories of industrial hope, gender equality, environmental stewardship, and community reconciliation, creating bright outdoor galleries on standard city walls.",
      date: "May 10, 2026",
      author: "Marie Habimana"
    },
    {
      id: 3,
      title: "Empowering Minds Beyond Charity Dependence",
      excerpt: "Our incubation program rules to launch lightweight, self-funded microprojects with high survival rates.",
      content: "Nurturing passive dependency on international aid is replaced by direct local value creation. Our courses expose teens to bookkeeping, basic product design, and continuous profit reinvestment. Successfully tested initiatives include processing domestic bio-waste into farming fertilizer and vacuum-packing local passion fruit juice in bio-compostable packets.",
      date: "May 05, 2026",
      author: "Alain Kubwimana"
    },
    {
      id: 4,
      title: "Athletic Rigor Forging Unshakable Leaders",
      excerpt: "How physical training at CPTB develops focus, resilience, and teamwork to overcome daily life barriers.",
      content: "At our center, physical training is viewed as a high-integrity laboratory for character building. Sweating on football fields, learning discipline on tracks, and building trust during critical passes shapes a solid mindset. Mentees report a steep rise in daily confidence, lesser school dropouts, and greater dedication to collaborative goals.",
      date: "May 01, 2026",
      author: "Coach Déo Ndayizigiye"
    },
    {
      id: 5,
      title: "Unleashing Autonomous Female Leadership",
      excerpt: "Behind the scenes of our girls team leading green solar construction and rural grid projects with precision.",
      content: "Young women at CPTB are taking absolute charge of technical squads. From organizing solar off-grid wiring teams to monitoring supply chains, their high commitment sets gold standards. Tailored female mentorship networks help break internal self-censorship, preparing brilliant minds for demanding technology and leadership careers globally.",
      date: "April 27, 2026",
      author: "Sylvie Uwimana"
    },
    {
      id: 6,
      title: "Bringing Digital Libraries to Remote Hills",
      excerpt: "Deploying solar educational vans packed with offline knowledge bases and responsive coding tablets.",
      content: "Unstable internet grids are no longer an excuse for educational neglect. Our mobile education units travel through Burundian hills, operating off robust solar backup batteries. Equipped with rich offline encyclopedia servers, they introduce schoolchildren to computing skills, bridging the educational dividing line to unleash rural geniuses.",
      date: "April 20, 2026",
      author: "Prof. Claude Havyarimana"
    }
  ],
  ru: [
    {
      id: 1,
      title: "Будущее ИТ-экосистемы в Бурунди",
      excerpt: "Как молодежные клубы программирования успешно находят решения для острых социальных вызовов Бурунди.",
      content: "В Бурунди разворачивается цифровая революция. Получив базовые навыки написания кода и пайки микросхем, подростки создают умные приборы для своей повседневной жизни. От автоматической системы орошения полей до бесплатных программ образования офлайн — локальный гений доказывает свою зрелость. Наш инкубатор помогает упаковать эти прототипы в жизнеспособные проекты, способные обеспечить ребят первыми рабочими местами.",
      date: "15 мая 2026",
      author: "Д-р Жан Нкурунзиза"
    },
    {
      id: 2,
      title: "Искусство как инструмент примирения",
      excerpt: "Узнайте, как традиционные барабаны бурундийских предков в сочетании с настенной живописью дарят надежду.",
      content: "Для Бурунди искусство никогда не было лишь декорацией. С его помощью предки лечили душевные раны и сохраняли мир. Наши воспитанники виртуозно соединяют ритмы традиционных барабанщиков с современной настенной росписью стен. Муралы, нарисованные подростками, транслируют посыл любви к родине, бережного отношения к экологии и ценности женского образования, превращая серые бетонные блоки в улицы надежды.",
      date: "10 мая 2026",
      author: "Мари Хабимана"
    },
    {
      id: 3,
      title: "Предпринимательство взамен пассивной помощи",
      excerpt: "Чему мы учим молодых основателей стартапов для быстрого самообеспечения и выживания их бизнеса.",
      content: "Эпоха пассивного ожидания уходит в прошлое. Мы даем ребятам прочные знания основ микробизнеса, ведения бухгалтерии и управления остатками на складе. От переработки органических отходов в ценные удобрения до консервирования тропических соков для школьных завтраков — молодые бурундийские предприниматели строят реальный сектор экономики.",
      date: "05 мая 2026",
      author: "Ален Кубвимана"
    },
    {
      id: 4,
      title: "Спортивная закалка и характер из стали",
      excerpt: "Как регулярные атлетические тренировки в CPTB развивают настойчивость на пути к жизненным целям.",
      content: "Спорт в CPTB — это не просто разминка, а лучшая лаборатория по формированию твердой воли. Бег по пересеченной местности, игра в команде на результат и бережное отношение к поверженному сопернику учат побеждать жизненные невзгоды без лишних слез. Ребята переносят эту привычку преодолевать трудности на учебу и семейный быт.",
      date: "01 мая 2026",
      author: "Коуч Део Ндайизигийе"
    },
    {
      id: 5,
      title: "Лидерство среди девушек Бурунди",
      excerpt: "Как женские инженерные бригады монтируют солнечные энергопанели и координируют команды разработчиков.",
      content: "Наши девушки лидируют в сложнейших технических состязаниях. Уверенное администрирование бюджетов, пайка и запуск программного кода вызывают уважение сверстников. Действующая сеть женщин-лидеров CPTB снимает барьеры самоограничения, готовя кадры для ведущих ИТ-компаний региона.",
      date: "27 апреля 2026",
      author: "Сильви Увимана"
    },
    {
      id: 6,
      title: "Классы цифрового образования на холмах",
      excerpt: "Запуск солнечных передвижных автолабораторий с планшетами и локальными серверами литературы.",
      content: "Отсутствие стабильного интернета и розеток на отдаленных холмах больше не лишит ребят будущего. Наши солнечные учебные микроавтобусы везут базы энциклопедий и обучающие игры туда, где больше всего в них нуждаются. Мы обучаем местных учителей ИТ-грамотности, бережно сокращая цифровой разрыв на практике.",
      date: "20 апреля 2026",
      author: "Проф. Клод Хавьяримана"
    }
  ]
};

export const eventsList: Record<Language, EventItem[]> = {
  fr: [
    {
      title: "Soirée Idées & Rires : Innover sans Frimer",
      description: "On branche des prototypes, on teste des idées audacieuses et surtout on se retrouve dans une ambiance festive.",
      tag: "Technologie",
      category: "tech"
    },
    {
      title: "Créathon Pratique : Imaginer, Fabriquer, Servir",
      description: "Une journée complète de prototypage rapide avec du carton, de la soudure et la présentation finale devant un jury d'artisans locaux.",
      tag: "Entreprendre",
      category: "entrepreneurship"
    },
    {
      title: "Festival Multicolore de la Créativité des Collines",
      description: "Concerts unplugged, ateliers de peinture libre, slam engagé et célébration de la vitalité artistique de nos jeunes sans esprit de rivalité.",
      tag: "Art & Slam",
      category: "art"
    },
    {
      title: "Tournoi d'Amitié et de Fair-play Intellectuel",
      description: "Compétitions amicales de football mixte et de basketball suivies d'un grand goûter partagé pour sceller nos valeurs d'entraide.",
      tag: "Allié-Sport",
      category: "sport"
    }
  ],
  en: [
    {
      title: "Tech, Ideas & Laughs: Coding Without Ego",
      description: "Booting up dynamic physical boards, wireframe systems, and hosting lightweight computer repair tutorials.",
      tag: "Tech Lab",
      category: "tech"
    },
    {
      title: "Local Hackathon: Concept to Prototype",
      description: "A fast-paced sandbox day where students collaborate with traditional merchants to address business issues.",
      tag: "Innovation",
      category: "entrepreneurship"
    },
    {
      title: "Festival of Colors & Voices",
      description: "Acoustic performances, public poetry, free canvas drawing workshops, and community-led theatre for social change.",
      tag: "Creative Art",
      category: "art"
    },
    {
      title: "Fair-Play Sports League Tournament",
      description: "Co-ed football, standard volleyball, and basketball leagues. Ending with joint nutrition workshops and team picnics.",
      tag: "Active Health",
      category: "sport"
    }
  ],
  ru: [
    {
      title: "ИТ, идеи и улыбки: Кодим с душой",
      description: "Запуск первых любительских плат, программирование микрочипов и уроки ремонта компьютерной техники.",
      tag: "ИТ-Вектор",
      category: "tech"
    },
    {
      title: "Креатон «От Идеи до Практики»",
      description: "День быстрой сборки опытных моделей вместе со старейшинами ремесленников для решения бытовых нужд холмов.",
      tag: "Технологии",
      category: "entrepreneurship"
    },
    {
      title: "Фестиваль Красок и Свободный Микрофон",
      description: "Акустические гитарные выступления, декламация стихов, рисование на общих холстах и уличный творческий перформанс.",
      tag: "Искусство",
      category: "art"
    },
    {
      title: "Кубок Вежливости и Спортивной Сплоченности",
      description: "Турниры по смешанному футболу и волейболу. По завершении — вкусный пикник и обсуждение здоровых привычек.",
      tag: "Спорт-Лига",
      category: "sport"
    }
  ]
};
