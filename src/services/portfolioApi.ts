import type {
  ApiHealthDTO,
  ContactRequestDTO,
  ContactResponseDTO,
  Language,
  PortfolioDTO,
  StarterProjectResponseDTO,
} from '../types/portfolio';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') || '';

async function requestJson<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(options?.headers ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    let errorMessage = `Error HTTP ${response.status}`;
    try {
      const errBody = (await response.json()) as {message?: string; error?: string};
      errorMessage = errBody.message || errBody.error || errorMessage;
    } catch {
      // Ignore JSON parse errors on non-JSON error responses
    }
    throw new Error(errorMessage);
  }

  return (await response.json()) as T;
}

export const portfolioApi = {
  getPortfolio(lang: Language): Promise<PortfolioDTO> {
    return requestJson<PortfolioDTO>(`/api/v1/portfolio?lang=${encodeURIComponent(lang)}`);
  },

  sendContactMessage(payload: ContactRequestDTO): Promise<ContactResponseDTO> {
    return requestJson<ContactResponseDTO>('/api/v1/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  getHealth(): Promise<ApiHealthDTO> {
    return requestJson<ApiHealthDTO>('/api/v1/health');
  },

  getStarterFiles(): Promise<StarterProjectResponseDTO> {
    return requestJson<StarterProjectResponseDTO>('/api/v1/starter-files');
  },

  getStarterDownloadUrl(target: 'all' | 'spring' | 'angular'): string {
    return `${API_BASE}/api/v1/starter-download?target=${encodeURIComponent(target)}`;
  },

  async downloadStarterZip(target: 'all' | 'spring' | 'angular'): Promise<void> {
    const url = `${API_BASE}/api/v1/starter-download?target=${encodeURIComponent(target)}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}`);
    }
    const blob = await response.blob();
    const filename =
      target === 'spring'
        ? 'sergio-velasco-backend-spring.zip'
        : target === 'angular'
          ? 'sergio-velasco-frontend-angular.zip'
          : 'sergio-velasco-angular-spring.zip';

    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
  },
};

