import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { environment } from '../../environments/environment';

interface GoatCounterTotalResponse {
  count?: string;
  count_unique?: string;
}

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly http = inject(HttpClient);
  readonly totalVisits = signal<string | null>(null);
  private initialized = false;

  initGoatCounter(): void {
    if (this.initialized) return;
    this.initialized = true;

    const code = environment.goatcounterCode.trim();
    if (!code) return;

    const endpoint = `https://${encodeURIComponent(code)}.goatcounter.com/count`;

    if (!document.querySelector('script[data-goatcounter]')) {
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://gc.zgo.at/count.js';
      script.setAttribute('data-goatcounter', endpoint);
      document.head.appendChild(script);
    }

    this.http
      .get<GoatCounterTotalResponse>(
        `https://${encodeURIComponent(code)}.goatcounter.com/counter/TOTAL.json`
      )
      .subscribe({
        next: (res) => {
          if (res?.count) {
            this.totalVisits.set(res.count);
          }
        },
        error: () => {
          // Public counter is optional in GoatCounter settings; ignore silently if disabled.
        },
      });
  }
}
