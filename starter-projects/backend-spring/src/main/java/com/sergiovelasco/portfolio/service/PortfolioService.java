package com.sergiovelasco.portfolio.service;

import com.sergiovelasco.portfolio.dto.PortfolioDTOs.*;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.CopyOnWriteArrayList;

@Service
public class PortfolioService {

    public record StoredContact(String id, ContactRequestDTO payload, Instant receivedAt) {}

    private final List<StoredContact> inbox = new CopyOnWriteArrayList<>();

    public PortfolioDTO findByLanguage(String lang) {
        boolean isEn = "en".equalsIgnoreCase(lang);
        return isEn ? buildEnglishPortfolio() : buildSpanishPortfolio();
    }

    public ContactResponseDTO saveContactMessage(ContactRequestDTO request) {
        String id = UUID.randomUUID().toString();
        Instant now = Instant.now();
        inbox.add(new StoredContact(id, request, now));
        return new ContactResponseDTO(
                id,
                "RECEIVED",
                now.toString(),
                "Mensaje recibido correctamente en Spring Boot API."
        );
    }

    public List<StoredContact> listMessages() {
        return new ArrayList<>(inbox);
    }

    private PortfolioDTO buildSpanishPortfolio() {
        return new PortfolioDTO(
                "es",
                "1.0",
                new ProfileDTO(
                        "Sergio Francisco Velasco Cruz",
                        "Sergio",
                        "Velasco",
                        "Desarrollador Full-Stack · Analista Programador",
                        "Java · Spring Boot · SQL · Angular · Android",
                        "Oaxaca de Juárez, Oaxaca, México",
                        "Disponible para vacantes y proyectos",
                        "(+52) 221 258 43 61",
                        "velacruz.852@gmail.com",
                        "https://linkedin.com/in/sergio-vela",
                        "linkedin.com/in/sergio-vela",
                        "https://github.com/SergioVela",
                        "github.com/SergioVela",
                        "Desarrollador Full-Stack e Ingeniero en Sistemas Computacionales con más de 5 años en el sector financiero (SOFIPO, microfinanzas y core bancario). Especialista en Java/Spring Boot, SQL y AWS, con experiencia en migración cloud, CI/CD con Docker, multimoneda y reportes regulatorios para México y Centroamérica.",
                        "Egresado de Ingeniería en Sistemas Computacionales en el Tecnológico Nacional de México (TecNM, Campus Oaxaca, 2019), con más de cinco años construyendo y manteniendo sistemas críticos en el sector financiero.",
                        "He liderado técnicamente equipos de desarrollo en SOFIPA CORPORATION, participado en la migración completa de servicios on-premise hacia AWS y desarrollado mejoras sobre SAFI core bancario para instituciones de México y Honduras."
                ),
                List.of(
                        new HighlightMetric("5+ años", "Sector financiero", "SOFIPO, microfinanzas y core bancario SAFI"),
                        new HighlightMetric("AWS + Docker", "Migración y CI/CD", "ECR, CodeBuild, CodeCommit, S3 y RDS"),
                        new HighlightMetric("México y C.A.", "Multimoneda y regulatorios", "Reportes Excel/PDF y SQL para Honduras y México"),
                        new HighlightMetric("2 años", "Liderazgo técnico", "KPIs, objetivos Q, ITIL y reducción de tickets")
                ),
                List.of(
                        new ExperienceDTO(
                                "efisys",
                                "Analista Programador",
                                "EFISYS (Desarrollos Orientados a Eficiencia, S.A. de C.V.)",
                                "Fábrica de software para instituciones financieras",
                                "Feb 2026 – Oct 2026",
                                "Híbrido",
                                List.of(
                                        "Desarrollo de mejoras, ajustes, cartas y reportes regulatorios en SAFI, core bancario para instituciones financieras nacionales y de Centroamérica.",
                                        "Implementación de multimoneda para una institución financiera de Honduras: validación de tipos de cambio, moneda base y dólares en reportes Excel/PDF, procedimientos almacenados SQL y Java.",
                                        "Controles de cambios en módulos de crédito (alta de garantías hipotecarias y pólizas de seguro) y registro de clientes, con Java, JSP, JavaScript y SQL.",
                                        "Replicación de correcciones entre ambientes de distintos clientes y trabajo bajo Scrum."
                                ),
                                List.of("Java", "SQL Stored Procedures", "JSP", "JavaScript", "Excel/PDF", "Scrum")
                        ),
                        new ExperienceDTO(
                                "sofipa",
                                "Analista de Sistemas",
                                "SOFIPA CORPORATION",
                                "Servicios financieros (SOFIPO)",
                                "Sep 2021 – Ene 2026",
                                "Tiempo completo",
                                List.of(
                                        "Funciones de desarrollador líder durante los últimos 2 años, participando en seguimiento de KPIs y objetivos trimestrales (Q).",
                                        "Migración de servicios on-premise a AWS (ECR, CodeBuild, CodeCommit, S3, RDS).",
                                        "Desarrollo interno del sistema de onboarding de clientes con CI/CD y Docker.",
                                        "Atención de tickets bajo ITIL/SLA con proveedores externos (SMS, Buró de Crédito, Círculo de Crédito).",
                                        "Microservicios con Java Spring Boot y NestJS, front-end en Angular y apps Android online-offline (SQLite, Retrofit, Bluetooth)."
                                ),
                                List.of("Java Spring Boot", "Angular", "NestJS", "AWS", "Docker", "Android", "ITIL / SLA")
                        ),
                        new ExperienceDTO(
                                "nexus",
                                "Auxiliar de Soporte",
                                "Nexus (informática y seguridad)",
                                null,
                                "May 2021 – Sep 2021",
                                "Presencial",
                                List.of("Instalación y configuración de redes y sistemas de videovigilancia."),
                                List.of("Redes", "Videovigilancia", "Soporte técnico")
                        ),
                        new ExperienceDTO(
                                "fiscalia",
                                "Desarrollador Full-Stack (Prácticas profesionales)",
                                "Fiscalía General del Estado de Oaxaca",
                                null,
                                "Feb 2020 – Sep 2020",
                                "Prácticas profesionales",
                                List.of("Desarrollo de sistema web y aplicación Android para gestión de personal de Recursos Humanos."),
                                List.of("Web Full-Stack", "Android (Java)", "SQL")
                        )
                ),
                List.of(
                        new ProjectDTO(
                                "safi-multimoneda",
                                "banking",
                                "Core Bancario y SQL",
                                "EFISYS · 2026",
                                "Multimoneda y Reportes Regulatorios en SAFI",
                                "Instituciones financieras de México y Honduras",
                                "Lógica multimoneda (moneda base y USD) con validación de tipos de cambio, reportes Excel/PDF y módulos de crédito.",
                                "Procedimientos almacenados SQL de alto rendimiento conectados a capa Java y vistas JSP.",
                                List.of(
                                        "Validación de tipo de cambio y conversión moneda base / USD",
                                        "Reportes regulatorios Excel y PDF",
                                        "Garantías hipotecarias, pólizas y scripts multi-cliente"
                                ),
                                List.of("Java", "SQL", "Stored Procedures", "JSP", "JavaScript"),
                                null,
                                null,
                                null,
                                null
                        ),
                        new ProjectDTO(
                                "aws-onboarding",
                                "cloud",
                                "Cloud y Microservicios",
                                "SOFIPA · 2021 – 2026",
                                "Migración Cloud AWS y Sistema Interno de Onboarding",
                                "Modernización de infraestructura y sustitución de proveedor externo",
                                "Migración de servicios on-premise a AWS y desarrollo interno de onboarding con Docker y CI/CD.",
                                "Contenedores en ECR/CodeBuild/CodeCommit con almacenamiento en S3 y RDS.",
                                List.of(
                                        "Migración completa a AWS (ECR, CodeBuild, CodeCommit, S3, RDS)",
                                        "Integración con API SMS, Buró de Crédito y Círculo de Crédito"
                                ),
                                List.of("AWS", "Docker", "CI/CD", "Spring Boot", "NestJS"),
                                null,
                                null,
                                null,
                                null
                        ),
                        new ProjectDTO(
                                "angular-android-ecosystem",
                                "fullstack",
                                "Angular + Android + Spring",
                                "SOFIPA · 2021 – 2026",
                                "Ecosistema Microservicios Spring Boot, Web Angular y App Android Offline",
                                "Operación financiera híbrida web y en campo",
                                "Microservicios REST en Spring Boot y NestJS conectados a Angular y apps Android con SQLite, Retrofit y Bluetooth.",
                                "Arquitectura MVP en Android sincronizada con microservicios Spring Boot.",
                                List.of(
                                        "Microservicios REST en Java Spring Boot y NestJS",
                                        "Front-end en Angular + TypeScript",
                                        "App Android online-offline con SQLite, Retrofit y Bluetooth"
                                ),
                                List.of("Java", "Spring Boot", "Angular", "TypeScript", "Android", "SQLite"),
                                null,
                                null,
                                null,
                                null
                        )
                ),
                List.of(
                        new SkillCategoryDTO("backend", "Back-end", List.of("Java", "Spring Boot", "Hibernate", "Maven", "Lombok", "NestJS", "PHP", "Laravel", "APIs REST", "Microservicios")),
                        new SkillCategoryDTO("frontend", "Front-end", List.of("Angular", "TypeScript", "JavaScript", "JSP", "Vue", "HTML", "CSS", "Bootstrap", "jQuery")),
                        new SkillCategoryDTO("mobile", "Móvil", List.of("Android (Java)", "Retrofit", "Volley", "SQLite", "Capacitor", "Bluetooth", "Arquitectura MVP")),
                        new SkillCategoryDTO("databases", "Bases de datos", List.of("MySQL", "MongoDB", "SQL (procedimientos almacenados)", "Funciones SQL", "Reportes")),
                        new SkillCategoryDTO("cloud", "Cloud y DevOps", List.of("AWS (S3, ECR, CodeBuild, CodeCommit, RDS)", "Docker", "CI/CD", "Git", "GitFlow", "GitHub", "GitLab", "Postman")),
                        new SkillCategoryDTO("methodologies", "Metodologías", List.of("ITIL", "Scrum", "Seguimiento de SLA", "Control de cambios"))
                ),
                List.of(
                        new CertificationDTO("mongodb-ai-resilient", "AI and Innovation: How MongoDB Enables a Resilient AI Strategy", "MongoDB", "mongodb", "Jun 2026", null, "https://www.credly.com/badges/760114dc-882d-4ab0-8703-029acaa1855f/linked_in_profile", "Valida conocimientos sobre arquitecturas de datos escalables y resilientes para IA utilizando sistemas de bases de datos modernos.", List.of("Inteligencia Artificial (IA)", "Gestión de datos", "MongoDB")),
                        new CertificationDTO("google-genai-beyond-chatbot", "Gen AI: Beyond the Chatbot", "Google", "google", "Dic 2025", "21254455", "https://www.skills.google/public_profiles/529e2335-1c8a-4768-a07b-4982ae2099ea/badges/21254455", "Aplicación de IA generativa más allá de interfaces conversacionales en flujos, automatización e ingeniería de software.", List.of("Generative AI", "Google Cloud", "Arquitectura IA")),
                        new CertificationDTO("google-serverless-firebase", "Develop Serverless Apps with Firebase", "Google", "google", "Nov 2025", "529e2335-1c8a-4768-a07b-4982ae2099ea", "https://www.skills.google/public_profiles/529e2335-1c8a-4768-a07b-4982ae2099ea/badges/19990162", "Insignia técnica de Google Cloud enfocada en aplicaciones serverless y persistencia en tiempo real con Firebase.", List.of("Serverless", "Firebase", "Google Cloud")),
                        new CertificationDTO("google-serverless-cloud-run", "Develop Serverless Applications on Cloud Run", "Google", "google", "Oct 2025", "020662f0-4d0d-4882-8724-ac11de856ff9", "https://www.skills.google/public_profiles/529e2335-1c8a-4768-a07b-4982ae2099ea/badges/19460285", "Construcción de contenedores, despliegues públicos y privados, seguridad con IAM Service Accounts y arquitectura de microservicios.", List.of("Docker", "Cloud Build", "Cloud Run", "Microservicios")),
                        new CertificationDTO("santander-time-management", "Aprenda a gestionar su tiempo", "Santander Open Academy", "santander", "Oct 2025", null, null, "Organización, priorización efectiva y gestión del tiempo enfocada en productividad en proyectos de software.", List.of("Gestión del tiempo", "Productividad", "Organización")),
                        new CertificationDTO("alura-inmersion-ia-gemini", "Inmersion IA + Google Gemini", "Alura", "alura", "Sep 2025", "1e0d2e68-dd47-40a6-a33c-ebfd03fa7379", "https://credsverse.com/credentials/1e0d2e68-dd47-40a6-a33c-ebfd03fa7379?preview=1", "Certificación Inmersión IA | Alura + Google Gemini.", List.of("Google Gemini", "Inteligencia Artificial (IA)", "Prompt Engineering")),
                        new CertificationDTO("google-gemini-devops", "Gemini for DevOps Engineers", "Google", "google", "Sep 2025", "18026760", "https://www.skills.google/public_profiles/529e2335-1c8a-4768-a07b-4982ae2099ea/badges/18026760", "Insignia enfocada en la integración de IA generativa con flujos DevOps, gestión cloud y Google Kubernetes Engine (GKE).", List.of("Google Kubernetes Engine (GKE)", "Cloud Management", "Gemini", "DevOps")),
                        new CertificationDTO("mongodb-rag-apps", "Building RAG Apps Using MongoDB", "MongoDB", "mongodb", "May 2025", null, "https://www.credly.com/badges/51e4cc1a-a5e2-4b53-b757-a5ed16602e14/linked_in_profile", "Desarrollo de aplicaciones de generación aumentada por recuperación (RAG) utilizando búsqueda vectorial y MongoDB.", List.of("RAG", "MongoDB", "Vector Search"))
                ),
                List.of(
                        new LinkedInPostDTO(
                                "linkedin-ugc-7369018909812772866",
                                "Certificación Gemini for DevOps Engineers — Google Cloud",
                                "Google Cloud & IA",
                                "Sergio Francisco Velasco Cruz",
                                "3 sep 2025",
                                "Obtención de la insignia Gemini for DevOps Engineers de Google Cloud, validando el uso de IA generativa para automatizar despliegues, optimizar infraestructura y agilizar la atención de incidencias.",
                                List.of(
                                        "https://media.licdn.com/dms/image/v2/D5622AQHx_VmDYcjHPQ/feedshare-shrink_480/B56ZkQDph4G0AY-/0/1756911016490?e=2147483647&v=beta&t=DBlc8t0idafq0NeGMY719FP33wjdTs5wLPTGyGH2teo"
                                ),
                                "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7369018909812772866",
                                "https://www.linkedin.com/feed/update/urn:li:ugcPost:7369018909812772866/",
                                860
                        ),
                        new LinkedInPostDTO(
                                "linkedin-ugc-7374118327847358464",
                                "Google Dev News: IA Generativa y tendencias de desarrollo",
                                "Eventos Tech",
                                "Sergio Francisco Velasco Cruz",
                                "17 sep 2025",
                                "Participación en sesión de Google for Developers sobre tendencias actuales en desarrollo de software, inteligencia artificial generativa y evolución de herramientas modernas de ingeniería.",
                                List.of(
                                        "https://media.licdn.com/dms/image/v2/D5622AQE5Nu5v7p4Bzw/feedshare-image-high-res/B56ZlYhaXsG0Ao-/0/1758126808785?e=2147483647&v=beta&t=Xk_mL2gIGCmBKw2B6jWnF87j7lOknepHw1n-m1LdQNg",
                                        "https://media.licdn.com/dms/image/v2/D5622AQGWrNaKwdtaNg/feedshare-image-high-res/B56ZlYhaYEJ4Ao-/0/1758126805625?e=2147483647&v=beta&t=916d-q00KQAi9Cme_UtGPXebojXoWcwl0hXBj4SLZsU",
                                        "https://media.licdn.com/dms/image/v2/D5622AQE1Wf6BJ86EBw/feedshare-image-high-res/B56ZlYhaWrG0Aw-/0/1758126805060?e=2147483647&v=beta&t=8TjyJ7OA48IZ8MUXoHwNaNGRP6OabHpuBnLHNvaywTk",
                                        "https://media.licdn.com/dms/image/v2/D5622AQG70JIetOi6tw/feedshare-image-high-res/B56ZlYhaX0KMAs-/0/1758126803674?e=2147483647&v=beta&t=cco-Ug0ou0xCRrWp7SLxM8aXarbACMfwjr3T9E8GFKs"
                                ),
                                "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7374118327847358464",
                                "https://www.linkedin.com/feed/update/urn:li:ugcPost:7374118327847358464/",
                                899
                        ),
                        new LinkedInPostDTO(
                                "linkedin-ugc-7376076602973048833",
                                "Reconocimiento a la innovación — SOFIPA CORPORATION",
                                "SOFIPA",
                                "SOFIPA CORPORATION",
                                "23 sep 2025",
                                "Mención oficial de SOFIPA CORPORATION destacando la actualización tecnológica de Sergio Velasco en Google Dev News sobre IA generativa y transformación digital.",
                                List.of(
                                        "https://media.licdn.com/dms/image/v2/D5622AQE5Nu5v7p4Bzw/feedshare-image-high-res/B56ZlYhaXsG0Ao-/0/1758126808785?e=2147483647&v=beta&t=Xk_mL2gIGCmBKw2B6jWnF87j7lOknepHw1n-m1LdQNg",
                                        "https://media.licdn.com/dms/image/v2/D5622AQGWrNaKwdtaNg/feedshare-image-high-res/B56ZlYhaYEJ4Ao-/0/1758126805625?e=2147483647&v=beta&t=916d-q00KQAi9Cme_UtGPXebojXoWcwl0hXBj4SLZsU",
                                        "https://media.licdn.com/dms/image/v2/D5622AQE1Wf6BJ86EBw/feedshare-image-high-res/B56ZlYhaWrG0Aw-/0/1758126805060?e=2147483647&v=beta&t=8TjyJ7OA48IZ8MUXoHwNaNGRP6OabHpuBnLHNvaywTk",
                                        "https://media.licdn.com/dms/image/v2/D5622AQG70JIetOi6tw/feedshare-image-high-res/B56ZlYhaX0KMAs-/0/1758126803674?e=2147483647&v=beta&t=cco-Ug0ou0xCRrWp7SLxM8aXarbACMfwjr3T9E8GFKs"
                                ),
                                "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7376076602973048833",
                                "https://www.linkedin.com/feed/update/urn:li:ugcPost:7376076602973048833/",
                                1429
                        ),
                        new LinkedInPostDTO(
                                "linkedin-ugc-7493834481926078464",
                                "AWS Summit 2026: Amazon Bedrock, Kiro, FinOps y Agentes de IA",
                                "Eventos Tech",
                                "Sergio Francisco Velasco Cruz",
                                "14 ago 2026",
                                "Reflexiones tras asistir al AWS Summit México 2026 sobre agentes con Amazon Bedrock, desarrollo asistido con Kiro, observabilidad con Postman, Datadog y Grafana, y gestión estratégica FinOps.",
                                List.of(
                                        "https://media.licdn.com/dms/image/v2/D5622AQGtEDgZ4rFNNw/feedshare-shrink_800/B56Z_9ysg3KYAc-/0/1786669354673?e=2147483647&v=beta&t=xblwHt27txCnr1ogAahMIv6pW28d6yU28Ni2v8QUWSQ",
                                        "https://media.licdn.com/dms/image/v2/D5622AQFJpiDC_H0DaA/feedshare-image-high-res/B56Z_9yuWEHMAU-/0/1786669365925?e=2147483647&v=beta&t=WnAOUpUkUnDw_5tqGdIE30HaII7WdzyZmj63rzlJLxc",
                                        "https://media.licdn.com/dms/image/v2/D5622AQGYHvolxB4MMg/feedshare-image-high-res/B56Z_9yuvRGQAU-/0/1786669368076?e=2147483647&v=beta&t=YpnTG0LAACncz5cTm6CdT1ooaa8_qwYOUQ3FDBpe4jA",
                                        "https://media.licdn.com/dms/image/v2/D5622AQFqj0hJoaDKhQ/feedshare-image-high-res/B56Z_9ytKwKYAY-/0/1786669360833?e=2147483647&v=beta&t=AaMcQMG8WYFnnYqSIyn3GwCroksuMwdDHzglxZ3qSck",
                                        "https://media.licdn.com/dms/image/v2/D5622AQH_kdsh2NtwRg/feedshare-image-high-res/B56Z_9ytOcKkAc-/0/1786669356325?e=2147483647&v=beta&t=1NwpXsz-Dnp5t5U5Lw9QlEH_n6x1nvU8SwhoIrI4jdY"
                                ),
                                "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7493834481926078464",
                                "https://www.linkedin.com/feed/update/urn:li:ugcPost:7493834481926078464/",
                                1655
                        )
                ),
                new EducationDTO(
                        "Ingeniería en Sistemas Computacionales",
                        "Especialidad en Tecnologías Emergentes",
                        "Tecnológico Nacional de México (TecNM), Campus Oaxaca",
                        "2019",
                        "Reconocimiento en la Feria Regional de Innovación y Desarrollo Tecnológico 2019 (proyecto con redes neuronales)."
                ),
                List.of(
                        new LanguageProficiencyDTO("Español", "Nativo"),
                        new LanguageProficiencyDTO("Inglés", "Básico-intermedio (A2–B1)")
                )
        );
    }

