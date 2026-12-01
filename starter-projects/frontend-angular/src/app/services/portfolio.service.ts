import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, catchError, of, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { PORTFOLIO_FALLBACK } from '../data/portfolio.fallback';
import {
  ContactRequestDTO,
  ContactResponseDTO,
  Language,
  PortfolioDTO,
} from '../models/portfolio.model';

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = environment.apiBaseUrl.replace(/\/$/, '');

  readonly portfolio = signal<PortfolioDTO>(PORTFOLIO_FALLBACK.es);
  readonly loading = signal<boolean>(false);
  readonly backendConnected = signal<boolean>(false);

  loadPortfolio(lang: Language = 'es'): Observable<PortfolioDTO> {
    const fallback = PORTFOLIO_FALLBACK[lang];
    this.portfolio.set(fallback);

    if (!this.apiBaseUrl) {
      this.backendConnected.set(false);
      this.loading.set(false);
      return of(fallback);
    }

    this.loading.set(true);
    const params = new HttpParams().set('lang', lang);

    return this.http
      .get<PortfolioDTO>(`${this.apiBaseUrl}/portfolio`, { params })
      .pipe(
        tap((data) => {
          this.portfolio.set(data);
          this.backendConnected.set(true);
          this.loading.set(false);
        }),
        catchError(() => {
          this.backendConnected.set(false);
          this.loading.set(false);
          return of(fallback);
        })
      );
  }

  sendContact(payload: ContactRequestDTO): Observable<ContactResponseDTO> {
    if (!this.apiBaseUrl) {
      return of({
        id: 'local-mailto',
        status: 'MAILTO_READY',
        receivedAt: new Date().toISOString(),
        message: 'Se abrió tu cliente de correo para enviar el mensaje.',
      });
    }

    return this.http.post<ContactResponseDTO>(
      `${this.apiBaseUrl}/contact`,
      payload
    );
  }

  hasBackendUrl(): boolean {
    return Boolean(this.apiBaseUrl);
  }
}
