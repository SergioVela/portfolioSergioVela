import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, catchError, map, of, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { PORTFOLIO_FALLBACK } from '../data/portfolio.fallback';
import {
  ContactRequestDTO,
  ContactResponseDTO,
  Language,
  PortfolioDTO,
} from '../models/portfolio.model';

interface Web3FormsResponse {
  success: boolean;
  message?: string;
}

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = environment.apiBaseUrl.replace(/\/$/, '');
  private readonly web3formsKey = environment.web3formsAccessKey.trim();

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
    if (this.apiBaseUrl) {
      return this.http.post<ContactResponseDTO>(
        `${this.apiBaseUrl}/contact`,
        payload
      );
    }

    if (this.web3formsKey) {
      const headers = new HttpHeaders({
        'Content-Type': 'application/json',
        Accept: 'application/json',
      });

      return this.http
        .post<Web3FormsResponse>(
          'https://api.web3forms.com/submit',
          {
            access_key: this.web3formsKey,
            name: payload.name,
            email: payload.email,
            subject: payload.subject,
            message: payload.message,
            from_name: 'Portafolio Sergio Velasco',
            botcheck: false,
          },
          { headers }
        )
        .pipe(
          map((res) => {
            if (!res.success) {
              throw new Error(res.message || 'Web3Forms rejected submission');
            }
            return {
              id: 'web3forms',
              status: 'SENT',
              receivedAt: new Date().toISOString(),
              message: res.message || 'Mensaje enviado correctamente.',
            };
          })
        );
    }

    return of({
      id: 'local-mailto',
      status: 'MAILTO_READY',
      receivedAt: new Date().toISOString(),
      message: 'Se abrió tu cliente de correo para enviar el mensaje.',
    });
  }

  hasBackendUrl(): boolean {
    return Boolean(this.apiBaseUrl);
  }

  canSendDirectly(): boolean {
    return Boolean(this.apiBaseUrl || this.web3formsKey);
  }
}