    private PortfolioDTO buildEnglishPortfolio() {
        return new PortfolioDTO(
                "en",
                "1.0",
                new ProfileDTO(
                        "Sergio Francisco Velasco Cruz",
                        "Sergio",
                        "Velasco",
                        "Full-Stack Developer · Programmer Analyst",
                        "Java · Spring Boot · SQL · Angular · Android",
                        "Oaxaca de Juárez, Oaxaca, Mexico",
                        "Open to full-time roles and projects",
                        "(+52) 221 258 43 61",
                        "velacruz.852@gmail.com",
                        "https://linkedin.com/in/sergio-vela",
                        "linkedin.com/in/sergio-vela",
                        "https://github.com/SergioVela",
                        "github.com/SergioVela",
                        "Full-Stack Developer and Computer Systems Engineer with 5+ years in the financial sector (SOFIPO, microfinance, and core banking). Specialist in Java/Spring Boot, SQL, and AWS.",
                        "Computer Systems Engineering graduate from Tecnológico Nacional de México (TecNM, Oaxaca Campus, 2019) with 5+ years building mission-critical financial systems.",
                        "Served as technical lead developer at SOFIPA CORPORATION, helped migrate all on-premise services to AWS, and delivered multi-currency enhancements on SAFI core banking."
                ),
                List.of(
                        new HighlightMetric("5+ years", "Financial sector", "SOFIPO, microfinance & SAFI core banking"),
                        new HighlightMetric("AWS + Docker", "Cloud & CI/CD", "ECR, CodeBuild, CodeCommit, S3, and RDS"),
                        new HighlightMetric("Mexico & C.A.", "Multi-currency & regulatory", "Excel/PDF reporting and SQL for Honduras & Mexico"),
                        new HighlightMetric("2 years", "Technical leadership", "KPIs, quarterly OKRs, ITIL & ticket reduction")
                ),
                List.of(
                        new ExperienceDTO(
                                "efisys",
                                "Programmer Analyst",
                                "EFISYS (Desarrollos Orientados a Eficiencia, S.A. de C.V.)",
                                "Software factory for financial institutions",
                                "Feb 2026 – Oct 2026",
                                "Hybrid",
                                List.of(
                                        "Delivered enhancements, letters, and regulatory reports in SAFI core banking for domestic and Central American financial institutions.",
                                        "Implemented multi-currency support for a financial institution in Honduras using SQL stored procedures, Java, and Excel/PDF reporting.",
                                        "Delivered credit module change controls and multi-client environment deployment scripts under Scrum."
                                ),
                                List.of("Java", "SQL Stored Procedures", "JSP", "JavaScript", "Excel/PDF", "Scrum")
                        ),
                        new ExperienceDTO(
                                "sofipa",
                                "Systems Analyst",
                                "SOFIPA CORPORATION",
                                "Financial services (SOFIPO)",
                                "Sep 2021 – Jan 2026",
                                "Full-time",
                                List.of(
                                        "Lead developer during the last 2 years, contributing to KPIs and quarterly objectives.",
                                        "Migrated on-premise services to AWS (ECR, CodeBuild, CodeCommit, S3, RDS).",
                                        "Built internal client onboarding platform using Docker and CI/CD.",
                                        "Developed Java Spring Boot & NestJS microservices, Angular front-ends, and offline-capable Android apps."
                                ),
                                List.of("Java Spring Boot", "Angular", "NestJS", "AWS", "Docker", "Android", "ITIL / SLA")
                        ),
                        new ExperienceDTO(
                                "nexus",
                                "Support Assistant",
                                "Nexus (IT & Security)",
                                null,
                                "May 2021 – Sep 2021",
                                "On-site",
                                List.of("Installation and configuration of networks and video surveillance systems."),
                                List.of("Networking", "CCTV Systems", "Technical Support")
                        ),
                        new ExperienceDTO(
                                "fiscalia",
                                "Full-Stack Developer (Internship)",
                                "Oaxaca State Attorney General’s Office (FGE)",
                                null,
                                "Feb 2020 – Sep 2020",
                                "Internship",
                                List.of("Developed web system and Android app for HR personnel management."),
                                List.of("Full-Stack Web", "Android (Java)", "SQL")
                        )
                ),
                List.of(
                        new ProjectDTO(
                                "safi-multimoneda",
                                "banking",
                                "Core Banking & SQL",
                                "EFISYS · 2026",
                                "Multi-Currency & Regulatory Reporting in SAFI",
                                "Financial institutions in Mexico and Honduras",
                                "Multi-currency engine (base currency & USD) with exchange rate validation and Excel/PDF regulatory reports.",
                                "SQL stored procedures paired with Java services and JSP views.",
                                List.of("Exchange rate validation", "Excel/PDF regulatory reports", "Credit guarantee modules"),
                                List.of("Java", "SQL", "Stored Procedures", "JSP", "JavaScript"),
                                null,
                                null,
                                null,
                                null
                        ),
                        new ProjectDTO(
                                "aws-onboarding",
                                "cloud",
                                "Cloud & Microservices",
                                "SOFIPA · 2021 – 2026",
                                "AWS Cloud Migration & In-House Client Onboarding",
                                "Replacing external vendor & modernizing infrastructure",
                                "Migrated on-premise services to AWS and built internal onboarding with Docker and CI/CD.",
                                "Containerized pipelines using ECR, CodeBuild, CodeCommit, S3, and RDS.",
                                List.of("AWS cloud migration", "SMS API, Buró & Círculo de Crédito integrations"),
                                List.of("AWS", "Docker", "CI/CD", "Spring Boot", "NestJS"),
                                null,
                                null,
                                null,
                                null
                        ),
                        new ProjectDTO(
                                "angular-android-ecosystem",
                                "fullstack",
                                "Angular + Android + Spring",
                                "SOFIPA · 2021 – 2026",
                                "Spring Boot Microservices, Angular Web & Offline Android Suite",
                                "Hybrid back-office and field operations",
                                "REST microservices in Java Spring Boot & NestJS serving Angular web portals and offline Android apps.",
                                "Android MVP architecture with SQLite, Retrofit, and Bluetooth.",
                                List.of("Spring Boot & NestJS REST microservices", "Angular TypeScript front-end", "Offline Android app"),
                                List.of("Java", "Spring Boot", "Angular", "TypeScript", "Android", "SQLite"),
                                null,
                                null,
                                null,
                                null
                        )
                ),
                List.of(
                        new SkillCategoryDTO("backend", "Back-end", List.of("Java", "Spring Boot", "Hibernate", "Maven", "Lombok", "NestJS", "PHP", "Laravel", "REST APIs", "Microservices")),
                        new SkillCategoryDTO("frontend", "Front-end", List.of("Angular", "TypeScript", "JavaScript", "JSP", "Vue", "HTML", "CSS", "Bootstrap", "jQuery")),
                        new SkillCategoryDTO("mobile", "Mobile", List.of("Android (Java)", "Retrofit", "Volley", "SQLite", "Capacitor", "Bluetooth", "MVP Architecture")),
                        new SkillCategoryDTO("databases", "Databases", List.of("MySQL", "MongoDB", "SQL (Stored Procedures)", "SQL Functions", "Reporting")),
                        new SkillCategoryDTO("cloud", "Cloud & DevOps", List.of("AWS (S3, ECR, CodeBuild, CodeCommit, RDS)", "Docker", "CI/CD", "Git", "GitFlow", "GitHub", "GitLab", "Postman")),
                        new SkillCategoryDTO("methodologies", "Methodologies", List.of("ITIL", "Scrum", "SLA Tracking", "Change Control"))
                ),
                List.of(
                        new CertificationDTO("mongodb-ai-resilient", "AI and Innovation: How MongoDB Enables a Resilient AI Strategy", "MongoDB", "mongodb", "Jun 2026", null, "https://www.credly.com/badges/760114dc-882d-4ab0-8703-029acaa1855f/linked_in_profile", "Validates knowledge of scalable and resilient AI data architectures using modern database systems.", List.of("Artificial Intelligence (AI)", "Data Management", "MongoDB")),
                        new CertificationDTO("google-genai-beyond-chatbot", "Gen AI: Beyond the Chatbot", "Google", "google", "Dec 2025", "21254455", "https://www.skills.google/public_profiles/529e2335-1c8a-4768-a07b-4982ae2099ea/badges/21254455", "Applying generative AI models beyond conversational interfaces for workflows, automation, and software engineering.", List.of("Generative AI", "Google Cloud", "AI Architecture")),
                        new CertificationDTO("google-serverless-firebase", "Develop Serverless Apps with Firebase", "Google", "google", "Nov 2025", "529e2335-1c8a-4768-a07b-4982ae2099ea", "https://www.skills.google/public_profiles/529e2335-1c8a-4768-a07b-4982ae2099ea/badges/19990162", "Google Cloud skill badge focused on building serverless applications and real-time persistence with Firebase.", List.of("Serverless", "Firebase", "Google Cloud")),
                        new CertificationDTO("google-serverless-cloud-run", "Develop Serverless Applications on Cloud Run", "Google", "google", "Oct 2025", "020662f0-4d0d-4882-8724-ac11de856ff9", "https://www.skills.google/public_profiles/529e2335-1c8a-4768-a07b-4982ae2099ea/badges/19460285", "Container building, public/private deployments, IAM Service Accounts security, and microservices architecture.", List.of("Docker", "Cloud Build", "Cloud Run", "Microservices")),
                        new CertificationDTO("santander-time-management", "Aprenda a gestionar su tiempo", "Santander Open Academy", "santander", "Oct 2025", null, null, "Organization, effective prioritization, and time management focused on software engineering productivity.", List.of("Time Management", "Productivity", "Organization")),
                        new CertificationDTO("alura-inmersion-ia-gemini", "Inmersion IA + Google Gemini", "Alura", "alura", "Sep 2025", "1e0d2e68-dd47-40a6-a33c-ebfd03fa7379", "https://credsverse.com/credentials/1e0d2e68-dd47-40a6-a33c-ebfd03fa7379?preview=1", "AI Immersion Certification | Alura & Google Gemini.", List.of("Google Gemini", "Artificial Intelligence (AI)", "Prompt Engineering")),
                        new CertificationDTO("google-gemini-devops", "Gemini for DevOps Engineers", "Google", "google", "Sep 2025", "18026760", "https://www.skills.google/public_profiles/529e2335-1c8a-4768-a07b-4982ae2099ea/badges/18026760", "Google Cloud badge validating skills in integrating generative AI with DevOps workflows, cloud management, and Google Kubernetes Engine (GKE).", List.of("Google Kubernetes Engine (GKE)", "Cloud Management", "Gemini", "DevOps")),
                        new CertificationDTO("mongodb-rag-apps", "Building RAG Apps Using MongoDB", "MongoDB", "mongodb", "May 2025", null, "https://www.credly.com/badges/51e4cc1a-a5e2-4b53-b757-a5ed16602e14/linked_in_profile", "Building Retrieval-Augmented Generation (RAG) applications powered by vector search and MongoDB.", List.of("RAG", "MongoDB", "Vector Search"))
                ),
                List.of(
                        new LinkedInPostDTO(
                                "linkedin-ugc-7369018909812772866",
                                "Gemini for DevOps Engineers Certification — Google Cloud",
                                "Google Cloud & AI",
                                "Sergio Francisco Velasco Cruz",
                                "Sep 3, 2025",
                                "Earned the Google Cloud Gemini for DevOps Engineers credential, validating generative AI workflows to automate deployments, optimize cloud infrastructure, and speed up incident resolution.",
                                List.of(
                                        "https://media.licdn.com/dms/image/v2/D5622AQHx_VmDYcjHPQ/feedshare-shrink_480/B56ZkQDph4G0AY-/0/1756911016490?e=2147483647&v=beta&t=DBlc8t0idafq0NeGMY719FP33wjdTs5wLPTGyGH2teo"
                                ),
                                "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7369018909812772866",
                                "https://www.linkedin.com/feed/update/urn:li:ugcPost:7369018909812772866/",
                                860
                        ),
                        new LinkedInPostDTO(
                                "linkedin-ugc-7374118327847358464",
                                "Google Dev News: Generative AI & Developer Trends",
                                "Tech Events",
                                "Sergio Francisco Velasco Cruz",
                                "Sep 17, 2025",
                                "Joined a Google for Developers session exploring current engineering trends, generative AI workflows, and the ongoing evolution of modern software development tools.",
                                List.of(
                                        "https://media.licdn.com/dms/image/v2/D5622AQE5Nu5v7p4Bzw/feedshare-image-high-res/B56ZlYhaXsG0Ao-/0/1758126808785?e=2147483647&v=beta&t=Xk_mL2gIGCmBKw2B6jWnF87j7lOknepHw1n-m1LdQNg",
                                        "https://media.licdn.com/dms/image/v2/D5622AQGWrNaKwdtaNg/feedshare-image-high-res/B56ZlYhaYEJ4Ao-/0/1758126805625?e=2147483647&v=beta&t=916d-q00KQAi9Cme_UtGPXebojXoWcwl0hXBj4SLZsU",
                                        "https://media.licdn.com/dms/image/v2/D5622AQE1Wf6BJ86EBw/feedshare-image-high-res/B56ZlYhaWrG0Aw-/0/1758126805060?e=2147483647&v=beta&t=8TjyJ7OA48IZ8MUXoHwNaNGRP6OabHpuBnLHNvaywTk",
                                        "https://media.licdn.com/dms/image/v2/D5622AQG70JIetOi6tw/feedshare-image-high-res/B56ZlYhaX0KMAs-/0/1758126803674?e=2147483647&v=beta&t=cco-Ug0ou0xCRrWp7SLxM8aXarbACMfwjr3T9E8GFKs"
                                ),
                                "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7374118327847358464",
                                "https://www.linkedin.com/feed/update/urn:li:ugcPost:7374118327847358464/",
                                899
                        ),
                        new LinkedInPostDTO(
                                "linkedin-ugc-7376076602973048833",
                                "Talent & Innovation Spotlight — SOFIPA CORPORATION",
                                "SOFIPA",
                                "SOFIPA CORPORATION",
                                "Sep 23, 2025",
                                "Official SOFIPA CORPORATION feature recognizing Sergio Velasco for staying at the forefront of Generative AI and software engineering during Google Dev News.",
                                List.of(
                                        "https://media.licdn.com/dms/image/v2/D5622AQE5Nu5v7p4Bzw/feedshare-image-high-res/B56ZlYhaXsG0Ao-/0/1758126808785?e=2147483647&v=beta&t=Xk_mL2gIGCmBKw2B6jWnF87j7lOknepHw1n-m1LdQNg",
                                        "https://media.licdn.com/dms/image/v2/D5622AQGWrNaKwdtaNg/feedshare-image-high-res/B56ZlYhaYEJ4Ao-/0/1758126805625?e=2147483647&v=beta&t=916d-q00KQAi9Cme_UtGPXebojXoWcwl0hXBj4SLZsU",
                                        "https://media.licdn.com/dms/image/v2/D5622AQE1Wf6BJ86EBw/feedshare-image-high-res/B56ZlYhaWrG0Aw-/0/1758126805060?e=2147483647&v=beta&t=8TjyJ7OA48IZ8MUXoHwNaNGRP6OabHpuBnLHNvaywTk",
                                        "https://media.licdn.com/dms/image/v2/D5622AQG70JIetOi6tw/feedshare-image-high-res/B56ZlYhaX0KMAs-/0/1758126803674?e=2147483647&v=beta&t=cco-Ug0ou0xCRrWp7SLxM8aXarbACMfwjr3T9E8GFKs"
                                ),
                                "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7376076602973048833",
                                "https://www.linkedin.com/feed/update/urn:li:ugcPost:7376076602973048833/",
                                1429
                        ),
                        new LinkedInPostDTO(
                                "linkedin-ugc-7493834481926078464",
                                "AWS Summit 2026: Amazon Bedrock, Kiro, FinOps & AI Agents",
                                "Tech Events",
                                "Sergio Francisco Velasco Cruz",
                                "Aug 14, 2026",
                                "Takeaways from AWS Summit Mexico 2026 on agentic AI with Amazon Bedrock, spec-driven development with Kiro, observability across Postman, Datadog & Grafana, and Cloud FinOps strategy.",
                                List.of(
                                        "https://media.licdn.com/dms/image/v2/D5622AQGtEDgZ4rFNNw/feedshare-shrink_800/B56Z_9ysg3KYAc-/0/1786669354673?e=2147483647&v=beta&t=xblwHt27txCnr1ogAahMIv6pW28d6yU28Ni2v8QUWSQ",
                                        "https://media.licdn.com/dms/image/v2/D5622AQFJpiDC_H0DaA/feedshare-image-high-res/B56Z_9yuWEHMAU-/0/1786669365925?e=2147483647&v=beta&t=WnAOUpUkUnDw_5tqGdIE30HaII7WdzyZmj63rzlJLxc",
                                        "https://media.licdn.com/dms/image/v2/D5622AQGYHvolxB4MMg/feedshare-image-high-res/B56Z_9yuvRGQAU-/0/1786669368076?e=2147483647&v=beta&t=YpnTG0LAACncz5cTm6CdT1ooaa8_qwYOUQ3FDBpe4jA",
                                        "https://media.licdn.com/dms/image/v2/D5622AQFqj0hJoaDKhQ/feedshare-image-high-res/B56Z_9ytKwKYAY-/0/1786669360833?e=2147483647&v=beta&t=AaMcQMG8WYFnnYqSIyn3GwCroksuMwdDHzglxZ3qSck",
                                        "https://media.licdn.com/dms/image/v2/D5622AQH_kdsh2NtwRg/feedshare-image-high-res/B56Z_9ytOcKkAc-/0/1786669356325?e=2147483647&v=beta&t=1NwpXsz-Dnp5t5U5Lw9QlEH_n6x1nvU8SwhoIrI4jdY"
                                ),
                                "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7493834481926078464",
                                "https://www.linkedin.com/feed/update/urn:li:ugcPost:7493834481926078464/",
                                1655
                        )
                ),
                new EducationDTO(
                        "B.S. in Computer Systems Engineering",
                        "Major in Emerging Technologies",
                        "Tecnológico Nacional de México (TecNM), Oaxaca Campus",
                        "2019",
                        "Recognition at the 2019 Regional Fair of Innovation and Technological Development (neural networks project)."
                ),
                List.of(
                        new LanguageProficiencyDTO("Spanish", "Native"),
                        new LanguageProficiencyDTO("English", "Basic-intermediate (A2–B1)")
                )
        );
    }
}
