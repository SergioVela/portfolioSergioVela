import { Language, PortfolioDTO } from '../models/portfolio.model';

export const PORTFOLIO_FALLBACK: Record<Language, PortfolioDTO> = {
  es: {
    lang: 'es',
    apiContractVersion: '1.0',
    profile: {
      fullName: 'Sergio Francisco Velasco Cruz',
      firstName: 'Sergio',
      lastName: 'Velasco',
      headline: 'Desarrollador Full-Stack · Analista Programador',
      roleLine: 'Java · Spring Boot · SQL · Angular · Android',
      location: 'Oaxaca de Juárez, Oaxaca, México',
      availability: 'Disponible para vacantes y proyectos',
      phone: '(+52) 221 258 43 61',
      email: 'velacruz.852@gmail.com',
      linkedinUrl: 'https://linkedin.com/in/sergio-vela',
      linkedinLabel: 'linkedin.com/in/sergio-vela',
      cvPdfUrl: 'CV_Sergio_Velasco_Desarrollador_FullStack.pdf',
      summary:
        'Desarrollador Full-Stack e Ingeniero en Sistemas Computacionales con más de 5 años en el sector financiero (SOFIPO, microfinanzas y core bancario). Especialista en Java/Spring Boot, SQL y AWS, con experiencia en migración cloud, CI/CD con Docker, multimoneda y reportes regulatorios para México y Centroamérica.',
      aboutLead:
        'Egresado de Ingeniería en Sistemas Computacionales en el Tecnológico Nacional de México (TecNM, Campus Oaxaca, 2019), con más de cinco años construyendo y manteniendo sistemas críticos en el sector financiero.',
      aboutBody:
        'He liderado técnicamente equipos de desarrollo en SOFIPA CORPORATION, participado en la migración completa de servicios on-premise hacia AWS y desarrollado mejoras sobre SAFI core bancario para instituciones de México y Honduras. Combino un dominio profundo de SQL y Java/Spring Boot con front-end en Angular y aplicaciones Android online-offline.',
    },
    highlights: [
      {
        value: '5+ años',
        label: 'Sector financiero',
        detail: 'SOFIPO, microfinanzas y core bancario SAFI',
      },
      {
        value: 'AWS + Docker',
        label: 'Migración y CI/CD',
        detail: 'ECR, CodeBuild, CodeCommit, S3 y RDS',
      },
      {
        value: 'México y C.A.',
        label: 'Multimoneda y regulatorios',
        detail: 'Reportes Excel/PDF y SQL para Honduras y México',
      },
      {
        value: '2 años',
        label: 'Liderazgo técnico',
        detail: 'KPIs, objetivos Q, ITIL y reducción de tickets',
      },
    ],
    experiences: [
      {
        id: 'efisys',
        role: 'Analista Programador',
        company: 'EFISYS (Desarrollos Orientados a Eficiencia, S.A. de C.V.)',
        companySubtitle: 'Fábrica de software para instituciones financieras',
        period: 'Feb 2026 – Oct 2026',
        modality: 'Híbrido',
        highlights: [
          'Desarrollo de mejoras, ajustes, cartas y reportes regulatorios en SAFI, core bancario para instituciones financieras nacionales y de Centroamérica, a solicitud de cada cliente.',
          'Implementación de multimoneda para una institución financiera de Honduras: validación de tipos de cambio, moneda base y dólares en reportes Excel/PDF, procedimientos almacenados SQL y Java.',
          'Controles de cambios en los módulos de crédito (alta de garantías hipotecarias y pólizas de seguro) y registro de clientes, con Java, JSP, JavaScript y SQL.',
          'Replicación de correcciones entre ambientes de distintos clientes: análisis de folios y sprints, scripts de instalación y apego a los estándares de la fábrica de software.',
          'Trabajo bajo metodología Scrum, con reuniones diarias (dailys) de seguimiento con el equipo.',
        ],
        stack: ['Java', 'SQL Stored Procedures', 'JSP', 'JavaScript', 'Excel/PDF', 'Scrum'],
      },
      {
        id: 'sofipa',
        role: 'Analista de Sistemas',
        company: 'SOFIPA CORPORATION',
        companySubtitle: 'Servicios financieros (SOFIPO)',
        period: 'Sep 2021 – Ene 2026',
        modality: 'Tiempo completo',
        highlights: [
          'Funciones de desarrollador líder durante los últimos 2 años, con liderazgo técnico dentro del equipo y participación en reuniones mensuales de seguimiento de avances, KPIs y objetivos trimestrales (Q).',
          'Participación en la migración de todos los servicios de on-premise a la nube (AWS: ECR, CodeBuild, CodeCommit, S3, RDS), logrando mayor disponibilidad y escalabilidad.',
          'Desarrollo interno del sistema de onboarding de clientes, antes a cargo de un proveedor extranjero, con integración continua (CI/CD) y contenedores Docker.',
          'Atención de tickets en producción de sistemas internos y sus integraciones bajo ITIL y seguimiento de SLA; reducción sostenida de tickets entre 2021 y 2026 gracias a la mayor escalabilidad de la plataforma.',
          'Seguimiento de incidencias y reuniones con proveedores de servicios externos: API de SMS, Buró de Crédito y Círculo de Crédito.',
          'Desarrollo de microservicios con Java Spring Boot y NestJS, front-end en Angular y aplicaciones Android online-offline (SQLite, Retrofit, Bluetooth).',
        ],
        stack: ['Java Spring Boot', 'Angular', 'NestJS', 'AWS', 'Docker', 'Android', 'ITIL / SLA'],
      },
      {
        id: 'nexus',
        role: 'Auxiliar de Soporte',
        company: 'Nexus (informática y seguridad)',
        period: 'May 2021 – Sep 2021',
        modality: 'Presencial',
        highlights: ['Instalación y configuración de redes y sistemas de videovigilancia.'],
        stack: ['Redes', 'Videovigilancia', 'Soporte técnico'],
      },
      {
        id: 'fiscalia',
        role: 'Desarrollador Full-Stack (Prácticas profesionales)',
        company: 'Fiscalía General del Estado de Oaxaca',
        period: 'Feb 2020 – Sep 2020',
        modality: 'Prácticas profesionales',
        highlights: [
          'Desarrollo de un sistema web y una aplicación Android para la gestión de personal de la unidad de Recursos Humanos.',
        ],
        stack: ['Web Full-Stack', 'Android (Java)', 'SQL'],
      },
    ],
    projects: [
      {
        id: 'safi-multimoneda',
        category: 'banking',
        categoryLabel: 'Core Bancario y SQL',
        status: 'EFISYS · 2026',
        title: 'Multimoneda y Reportes Regulatorios en SAFI',
        context: 'Instituciones financieras de México y Honduras',
        summary:
          'Implementación de lógica multimoneda (moneda base y dólares) con validación de tipos de cambio, generación de reportes regulatorios en Excel/PDF y controles de cambios en módulos de crédito y clientes.',
        architectureNote:
          'Procedimientos almacenados de alto rendimiento conectados a capa Java y vistas JSP bajo control de folios entre ambientes.',
        deliverables: [
          'Validación de tipo de cambio y conversión moneda base / USD',
          'Procedimientos almacenados SQL para reportes Excel y PDF',
          'Alta de garantías hipotecarias, pólizas de seguro y registro de clientes',
        ],
        stack: ['Java', 'SQL', 'Stored Procedures', 'JSP', 'JavaScript', 'Excel/PDF'],
      },
      {
        id: 'aws-onboarding',
        category: 'cloud',
        categoryLabel: 'Cloud y Microservicios',
        status: 'SOFIPA · 2021 – 2026',
        title: 'Migración Cloud AWS y Sistema Interno de Onboarding',
        context: 'Sustitución de proveedor extranjero y modernización de infraestructura',
        summary:
          'Migración de servicios financieros on-premise hacia AWS y desarrollo interno del flujo de onboarding con contenedores Docker e integración continua (CI/CD).',
        architectureNote:
          'Despliegue con CodeCommit, CodeBuild, ECR, S3 y RDS logrando reducción sostenida de incidencias en producción.',
        deliverables: [
          'Migración completa de servicios on-premise hacia AWS',
          'Plataforma interna de onboarding sin dependencia externa',
          'Integración con API SMS, Buró de Crédito y Círculo de Crédito',
        ],
        stack: ['AWS', 'Docker', 'CI/CD', 'Spring Boot', 'NestJS', 'RDS', 'S3'],
      },
      {
        id: 'angular-android-ecosystem',
        category: 'fullstack',
        categoryLabel: 'Angular + Android + Spring',
        status: 'SOFIPA · 2021 – 2026',
        title: 'Ecosistema Microservicios Spring Boot, Web Angular y App Android Offline',
        context: 'Operación financiera híbrida web y en campo',
        summary:
          'Suite de microservicios REST con Java Spring Boot y NestJS conectados a front-end web en Angular y aplicaciones móviles Android online-offline.',
        architectureNote:
          'Arquitectura MVP en Android con SQLite, Retrofit y Bluetooth respaldada por APIs Spring Boot.',
        deliverables: [
          'Microservicios REST en Java Spring Boot y NestJS',
          'Front-end administrativo y operativo en Angular + TypeScript',
          'App Android (Java) online-offline con SQLite, Retrofit y Bluetooth',
        ],
        stack: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'Android', 'SQLite', 'Retrofit'],
      },
      {
        id: 'portfolio-angular-spring',
        category: 'fullstack',
        categoryLabel: 'Angular + Spring Boot API',
        status: 'Arquitectura abierta · 2026',
        title: 'Portafolio Angular Listo para Backend Spring Boot',
        context: 'Desplegable en GitHub Pages con apertura para API REST',
        summary:
          'Portafolio bilingüe (ES/EN) con tema claro/oscuro y respaldo local para funcionar en GitHub Pages, preparado para conectarse a Spring Boot 3 mediante environment.prod.ts.',
        architectureNote:
          'PortfolioService detecta si existe apiBaseUrl configurado; si no, sirve los datos locales del CV sin errores.',
        deliverables: [
          'Despliegue estático directo en GitHub Pages',
          'Servicio Angular desacoplado con DTOs tipados',
          'Preparado para conectar Spring Boot 3 REST API',
        ],
        stack: ['Angular 20', 'TypeScript', 'Spring Boot 3', 'GitHub Pages'],
      },
    ],
    skillCategories: [
      {
        id: 'backend',
        title: 'Back-end',
        items: ['Java', 'Spring Boot', 'Hibernate', 'Maven', 'Lombok', 'NestJS', 'PHP', 'Laravel', 'APIs REST', 'Microservicios'],
      },
      {
        id: 'frontend',
        title: 'Front-end',
        items: ['Angular', 'TypeScript', 'JavaScript', 'JSP', 'Vue', 'HTML', 'CSS', 'Bootstrap', 'jQuery'],
      },
      {
        id: 'mobile',
        title: 'Móvil',
        items: ['Android (Java)', 'Retrofit', 'Volley', 'SQLite', 'Capacitor', 'Bluetooth', 'Arquitectura MVP'],
      },
      {
        id: 'databases',
        title: 'Bases de datos',
        items: ['MySQL', 'MongoDB', 'SQL (procedimientos almacenados)', 'Funciones SQL', 'Reportes Excel/PDF'],
      },
      {
        id: 'cloud',
        title: 'Cloud y DevOps',
        items: ['AWS (S3, ECR, CodeBuild, CodeCommit, RDS)', 'Docker', 'CI/CD', 'Git', 'GitFlow', 'GitHub', 'GitLab', 'Postman'],
      },
      {
        id: 'methodologies',
        title: 'Metodologías',
        items: ['ITIL', 'Scrum', 'Seguimiento de SLA', 'Control de cambios'],
      },
    ],
    education: {
      degree: 'Ingeniería en Sistemas Computacionales',
      specialty: 'Especialidad en Tecnologías Emergentes',
      institution: 'Tecnológico Nacional de México (TecNM), Campus Oaxaca',
      graduationYear: '2019',
      recognition:
        'Reconocimiento en la Feria Regional de Innovación y Desarrollo Tecnológico 2019 (proyecto con redes neuronales).',
    },
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Básico-intermedio (A2–B1)' },
    ],
  },
  en: {
    lang: 'en',
    apiContractVersion: '1.0',
    profile: {
      fullName: 'Sergio Francisco Velasco Cruz',
      firstName: 'Sergio',
      lastName: 'Velasco',
      headline: 'Full-Stack Developer · Programmer Analyst',
      roleLine: 'Java · Spring Boot · SQL · Angular · Android',
      location: 'Oaxaca de Juárez, Oaxaca, Mexico',
      availability: 'Open to full-time roles and projects',
      phone: '(+52) 221 258 43 61',
      email: 'velacruz.852@gmail.com',
      linkedinUrl: 'https://linkedin.com/in/sergio-vela',
      linkedinLabel: 'linkedin.com/in/sergio-vela',
      cvPdfUrl: 'CV_Sergio_Velasco_Desarrollador_FullStack.pdf',
      summary:
        'Full-Stack Developer and Computer Systems Engineer with 5+ years in the financial sector (SOFIPO, microfinance, and core banking). Specialist in Java/Spring Boot, SQL, and AWS, experienced in cloud migration, Docker CI/CD, multi-currency logic, and regulatory reporting for Mexico and Central America.',
      aboutLead:
        'Computer Systems Engineering graduate from Tecnológico Nacional de México (TecNM, Oaxaca Campus, 2019) with 5+ years building mission-critical financial systems.',
      aboutBody:
        'Served as technical lead developer at SOFIPA CORPORATION, helped migrate all on-premise services to AWS, and delivered multi-currency enhancements on SAFI core banking for institutions in Mexico and Honduras.',
    },
    highlights: [
      {
        value: '5+ years',
        label: 'Financial sector',
        detail: 'SOFIPO, microfinance & SAFI core banking',
      },
      {
        value: 'AWS + Docker',
        label: 'Cloud & CI/CD',
        detail: 'ECR, CodeBuild, CodeCommit, S3, and RDS',
      },
      {
        value: 'Mexico & C.A.',
        label: 'Multi-currency & regulatory',
        detail: 'Excel/PDF reporting and SQL for Honduras & Mexico',
      },
      {
        value: '2 years',
        label: 'Technical leadership',
        detail: 'KPIs, quarterly OKRs, ITIL & ticket reduction',
      },
    ],
    experiences: [
      {
        id: 'efisys',
        role: 'Programmer Analyst',
        company: 'EFISYS (Desarrollos Orientados a Eficiencia, S.A. de C.V.)',
        companySubtitle: 'Software factory for financial institutions',
        period: 'Feb 2026 – Oct 2026',
        modality: 'Hybrid',
        highlights: [
          'Built enhancements, official letters, and regulatory reports in SAFI core banking for domestic and Central American financial institutions.',
          'Implemented multi-currency support for a financial institution in Honduras using SQL stored procedures, Java, and Excel/PDF reports.',
          'Delivered credit module change controls (mortgage collateral and insurance policies) and customer registration using Java, JSP, JavaScript, and SQL.',
          'Replicated fixes across multi-client environments under Scrum methodology.',
        ],
        stack: ['Java', 'SQL Stored Procedures', 'JSP', 'JavaScript', 'Excel/PDF', 'Scrum'],
      },
      {
        id: 'sofipa',
        role: 'Systems Analyst',
        company: 'SOFIPA CORPORATION',
        companySubtitle: 'Financial services (SOFIPO)',
        period: 'Sep 2021 – Jan 2026',
        modality: 'Full-time',
        highlights: [
          'Lead developer during the last 2 years, contributing to KPIs and quarterly objectives.',
          'Migrated on-premise services to AWS (ECR, CodeBuild, CodeCommit, S3, RDS).',
          'Built the internal client onboarding platform using Docker containers and CI/CD pipelines.',
          'Resolved production tickets under ITIL/SLA and worked with external providers (SMS API, Buró de Crédito, Círculo de Crédito).',
          'Developed microservices with Java Spring Boot and NestJS, Angular web front-ends, and online-offline Android apps (SQLite, Retrofit, Bluetooth).',
        ],
        stack: ['Java Spring Boot', 'Angular', 'NestJS', 'AWS', 'Docker', 'Android', 'ITIL / SLA'],
      },
      {
        id: 'nexus',
        role: 'Support Assistant',
        company: 'Nexus (IT & Security)',
        period: 'May 2021 – Sep 2021',
        modality: 'On-site',
        highlights: ['Installation and configuration of networks and video surveillance systems.'],
        stack: ['Networking', 'CCTV Systems', 'Technical Support'],
      },
      {
        id: 'fiscalia',
        role: 'Full-Stack Developer (Internship)',
        company: 'Oaxaca State Attorney General’s Office (FGE)',
        period: 'Feb 2020 – Sep 2020',
        modality: 'Internship',
        highlights: ['Developed web system and Android app for HR personnel management.'],
        stack: ['Full-Stack Web', 'Android (Java)', 'SQL'],
      },
    ],
    projects: [
      {
        id: 'safi-multimoneda',
        category: 'banking',
        categoryLabel: 'Core Banking & SQL',
        status: 'EFISYS · 2026',
        title: 'Multi-Currency & Regulatory Reporting in SAFI',
        context: 'Financial institutions in Mexico and Honduras',
        summary:
          'Multi-currency engine (base currency & USD) with exchange rate validation and Excel/PDF regulatory reports.',
        architectureNote: 'High-throughput SQL stored procedures paired with Java services and JSP views.',
        deliverables: ['Exchange rate validation', 'Excel/PDF regulatory reports', 'Credit guarantee modules'],
        stack: ['Java', 'SQL', 'Stored Procedures', 'JSP', 'JavaScript'],
      },
      {
        id: 'aws-onboarding',
        category: 'cloud',
        categoryLabel: 'Cloud & Microservices',
        status: 'SOFIPA · 2021 – 2026',
        title: 'AWS Cloud Migration & In-House Client Onboarding',
        context: 'Replacing external vendor & modernizing infrastructure',
        summary: 'Migrated on-premise services to AWS and built internal onboarding with Docker and CI/CD.',
        architectureNote: 'Containerized pipelines using ECR, CodeBuild, CodeCommit, S3, and RDS.',
        deliverables: ['AWS cloud migration', 'SMS API, Buró & Círculo de Crédito integrations'],
        stack: ['AWS', 'Docker', 'CI/CD', 'Spring Boot', 'NestJS'],
      },
      {
        id: 'angular-android-ecosystem',
        category: 'fullstack',
        categoryLabel: 'Angular + Android + Spring',
        status: 'SOFIPA · 2021 – 2026',
        title: 'Spring Boot Microservices, Angular Web & Offline Android Suite',
        context: 'Hybrid back-office and field operations',
        summary:
          'REST microservices in Java Spring Boot & NestJS serving Angular web portals and offline Android apps.',
        architectureNote: 'Android MVP architecture with SQLite, Retrofit, and Bluetooth.',
        deliverables: ['Spring Boot & NestJS REST microservices', 'Angular TypeScript front-end', 'Offline Android app'],
        stack: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'Android', 'SQLite'],
      },
      {
        id: 'portfolio-angular-spring',
        category: 'fullstack',
        categoryLabel: 'Angular + Spring Boot API',
        status: 'Open architecture · 2026',
        title: 'Angular Portfolio Ready for Spring Boot Backend',
        context: 'Static GitHub Pages build with REST API extension hook',
        summary:
          'Bilingual (ES/EN) dark/light portfolio with built-in CV fallback for GitHub Pages and optional Spring Boot 3 integration.',
        architectureNote:
          'PortfolioService automatically uses local CV fallback when no backend URL is configured.',
        deliverables: ['GitHub Pages static deployment', 'Typed Angular service', 'Spring Boot 3 ready'],
        stack: ['Angular 20', 'TypeScript', 'Spring Boot 3', 'GitHub Pages'],
      },
    ],
    skillCategories: [
      {
        id: 'backend',
        title: 'Back-end',
        items: ['Java', 'Spring Boot', 'Hibernate', 'Maven', 'Lombok', 'NestJS', 'PHP', 'Laravel', 'REST APIs', 'Microservices'],
      },
      {
        id: 'frontend',
        title: 'Front-end',
        items: ['Angular', 'TypeScript', 'JavaScript', 'JSP', 'Vue', 'HTML', 'CSS', 'Bootstrap', 'jQuery'],
      },
      {
        id: 'mobile',
        title: 'Mobile',
        items: ['Android (Java)', 'Retrofit', 'Volley', 'SQLite', 'Capacitor', 'Bluetooth', 'MVP Architecture'],
      },
      {
        id: 'databases',
        title: 'Databases',
        items: ['MySQL', 'MongoDB', 'SQL (Stored Procedures)', 'SQL Functions', 'Reporting'],
      },
      {
        id: 'cloud',
        title: 'Cloud & DevOps',
        items: ['AWS (S3, ECR, CodeBuild, CodeCommit, RDS)', 'Docker', 'CI/CD', 'Git', 'GitFlow', 'GitHub', 'GitLab', 'Postman'],
      },
      {
        id: 'methodologies',
        title: 'Methodologies',
        items: ['ITIL', 'Scrum', 'SLA Tracking', 'Change Control'],
      },
    ],
    education: {
      degree: 'B.S. in Computer Systems Engineering',
      specialty: 'Major in Emerging Technologies',
      institution: 'Tecnológico Nacional de México (TecNM), Oaxaca Campus',
      graduationYear: '2019',
      recognition:
        'Recognition at the 2019 Regional Fair of Innovation and Technological Development (neural networks project).',
    },
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'Basic-intermediate (A2–B1)' },
    ],
  },
};
