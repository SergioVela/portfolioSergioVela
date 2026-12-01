import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContactRequestDTO, Language } from './models/portfolio.model';
import { PortfolioService } from './services/portfolio.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  private readonly portfolioService = inject(PortfolioService);

  readonly lang = signal<Language>('es');
  readonly isDark = signal<boolean>(true);
  readonly portfolio = this.portfolioService.portfolio;
  readonly loading = this.portfolioService.loading;
  readonly apiError = this.portfolioService.error;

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
  }

  submitContact(): void {
    this.submitting.set(true);
    this.contactReceipt.set(null);
    this.contactError.set(null);

    this.portfolioService.sendContact(this.contactForm).subscribe({
      next: (res) => {
        this.contactReceipt.set(`${res.status} · ${res.message} (${res.id.slice(0, 8)})`);
        this.contactForm = { name: '', email: '', subject: '', message: '' };
        this.submitting.set(false);
      },
      error: () => {
        this.contactError.set('Error al enviar mensaje al backend Spring Boot.');
        this.submitting.set(false);
      },
    });
  }
}
