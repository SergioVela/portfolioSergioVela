import {useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {CertificationsSection} from './components/CertificationsSection';
import {ContactSection} from './components/ContactSection';
import {ExperienceSection} from './components/ExperienceSection';
import {HeroSection} from './components/HeroSection';
import {LinkedInPostsSection} from './components/LinkedInPostsSection';
import {Navbar} from './components/Navbar';
import {ProjectsSection} from './components/ProjectsSection';
import {SkillsSection} from './components/SkillsSection';
import {SpringIntegrationSection} from './components/SpringIntegrationSection';
import {PORTFOLIO_DATA} from './data/portfolioData';
import {portfolioApi} from './services/portfolioApi';
import type {Language, PortfolioDTO, Theme} from './types/portfolio';
import {trackEvent} from './utils/analytics';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem('portafolio-tema');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'dark';
}

export default function App() {
  const [lang, setLang] = useState<Language>('es');
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [portfolio, setPortfolio] = useState<PortfolioDTO>(PORTFOLIO_DATA.es);
  const [activeSection, setActiveSection] = useState<string>('inicio');

  useEffect(() => {
    document.documentElement.lang = lang;
    let cancelled = false;

    setPortfolio(PORTFOLIO_DATA[lang]);
    portfolioApi
      .getPortfolio(lang)
      .then((remoteData) => {
        if (!cancelled && remoteData?.profile) {
          setPortfolio(remoteData);
        }
      })
      .catch(() => {
        // Keep bundled fallback data if API is temporarily unreachable
      });

    return () => {
      cancelled = true;
    };
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('portafolio-tema', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const sectionIds = [
      'inicio',
      'sobre-mi',
      'experiencia',
      'proyectos',
      'habilidades',
      'certificaciones',
      'publicaciones',
      'spring-api',
      'contacto',
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {rootMargin: '-35% 0px -55% 0px'},
    );

    for (const id of sectionIds) {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, []);

  function handleToggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  return (
    <div className="relative min-h-screen">
      <div className="ambient-backdrop pointer-events-none fixed inset-0 -z-20 print:hidden" aria-hidden="true" />

      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--text)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--bg)] print:hidden"
      >
        {lang === 'es' ? 'Saltar al contenido' : 'Skip to content'}
      </a>

      <Navbar lang={lang} activeSection={activeSection} />

      <main id="contenido">
        <HeroSection
          lang={lang}
          theme={theme}
          profile={portfolio.profile}
          highlights={portfolio.highlights}
          onChangeLang={setLang}
          onToggleTheme={handleToggleTheme}
        />

        <AboutSection
          lang={lang}
          profile={portfolio.profile}
          education={portfolio.education}
          languages={portfolio.languages}
        />

        <ExperienceSection lang={lang} experiences={portfolio.experiences} />

        <ProjectsSection lang={lang} projects={portfolio.projects} />

        <SkillsSection lang={lang} skillCategories={portfolio.skillCategories} />

        <CertificationsSection lang={lang} certifications={portfolio.certifications} />

        <LinkedInPostsSection
          lang={lang}
          posts={portfolio.linkedinPosts ?? []}
          linkedinUrl={portfolio.profile.linkedinUrl}
        />

        <SpringIntegrationSection lang={lang} />

        <ContactSection lang={lang} profile={portfolio.profile} />
      </main>

      <footer className="pb-10 pt-2">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)]">
            <p className="m-0">
              © 2026 {portfolio.profile.fullName}
              <span> · </span>
              <a
                href={portfolio.profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('link-github-footer', 'Clic en GitHub (Footer)')}
                className="text-[var(--accent)] hover:underline"
              >
                GitHub
              </a>
              <span> · </span>
              <a
                href={portfolio.profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('link-linkedin-footer', 'Clic en LinkedIn (Footer)')}
                className="text-[var(--accent)] hover:underline"
              >
                LinkedIn
              </a>
            </p>
            <p className="m-0">
              {lang === 'es'
                ? 'Oaxaca de Juárez, México · Contrato REST Angular + Spring Boot'
                : 'Oaxaca de Juárez, Mexico · Angular + Spring Boot REST Contract'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
