import type {Language, PortfolioDTO} from '../types/portfolio';

export const PORTFOLIO_DATA: Record<Language, PortfolioDTO> = {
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
      githubUrl: 'https://github.com/SergioVela',
      githubLabel: 'github.com/SergioVela',
      cvPdfUrl: '/assets/aistudio/CV_Sergio_Velasco_Desarrollador_FullStack_04cdb660.pdf',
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
        highlights: [
          'Instalación y configuración de redes y sistemas de videovigilancia.',
        ],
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
          'Separación entre procedimientos almacenados de alto rendimiento para conciliación contable, capa de servicios en Java y vistas operativas en JSP/JavaScript bajo control de folios entre ambientes.',
        deliverables: [
          'Validación de tipo de cambio y conversión moneda base / USD',
          'Procedimientos almacenados SQL para reportes regulatorios Excel y PDF',
          'Alta de garantías hipotecarias, pólizas de seguro y registro de clientes',
          'Scripts de instalación replicables entre ambientes de distintos clientes',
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
          'Migración de servicios financieros de servidores on-premise a AWS y desarrollo in-house del flujo de onboarding de clientes con contenedores Docker e integración continua (CI/CD).',
        architectureNote:
          'Microservicios desplegados en contenedores mediante CodeCommit, CodeBuild y ECR, con almacenamiento de expedientes en S3 y bases relacionales en RDS, logrando reducción sostenida de incidencias en producción.',
        deliverables: [
          'Migración completa de servicios on-premise hacia AWS (ECR, CodeBuild, CodeCommit, S3, RDS)',
          'Plataforma interna de onboarding eliminando dependencia de proveedor externo',
          'Integración con proveedores: API SMS, Buró de Crédito y Círculo de Crédito',
          'Operación bajo ITIL y seguimiento estricto de SLA',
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
          'Suite de microservicios REST con Java Spring Boot y NestJS conectados a front-end web en Angular y aplicaciones móviles Android capaces de operar sin conexión y sincronizar en línea.',
        architectureNote:
          'Arquitectura MVP en Android con persistencia local en SQLite, sincronización REST mediante Retrofit e impresión/conectividad por Bluetooth, respaldada por APIs en Spring Boot.',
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
        title: 'Portafolio Desacoplado con Contrato REST Spring Boot',
        context: 'Frontend modular listo para consumir backend Java Spring Boot 3',
        summary:
          'Interfaz bilingüe (ES/EN) con cambio de tema claro/oscuro conectada a endpoints REST tipados (/api/v1/portfolio, /api/v1/contact, /api/v1/health) con kit de integración listo para Angular 20 y Spring Boot.',
        architectureNote:
          'Capa de servicio frontend desacoplada por DTOs y proxy opcional SPRING_API_BASE_URL; permite reemplazar la capa Node/Express local por un backend Spring Boot 3 sin modificar los componentes visuales.',
        deliverables: [
          'Contrato REST tipado (/api/v1/portfolio, /api/v1/contact, /api/v1/health)',
          'Servicio Angular HttpClient listo para copiar (/angular-spring-kit)',
          'Controlador Java Spring Boot 3 con @RestController, CORS y DTO records',
        ],
        stack: ['Angular 20', 'Spring Boot 3', 'TypeScript', 'REST API', 'Java 21'],
        repoUrl: 'https://github.com/SergioVela/portfolioSergioVela',
        demoUrl: 'https://sergiovela.github.io/portfolioSergioVela/',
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
    certifications: [
      {
        id: 'mongodb-ai-resilient',
        title: 'AI and Innovation: How MongoDB Enables a Resilient AI Strategy',
        issuer: 'MongoDB',
        issuerKey: 'mongodb',
        issuedDate: 'Jun 2026',
        credentialUrl: 'https://www.credly.com/badges/760114dc-882d-4ab0-8703-029acaa1855f/linked_in_profile',
        summary:
          'Valida conocimientos sobre arquitecturas de datos escalables y resilientes para IA utilizando sistemas de bases de datos modernos.',
        skills: ['Inteligencia Artificial (IA)', 'Gestión de datos', 'MongoDB'],
      },
      {
        id: 'google-genai-beyond-chatbot',
        title: 'Gen AI: Beyond the Chatbot',
        issuer: 'Google',
        issuerKey: 'google',
        issuedDate: 'Dic 2025',
        credentialId: '21254455',
        credentialUrl: 'https://www.skills.google/public_profiles/529e2335-1c8a-4768-a07b-4982ae2099ea/badges/21254455',
        summary:
          'Aplicación de IA generativa más allá de interfaces conversacionales en flujos, automatización e ingeniería de software.',
        skills: ['Generative AI', 'Google Cloud', 'Arquitectura IA'],
      },
      {
        id: 'google-serverless-firebase',
        title: 'Develop Serverless Apps with Firebase',
        issuer: 'Google',
        issuerKey: 'google',
        issuedDate: 'Nov 2025',
        credentialId: '529e2335-1c8a-4768-a07b-4982ae2099ea',
        credentialUrl: 'https://www.skills.google/public_profiles/529e2335-1c8a-4768-a07b-4982ae2099ea/badges/19990162',
        summary:
          'Insignia técnica de Google Cloud enfocada en aplicaciones serverless y persistencia en tiempo real con Firebase.',
        skills: ['Serverless', 'Firebase', 'Google Cloud'],
      },
      {
        id: 'google-serverless-cloud-run',
        title: 'Develop Serverless Applications on Cloud Run',
        issuer: 'Google',
        issuerKey: 'google',
        issuedDate: 'Oct 2025',
        credentialId: '020662f0-4d0d-4882-8724-ac11de856ff9',
        credentialUrl: 'https://www.skills.google/public_profiles/529e2335-1c8a-4768-a07b-4982ae2099ea/badges/19460285',
        summary:
          'Construcción de contenedores, despliegues públicos y privados, seguridad con IAM Service Accounts y arquitectura de microservicios.',
        skills: ['Docker', 'Cloud Build', 'Cloud Run', 'Microservicios'],
      },
      {
        id: 'santander-time-management',
        title: 'Aprenda a gestionar su tiempo',
        issuer: 'Santander Open Academy',
        issuerKey: 'santander',
        issuedDate: 'Oct 2025',
        summary:
          'Organización, priorización efectiva y gestión del tiempo enfocada en productividad en proyectos de software.',
        skills: ['Gestión del tiempo', 'Productividad', 'Organización'],
      },
      {
        id: 'alura-inmersion-ia-gemini',
        title: 'Inmersion IA + Google Gemini',
        issuer: 'Alura',
        issuerKey: 'alura',
        issuedDate: 'Sep 2025',
        credentialId: '1e0d2e68-dd47-40a6-a33c-ebfd03fa7379',
        credentialUrl: 'https://credsverse.com/credentials/1e0d2e68-dd47-40a6-a33c-ebfd03fa7379?preview=1',
        summary: 'Certificación Inmersión IA | Alura + Google Gemini.',
        skills: ['Google Gemini', 'Inteligencia Artificial (IA)', 'Prompt Engineering'],
      },
      {
        id: 'google-gemini-devops',
        title: 'Gemini for DevOps Engineers',
        issuer: 'Google',
        issuerKey: 'google',
        issuedDate: 'Sep 2025',
        credentialId: '18026760',
        credentialUrl: 'https://www.skills.google/public_profiles/529e2335-1c8a-4768-a07b-4982ae2099ea/badges/18026760',
        summary:
          'Insignia enfocada en la integración de IA generativa con flujos DevOps, gestión cloud y Google Kubernetes Engine (GKE).',
        skills: ['Google Kubernetes Engine (GKE)', 'Cloud Management', 'Gemini', 'DevOps'],
      },
      {
        id: 'mongodb-rag-apps',
        title: 'Building RAG Apps Using MongoDB',
        issuer: 'MongoDB',
        issuerKey: 'mongodb',
        issuedDate: 'May 2025',
        credentialUrl: 'https://www.credly.com/badges/51e4cc1a-a5e2-4b53-b757-a5ed16602e14/linked_in_profile',
        summary:
          'Desarrollo de aplicaciones de generación aumentada por recuperación (RAG) utilizando búsqueda vectorial y MongoDB.',
        skills: ['RAG', 'MongoDB', 'Vector Search'],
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
      {name: 'Español', level: 'Nativo'},
      {name: 'Inglés', level: 'Básico-intermedio (A2–B1)'},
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
      githubUrl: 'https://github.com/SergioVela',
      githubLabel: 'github.com/SergioVela',
      cvPdfUrl: '/assets/aistudio/CV_Sergio_Velasco_Desarrollador_FullStack_04cdb660.pdf',
      summary:
        'Full-Stack Developer and Computer Systems Engineer with 5+ years in the financial sector (SOFIPO, microfinance, and core banking). Specialist in Java/Spring Boot, SQL, and AWS, experienced in on-premise to cloud migrations, Docker CI/CD, multi-currency logic, and regulatory reporting for Mexico and Central America.',
      aboutLead:
        'Graduated in Computer Systems Engineering from Tecnológico Nacional de México (TecNM, Oaxaca Campus, 2019), with over five years building and maintaining mission-critical financial systems.',
      aboutBody:
        'I served as technical lead developer at SOFIPA CORPORATION, helped migrate all on-premise services to AWS, and delivered enhancements on the SAFI core banking platform for financial institutions in Mexico and Honduras. I pair deep SQL and Java/Spring Boot engineering with Angular front-ends and online-offline Android apps.',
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
          'Built enhancements, adjustments, official letters, and regulatory reports in SAFI core banking for domestic and Central American financial institutions upon client request.',
          'Implemented multi-currency support for a financial institution in Honduras: exchange rate validation, base currency and USD in Excel/PDF reports, SQL stored procedures, and Java.',
          'Delivered change controls in credit modules (mortgage collateral and insurance policies) and customer registration using Java, JSP, JavaScript, and SQL.',
          'Replicated fixes across multi-client environments: ticket/sprint analysis, installation scripts, and strict adherence to software factory standards.',
          'Worked under Scrum methodology with daily stand-up tracking.',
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
          'Acted as lead developer during the last 2 years, providing technical leadership and participating in monthly progress, KPI, and quarterly objective (Q) reviews.',
          'Participated in migrating all services from on-premise to AWS (ECR, CodeBuild, CodeCommit, S3, RDS), improving platform availability and scalability.',
          'Built the internal client onboarding platform—previously outsourced to a foreign vendor—using Docker containers and CI/CD pipelines.',
          'Resolved production tickets for internal systems and integrations under ITIL and SLA tracking, achieving sustained ticket reduction from 2021 to 2026 through higher platform scalability.',
          'Managed incident follow-ups and meetings with external service providers: SMS API, Buró de Crédito, and Círculo de Crédito.',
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
        highlights: [
          'Installation and configuration of local networks and video surveillance systems.',
        ],
        stack: ['Networking', 'CCTV Systems', 'Technical Support'],
      },
      {
        id: 'fiscalia',
        role: 'Full-Stack Developer (Internship)',
        company: 'Oaxaca State Attorney General’s Office (FGE)',
        period: 'Feb 2020 – Sep 2020',
        modality: 'Internship',
        highlights: [
          'Developed a web system and an Android application for staff management in the Human Resources unit.',
        ],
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
          'Multi-currency engine (base currency & USD) with exchange rate validation, Excel/PDF regulatory reports, and change controls across credit and client registration modules.',
        architectureNote:
          'High-throughput SQL stored procedures for financial reconciliation paired with Java business services and JSP/JavaScript operational views packaged via multi-client deployment scripts.',
        deliverables: [
          'Exchange rate validation and base currency / USD conversion',
          'SQL stored procedures feeding Excel and PDF regulatory reports',
          'Credit module enhancements for mortgage guarantees & insurance policies',
          'Repeatable installation scripts across multi-tenant client environments',
        ],
        stack: ['Java', 'SQL', 'Stored Procedures', 'JSP', 'JavaScript', 'Excel/PDF'],
      },
      {
        id: 'aws-onboarding',
        category: 'cloud',
        categoryLabel: 'Cloud & Microservices',
        status: 'SOFIPA · 2021 – 2026',
        title: 'AWS Cloud Migration & In-House Client Onboarding',
        context: 'Replacing a foreign vendor and modernizing legacy infrastructure',
        summary:
          'End-to-end migration of financial services from on-premise servers to AWS alongside an internally built client onboarding platform powered by Docker and CI/CD.',
        architectureNote:
          'Containerized services built and shipped via CodeCommit, CodeBuild, and ECR, backed by S3 document storage and RDS relational databases—driving sustained production ticket reduction.',
        deliverables: [
          'Full service migration to AWS (ECR, CodeBuild, CodeCommit, S3, RDS)',
          'In-house onboarding platform replacing external vendor dependency',
          'External integrations: SMS API, Buró de Crédito, and Círculo de Crédito',
          'ITIL production support with strict SLA tracking',
        ],
        stack: ['AWS', 'Docker', 'CI/CD', 'Spring Boot', 'NestJS', 'RDS', 'S3'],
      },
      {
        id: 'angular-android-ecosystem',
        category: 'fullstack',
        categoryLabel: 'Angular + Android + Spring',
        status: 'SOFIPA · 2021 – 2026',
        title: 'Spring Boot Microservices, Angular Web & Offline Android Suite',
        context: 'Hybrid back-office and field financial operations',
        summary:
          'REST microservice suite in Java Spring Boot and NestJS serving an Angular web portal and field-ready Android apps with offline persistence and online sync.',
        architectureNote:
          'Android MVP architecture using SQLite for offline capture, Retrofit for REST sync, and Bluetooth peripheral integration connected to Spring Boot APIs.',
        deliverables: [
          'REST microservices in Java Spring Boot and NestJS',
          'Operational & administrative Angular + TypeScript front-end',
          'Online-offline Android (Java) app with SQLite, Retrofit, and Bluetooth',
        ],
        stack: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'Android', 'SQLite', 'Retrofit'],
      },
      {
        id: 'portfolio-angular-spring',
        category: 'fullstack',
        categoryLabel: 'Angular + Spring Boot API',
        status: 'Open architecture · 2026',
        title: 'Decoupled Portfolio with Spring Boot REST Contract',
        context: 'Modular frontend ready for a Java Spring Boot 3 backend',
        summary:
          'Bilingual (ES/EN) dark/light portfolio consuming typed REST endpoints (/api/v1/portfolio, /api/v1/contact, /api/v1/health) with an Angular 20 + Spring Boot integration kit.',
        architectureNote:
          'Frontend service layer decoupled via typed DTOs and optional SPRING_API_BASE_URL proxying, allowing instant swap from local Express to a Spring Boot 3 server.',
        deliverables: [
          'Typed REST API contract (/api/v1/portfolio, /api/v1/contact, /api/v1/health)',
          'Copy-ready Angular HttpClient service (/angular-spring-kit)',
          'Spring Boot 3 @RestController, CORS config & Java record DTOs',
        ],
        stack: ['Angular 20', 'Spring Boot 3', 'TypeScript', 'REST API', 'Java 21'],
        repoUrl: 'https://github.com/SergioVela/portfolioSergioVela',
        demoUrl: 'https://sergiovela.github.io/portfolioSergioVela/',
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
        items: ['MySQL', 'MongoDB', 'SQL (Stored Procedures)', 'SQL Functions', 'Excel/PDF Reporting'],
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
    certifications: [
      {
        id: 'mongodb-ai-resilient',
        title: 'AI and Innovation: How MongoDB Enables a Resilient AI Strategy',
        issuer: 'MongoDB',
        issuerKey: 'mongodb',
        issuedDate: 'Jun 2026',
        credentialUrl: 'https://www.credly.com/badges/760114dc-882d-4ab0-8703-029acaa1855f/linked_in_profile',
        summary:
          'Validates knowledge of scalable and resilient AI data architectures using modern database systems.',
        skills: ['Artificial Intelligence (AI)', 'Data Management', 'MongoDB'],
      },
      {
        id: 'google-genai-beyond-chatbot',
        title: 'Gen AI: Beyond the Chatbot',
        issuer: 'Google',
        issuerKey: 'google',
        issuedDate: 'Dec 2025',
        credentialId: '21254455',
        credentialUrl: 'https://www.skills.google/public_profiles/529e2335-1c8a-4768-a07b-4982ae2099ea/badges/21254455',
        summary:
          'Applying generative AI models beyond conversational interfaces for workflows, automation, and software engineering.',
        skills: ['Generative AI', 'Google Cloud', 'AI Architecture'],
      },
      {
        id: 'google-serverless-firebase',
        title: 'Develop Serverless Apps with Firebase',
        issuer: 'Google',
        issuerKey: 'google',
        issuedDate: 'Nov 2025',
        credentialId: '529e2335-1c8a-4768-a07b-4982ae2099ea',
        credentialUrl: 'https://www.skills.google/public_profiles/529e2335-1c8a-4768-a07b-4982ae2099ea/badges/19990162',
        summary:
          'Google Cloud skill badge focused on building serverless applications and real-time persistence with Firebase.',
        skills: ['Serverless', 'Firebase', 'Google Cloud'],
      },
      {
        id: 'google-serverless-cloud-run',
        title: 'Develop Serverless Applications on Cloud Run',
        issuer: 'Google',
        issuerKey: 'google',
        issuedDate: 'Oct 2025',
        credentialId: '020662f0-4d0d-4882-8724-ac11de856ff9',
        credentialUrl: 'https://www.skills.google/public_profiles/529e2335-1c8a-4768-a07b-4982ae2099ea/badges/19460285',
        summary:
          'Container building, public/private deployments, IAM Service Accounts security, and microservices architecture.',
        skills: ['Docker', 'Cloud Build', 'Cloud Run', 'Microservices'],
      },
      {
        id: 'santander-time-management',
        title: 'Aprenda a gestionar su tiempo',
        issuer: 'Santander Open Academy',
        issuerKey: 'santander',
        issuedDate: 'Oct 2025',
        summary:
          'Organization, effective prioritization, and time management focused on software engineering productivity.',
        skills: ['Time Management', 'Productivity', 'Organization'],
      },
      {
        id: 'alura-inmersion-ia-gemini',
        title: 'Inmersion IA + Google Gemini',
        issuer: 'Alura',
        issuerKey: 'alura',
        issuedDate: 'Sep 2025',
        credentialId: '1e0d2e68-dd47-40a6-a33c-ebfd03fa7379',
        credentialUrl: 'https://credsverse.com/credentials/1e0d2e68-dd47-40a6-a33c-ebfd03fa7379?preview=1',
        summary: 'AI Immersion Certification | Alura & Google Gemini.',
        skills: ['Google Gemini', 'Artificial Intelligence (AI)', 'Prompt Engineering'],
      },
      {
        id: 'google-gemini-devops',
        title: 'Gemini for DevOps Engineers',
        issuer: 'Google',
        issuerKey: 'google',
        issuedDate: 'Sep 2025',
        credentialId: '18026760',
        credentialUrl: 'https://www.skills.google/public_profiles/529e2335-1c8a-4768-a07b-4982ae2099ea/badges/18026760',
        summary:
          'Google Cloud badge validating skills in integrating generative AI with DevOps workflows, cloud management, and Google Kubernetes Engine (GKE).',
        skills: ['Google Kubernetes Engine (GKE)', 'Cloud Management', 'Gemini', 'DevOps'],
      },
      {
        id: 'mongodb-rag-apps',
        title: 'Building RAG Apps Using MongoDB',
        issuer: 'MongoDB',
        issuerKey: 'mongodb',
        issuedDate: 'May 2025',
        credentialUrl: 'https://www.credly.com/badges/51e4cc1a-a5e2-4b53-b757-a5ed16602e14/linked_in_profile',
        summary:
          'Building Retrieval-Augmented Generation (RAG) applications powered by vector search and MongoDB.',
        skills: ['RAG', 'MongoDB', 'Vector Search'],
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
      {name: 'Spanish', level: 'Native'},
      {name: 'English', level: 'Basic-intermediate (A2–B1)'},
    ],
  },
};
