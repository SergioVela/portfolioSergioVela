import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  ContactRequestDTO,
  ContactResponseDTO,
  Language,
  PortfolioDTO,
} from '../models/portfolio.model';

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = environment.apiBaseUrl;

  readonly portfolio = signal<PortfolioDTO | null>(null);
  readonly loading = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  loadPortfolio(lang: Language = 'es'): Observable<PortfolioDTO> {
    this.loading.set(true);
    this.error.set(null);
    const params = new HttpParams().set('lang', lang);

    return this.http
      .get<PortfolioDTO>(`${this.apiBaseUrl}/portfolio`, { params })
      .pipe(
        tap({
          next: (data) => {
            this.portfolio.set(data);
            this.loading.set(false);
          },
          error: () => {
            this.error.set('No se pudo conectar con Spring Boot en ' + this.apiBaseUrl);
            this.loading.set(false);
          },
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
