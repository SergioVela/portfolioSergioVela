import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SpotlightDirective } from './directives/spotlight.directive';
import { ContactRequestDTO, Language } from './models/portfolio.model';
import { PortfolioService } from './services/portfolio.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, SpotlightDirective],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  private readonly portfolioService = inject(PortfolioService);

  readonly lang = signal<Language>('es');
  readonly isDark = signal<boolean>(true);
  readonly portfolio = this.portfolioService.portfolio;
  readonly projectFilter = signal<string>('all');
  readonly skillFilter = signal<string>('all');
  readonly activeCodeTab = signal<'spring' | 'sql'>('spring');

  readonly filteredProjects = computed(() => {
    const data = this.portfolio();
    const filter = this.projectFilter();
    if (filter === 'all') return data.projects;
    return data.projects.filter((project) => project.category === filter);
  });

  readonly filteredSkills = computed(() => {
    const data = this.portfolio();
    const filter = this.skillFilter();
    if (filter === 'all') return data.skillCategories;
    return data.skillCategories.filter((cat) => cat.id === filter);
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

  submitContact(): void {
    if (!this.portfolioService.hasBackendUrl()) {
      const data = this.portfolio();
      const subject = encodeURIComponent(this.contactForm.subject || 'Contacto desde portafolio');
      const body = encodeURIComponent(
        `Nombre: ${this.contactForm.name}\nCorreo: ${this.contactForm.email}\n\n${this.contactForm.message}`
      );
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

    this.portfolioService.sendContact(this.contactForm).subscribe({
      next: (res) => {
        this.contactReceipt.set(`${res.status} · ${res.message}`);
        this.contactForm = { name: '', email: '', subject: '', message: '' };
        this.submitting.set(false);
      },
      error: () => {
        this.contactError.set(
          this.lang() === 'es'
            ? 'No fue posible conectar con el servidor Spring Boot.'
            : 'Unable to reach the Spring Boot server.'
        );
        this.submitting.set(false);
      },
    });
  }
}
