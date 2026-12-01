import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import type {
  ContactRequestDTO,
  ContactResponseDTO,
  Language,
  PortfolioDTO,
} from '../src/types/portfolio';

/**
 * Angular 19+ Service ready to connect directly to a Spring Boot 3 backend.
 * Configure `apiBaseUrl` in `environment.ts` (e.g. 'http://localhost:8080/api/v1').
 */
@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = 'http://localhost:8080/api/v1';

  readonly portfolio = signal<PortfolioDTO | null>(null);
  readonly loading = signal<boolean>(false);

  loadPortfolio(lang: Language = 'es'): Observable<PortfolioDTO> {
    this.loading.set(true);
    const params = new HttpParams().set('lang', lang);

    return this.http
      .get<PortfolioDTO>(`${this.apiBaseUrl}/portfolio`, { params })
      .pipe(
        tap({
          next: (data) => {
            this.portfolio.set(data);
            this.loading.set(false);
          },
          error: () => this.loading.set(false),
        })
      );
  }

  sendContact(payload: ContactRequestDTO): Observable<ContactResponseDTO> {
    return this.http.post<ContactResponseDTO>(
      `${this.apiBaseUrl}/contact`,
      payload
    );
  }
}
