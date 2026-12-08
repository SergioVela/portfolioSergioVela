import {useState} from 'react';
import type {
  EducationDTO,
  Language,
  LanguageProficiencyDTO,
  ProfileDTO,
} from '../types/portfolio';
import {SpotlightCard} from './SpotlightCard';

interface AboutSectionProps {
  lang: Language;
  profile: ProfileDTO;
  education: EducationDTO;
  languages: LanguageProficiencyDTO[];
}

export function AboutSection({lang, profile, education, languages}: AboutSectionProps) {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <section id="sobre-mi" className="py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-8 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
          {lang === 'es' ? 'Sobre mí' : 'About'}
        </h2>

        <div className="grid gap-4 md:grid-cols-6">
          <SpotlightCard className="p-6 sm:p-7 md:col-span-6 lg:col-span-4 lg:row-span-2">
            {!logoFailed && (
              <div className="mb-5 flex items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#070a12] print:bg-[#0f172a] print:[print-color-adjust:exact]">
                <img
                  src="/assets/aistudio/Logotipo_futurista_SFVC_de_ingenier_a_de_software_0e4c9323.png"
                  alt="Logo SFVC Software Engineer — Sergio Francisco Velasco Cruz"
                  width={1536}
                  height={1024}
                  loading="lazy"
                  onError={() => setLogoFailed(true)}
                  className="block max-h-52 w-full object-contain print:max-h-36"
                />
              </div>
            )}
            <h3 className="mb-4 text-xl font-semibold text-[var(--text)]">
              {lang === 'es' ? 'Perfil profesional' : 'Professional profile'}
            </h3>
            <p className="mb-4 text-base leading-relaxed text-[var(--text)] sm:text-lg">{profile.aboutLead}</p>
            <p className="m-0 text-sm leading-relaxed text-[var(--muted)] sm:text-base">{profile.aboutBody}</p>
          </SpotlightCard>

          <SpotlightCard className="p-5 sm:p-6 md:col-span-3 lg:col-span-2">
            <p className="mb-2 font-mono text-xs font-medium text-[var(--accent)]">
              {lang === 'es' ? 'Educación' : 'Education'}
            </p>
            <h3 className="mb-1 text-base font-semibold text-[var(--text)]">{education.degree}</h3>
            <p className="mb-2 text-sm text-[var(--muted)]">{education.specialty}</p>
            <p className="mb-3 text-sm font-medium text-[var(--text)]">
              {education.institution} · <span className="tabular-nums">{education.graduationYear}</span>
            </p>
            <p className="m-0 border-t border-[var(--border)] pt-3 text-xs leading-relaxed text-[var(--muted)]">
              {education.recognition}
            </p>
          </SpotlightCard>

          <SpotlightCard className="p-5 sm:p-6 md:col-span-3 lg:col-span-2">
            <p className="mb-2 font-mono text-xs font-medium text-[var(--mint)]">
              {lang === 'es' ? 'Idiomas y contacto' : 'Languages & location'}
            </p>
            <div className="space-y-2 border-b border-[var(--border)] pb-3">
              {languages.map((item) => (
                <div key={item.name} className="flex items-baseline justify-between gap-4 text-sm">
                  <span className="font-medium text-[var(--text)]">{item.name}</span>
                  <span className="text-[var(--muted)]">{item.level}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 mb-0 text-xs text-[var(--muted)]">
              {profile.location} · {profile.phone}
            </p>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
