import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SpotlightDirective } from './directives/spotlight.directive';
import { CertificationDTO, ContactRequestDTO, Language, ProjectDTO } from './models/portfolio.model';
import { AnalyticsService } from './services/analytics.service';
import { PortfolioService } from './services/portfolio.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, SpotlightDirective],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  private readonly portfolioService = inject(PortfolioService);
  private readonly analyticsService = inject(AnalyticsService);

  readonly lang = signal<Language>('es');
  readonly isDark = signal<boolean>(true);
  readonly portfolio = this.portfolioService.portfolio;
  readonly totalVisits = this.analyticsService.totalVisits;
  readonly projectFilter = signal<string>('all');
  readonly skillFilter = signal<string>('all');
  readonly certificationFilter = signal<string>('all');
  readonly activeCodeTab = signal<'spring' | 'sql'>('spring');
  readonly selectedProject = signal<ProjectDTO | null>(null);
  readonly mobileMenuOpen = signal<boolean>(false);
  readonly copiedEmail = signal<boolean>(false);
  readonly failedProjectImages = signal<Record<string, boolean>>({});
  private copyTimer?: ReturnType<typeof setTimeout>;

  readonly projectCategories = computed(() => {
    const projects = this.portfolio()?.projects ?? [];
    const currentLang = this.lang();
    const labelMap: Record<string, { es: string; en: string }> = {
      banking: { es: 'Core Bancario', en: 'Core Banking' },
      cloud: { es: 'Cloud & AWS', en: 'Cloud & AWS' },
      fullstack: { es: 'Angular + Spring', en: 'Angular + Spring' },
      mobile: { es: 'Móvil / Android', en: 'Mobile / Android' },
      ai: { es: 'IA & RAG', en: 'AI & RAG' },
      personal: { es: 'Personales', en: 'Personal' },
    };

    const seen = new Set<string>();
    const categories: Array<{ id: string; label: string }> = [];

    for (const project of projects) {
      if (!project.category || seen.has(project.category)) continue;
      seen.add(project.category);
      const mapped = labelMap[project.category];
      categories.push({
        id: project.category,
        label: mapped ? mapped[currentLang] : project.categoryLabel,
      });
    }

    return categories;
  });

  readonly filteredProjects = computed(() => {
    const data = this.portfolio();
    const filter = this.projectFilter();
    if (filter === 'all') return data.projects;
    return data.projects.filter((project) => project.category === filter);
  });

  markProjectImageFailed(projectId: string): void {
    this.failedProjectImages.update((prev) => ({ ...prev, [projectId]: true }));
  }

  readonly filteredSkills = computed(() => {
    const data = this.portfolio();
    const filter = this.skillFilter();
    if (filter === 'all') return data.skillCategories;
    return data.skillCategories.filter((cat) => cat.id === filter);
  });

  readonly certificationIssuers = computed(() => {
    const certs: CertificationDTO[] = this.portfolio()?.certifications ?? [];
    return Array.from(new Set(certs.map((cert) => cert.issuer)));
  });

  readonly filteredCertifications = computed(() => {
    const certs: CertificationDTO[] = this.portfolio()?.certifications ?? [];
    const filter = this.certificationFilter();
    if (filter === 'all') return certs;
    return certs.filter((cert) => cert.issuer === filter);
  });

  contactForm: ContactRequestDTO = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };
  submitting = signal<boolean>(false);
  contactReceipt = signal<string | null>(null);
  contactError = signal<string | null>(null);

  ngOnInit(): void {
    try {
      const savedTheme = localStorage.getItem('portafolio-tema');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        const dark = savedTheme === 'dark';
        this.isDark.set(dark);
        document.documentElement.classList.toggle('dark', dark);
      }
    } catch {
      // Ignore storage errors
    }
    this.loadLanguage('es');
    this.analyticsService.initGoatCounter();
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.selectedProject()) {
      this.selectedProject.set(null);
    }
  }

  loadLanguage(nextLang: Language): void {
    this.lang.set(nextLang);
    document.documentElement.lang = nextLang;
    this.portfolioService.loadPortfolio(nextLang).subscribe();
  }

  toggleTheme(): void {
    const next = !this.isDark();
    this.isDark.set(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('portafolio-tema', next ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }

  trackEvent(eventName: string, title?: string): void {
    this.analyticsService.trackEvent(eventName, title);
  }

  async copyEmail(email: string): Promise<void> {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      this.copiedEmail.set(true);
      this.trackEvent('contact-email-copy', 'Correo copiado (1 clic)');
      if (this.copyTimer) clearTimeout(this.copyTimer);
      this.copyTimer = setTimeout(() => this.copiedEmail.set(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  }

  submitContact(): void {
    const trimmedName = this.contactForm.name.trim();
    const trimmedEmail = this.contactForm.email.trim();
    const trimmedSubject = this.contactForm.subject.trim();
    const trimmedMessage = this.contactForm.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || trimmedMessage.length < 8) {
      this.contactError.set(
        this.lang() === 'es'
          ? 'Completa todos los campos (el mensaje debe tener al menos 8 caracteres).'
          : 'Please complete all fields (message must be at least 8 characters).'
      );
      return;
    }

    if (!this.portfolioService.canSendDirectly()) {
      const data = this.portfolio();
      const subject = encodeURIComponent(trimmedSubject);
      const body = encodeURIComponent(
        `Nombre: ${trimmedName}\nCorreo: ${trimmedEmail}\n\n${trimmedMessage}`
      );
      this.trackEvent('contact-form-mailto', 'Formulario abierto en cliente de correo');
      window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
      this.contactReceipt.set(
        this.lang() === 'es'
          ? 'Se abrió tu aplicación de correo para enviar el mensaje.'
          : 'Your email client was opened to send the message.'
      );
      return;
    }

    this.submitting.set(true);
    this.contactReceipt.set(null);
    this.contactError.set(null);

    this.portfolioService
      .sendContact({
        name: trimmedName,
        email: trimmedEmail,
        subject: trimmedSubject,
        message: trimmedMessage,
      })
      .subscribe({
        next: () => {
          this.trackEvent('contact-form-submitted', 'Formulario de contacto enviado');
          this.contactReceipt.set(
            this.lang() === 'es'
              ? '¡Mensaje enviado correctamente! Te responderé pronto.'
              : 'Message sent successfully! I will get back to you soon.'
          );
          this.contactForm = { name: '', email: '', subject: '', message: '' };
          this.submitting.set(false);
        },
        error: () => {
          this.contactError.set(
            this.lang() === 'es'
              ? 'No fue posible enviar el mensaje. Intenta de nuevo o escríbeme directo a velacruz.852@gmail.com.'
              : 'Unable to send message. Please try again or email velacruz.852@gmail.com directly.'
          );
          this.submitting.set(false);
        },
      });
  }
}
