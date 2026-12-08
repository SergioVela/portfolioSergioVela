import {ArrowDownToLine, Check, Copy, FileCode2, FolderOpen, Play} from 'lucide-react';
import {useEffect, useState} from 'react';
import {portfolioApi} from '../services/portfolioApi';
import type {Language, StarterFileDTO} from '../types/portfolio';
import {SpotlightCard} from './SpotlightCard';

interface SpringIntegrationSectionProps {
  lang: Language;
}

type IntegrationTab = 'starter' | 'endpoints' | 'angular' | 'spring';

const ANGULAR_SERVICE_SNIPPET = `@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = environment.apiBaseUrl;

  loadPortfolio(lang: 'es' | 'en' = 'es'): Observable<PortfolioDTO> {
    const params = new HttpParams().set('lang', lang);
    return this.http.get<PortfolioDTO>(\`\${this.apiBaseUrl}/portfolio\`, { params });
  }

  sendContact(payload: ContactRequestDTO): Observable<ContactResponseDTO> {
    return this.http.post<ContactResponseDTO>(\`\${this.apiBaseUrl}/contact\`, payload);
  }
}`;

const SPRING_CONTROLLER_SNIPPET = `@RestController
@RequestMapping("/api/v1")
public class PortfolioController {

  @GetMapping("/portfolio")
  public ResponseEntity<PortfolioDTO> getPortfolio(
      @RequestParam(defaultValue = "es") String lang) {
    return ResponseEntity.ok(portfolioService.findByLanguage(lang));
  }

  @PostMapping("/contact")
  public ResponseEntity<ContactResponseDTO> submitContact(
      @Valid @RequestBody ContactRequestDTO request) {
    return ResponseEntity.status(HttpStatus.CREATED)
        .body(portfolioService.saveContactMessage(request));
  }
}`;

export function SpringIntegrationSection({lang}: SpringIntegrationSectionProps) {
  const [activeTab, setActiveTab] = useState<IntegrationTab>('starter');
  const [apiOutput, setApiOutput] = useState<string>('');
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string>('');
  const [copiedKey, setCopiedKey] = useState<string>('');
  const [starterFiles, setStarterFiles] = useState<StarterFileDTO[]>([]);
  const [selectedFile, setSelectedFile] = useState<StarterFileDTO | null>(null);
  const [starterProjectFilter, setStarterProjectFilter] = useState<'backend-spring' | 'frontend-angular'>('backend-spring');
  const [downloadingTarget, setDownloadingTarget] = useState<'all' | 'spring' | 'angular' | null>(null);

  useEffect(() => {
    let cancelled = false;
    portfolioApi
      .getStarterFiles()
      .then((res) => {
        if (!cancelled && res.files.length > 0) {
          setStarterFiles(res.files);
          setSelectedFile(res.files[0]);
        }
      })
      .catch(() => {
        // Ignore if starter files endpoint is unavailable
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function runEndpointTest(endpoint: 'health' | 'portfolio') {
    setApiLoading(true);
    setApiError('');
    try {
      const data =
        endpoint === 'health'
          ? await portfolioApi.getHealth()
          : await portfolioApi.getPortfolio(lang);
      setApiOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Error al consultar el endpoint.');
    } finally {
      setApiLoading(false);
    }
  }

  async function copySnippet(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(''), 1800);
    } catch {
      // Clipboard API might be unavailable in restricted contexts
    }
  }

  async function handleDownload(target: 'all' | 'spring' | 'angular') {
    setDownloadingTarget(target);
    try {
      await portfolioApi.downloadStarterZip(target);
    } finally {
      setDownloadingTarget(null);
    }
  }

  const filteredFiles = starterFiles.filter((file) => file.project === starterProjectFilter);

  return (
    <section id="spring-api" className="py-14 sm:py-18 print:hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <h2 className="m-0 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              {lang === 'es'
                ? 'Proyecto base Angular + Spring Boot'
                : 'Angular + Spring Boot starter project'}
            </h2>
            <p className="mt-2 mb-0 max-w-2xl text-sm text-[var(--muted)]">
              {lang === 'es'
                ? 'Descarga el backend Maven en Spring Boot 3 (Java 21) y el frontend en Angular 20 ya conectados entre sí con tu CV, o prueba el contrato REST en vivo.'
                : 'Download the Spring Boot 3 (Java 21) Maven backend and Angular 20 frontend pre-wired with your CV data, or test the live REST contract.'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'es' ? 'Vista de integración' : 'Integration view'}
            className="flex flex-wrap gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'starter'}
              onClick={() => setActiveTab('starter')}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                activeTab === 'starter'
                  ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              {lang === 'es' ? 'Proyecto completo (ZIP)' : 'Full project (ZIP)'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'endpoints'}
              onClick={() => setActiveTab('endpoints')}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                activeTab === 'endpoints'
                  ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              {lang === 'es' ? 'Probar API en vivo' : 'Test live API'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'angular'}
              onClick={() => setActiveTab('angular')}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                activeTab === 'angular'
                  ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              Angular Service
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'spring'}
              onClick={() => setActiveTab('spring')}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                activeTab === 'spring'
                  ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              Spring Controller
            </button>
          </div>
        </div>

        {activeTab === 'starter' && (
          <div className="space-y-4">
            <SpotlightCard className="p-6">
              <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-center">
                <div>
                  <h3 className="m-0 text-lg font-semibold text-[var(--text)]">
                    {lang === 'es'
                      ? 'Descarga tu proyecto listo para ejecutar en local'
                      : 'Download your local-ready project bundle'}
                  </h3>
                  <p className="mt-1 mb-0 text-xs text-[var(--muted)]">
                    {lang === 'es'
                      ? 'Backend: mvn spring-boot:run (puerto 8080) · Frontend: npm install && npm start (puerto 4200)'
                      : 'Backend: mvn spring-boot:run (port 8080) · Frontend: npm install && npm start (port 4200)'}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={downloadingTarget !== null}
                    onClick={() => void handleDownload('all')}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-text)] transition-opacity duration-150 hover:opacity-90 disabled:opacity-50"
                  >
                    <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {downloadingTarget === 'all'
                        ? lang === 'es'
                          ? 'Generando ZIP...'
                          : 'Generating ZIP...'
                        : lang === 'es'
                          ? 'Descargar todo (.zip)'
                          : 'Download all (.zip)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    disabled={downloadingTarget !== null}
                    onClick={() => void handleDownload('spring')}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] transition-colors duration-150 hover:border-[var(--accent)] disabled:opacity-50"
                  >
                    <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {downloadingTarget === 'spring' ? 'Generando...' : 'Spring Boot (.zip)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    disabled={downloadingTarget !== null}
                    onClick={() => void handleDownload('angular')}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] transition-colors duration-150 hover:border-[var(--accent)] disabled:opacity-50"
                  >
                    <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {downloadingTarget === 'angular' ? 'Generando...' : 'Angular 20 (.zip)'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-5">
                  <div className="mb-3 flex flex-wrap gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-1">
                    <button
                      type="button"
                      onClick={() => {
                        setStarterProjectFilter('backend-spring');
                        const first = starterFiles.find((f) => f.project === 'backend-spring');
                        if (first) setSelectedFile(first);
                      }}
                      className={`flex-1 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                        starterProjectFilter === 'backend-spring'
                          ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                          : 'text-[var(--muted)] hover:text-[var(--text)]'
                      }`}
                    >
                      backend-spring (Java 21)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStarterProjectFilter('frontend-angular');
                        const first = starterFiles.find((f) => f.project === 'frontend-angular');
                        if (first) setSelectedFile(first);
                      }}
                      className={`flex-1 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                        starterProjectFilter === 'frontend-angular'
                          ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                          : 'text-[var(--muted)] hover:text-[var(--text)]'
                      }`}
                    >
                      frontend-angular (v20)
                    </button>
                  </div>

                  <div className="max-h-72 space-y-1 overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--bg)] p-2">
                    {filteredFiles.map((file) => {
                      const active =
                        selectedFile?.project === file.project && selectedFile?.path === file.path;
                      return (
                        <button
                          key={`${file.project}/${file.path}`}
                          type="button"
                          onClick={() => setSelectedFile(file)}
                          className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-mono text-xs transition-colors ${
                            active
                              ? 'bg-[var(--surface-2)] font-semibold text-[var(--accent)]'
                              : 'text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]'
                          }`}
                        >
                          <FileCode2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate">{file.path}</span>
                        </button>
                      );
                    })}
                    {filteredFiles.length === 0 && (
                      <p className="m-0 flex items-center gap-2 p-3 text-xs text-[var(--muted)]">
                        <FolderOpen className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {lang === 'es' ? 'Cargando archivos...' : 'Loading project files...'}
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="min-w-0 rounded-xl border border-[var(--border)] bg-[var(--bg)] lg:col-span-7">
                  <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-2.5">
                    <span className="min-w-0 flex-1 truncate font-mono text-xs text-[var(--muted)]">
                      {selectedFile
                        ? `${selectedFile.project}/${selectedFile.path}`
                        : 'Selecciona un archivo'}
                    </span>
                    {selectedFile && (
                      <button
                        type="button"
                        onClick={() => copySnippet('starter-file', selectedFile.content)}
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[var(--accent)]"
                      >
                        {copiedKey === 'starter-file' ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>{lang === 'es' ? 'Copiado' : 'Copied'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>{lang === 'es' ? 'Copiar' : 'Copy'}</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                  <div className="max-h-72 overflow-auto p-4">
                    <pre className="m-0 font-mono text-xs leading-6 text-[var(--text)]">
                      <code>{selectedFile?.content ?? ''}</code>
                    </pre>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>
        )}

        {activeTab === 'endpoints' && (
          <div className="grid gap-4 lg:grid-cols-12">
            <SpotlightCard className="min-w-0 lg:col-span-5">
              <h3 className="mb-3 text-lg font-semibold text-[var(--text)]">
                {lang === 'es' ? 'Contrato REST activo' : 'Active REST contract'}
              </h3>
              <div className="divide-y divide-[var(--border)] text-sm">
                <div className="py-3">
                  <p className="m-0 font-mono text-xs text-[var(--mint)]">GET /api/v1/portfolio?lang=es|en</p>
                  <p className="mt-1 mb-0 text-xs text-[var(--muted)]">
                    {lang === 'es'
                      ? 'Entrega perfil, experiencia, proyectos, habilidades y educación en DTO tipado.'
                      : 'Returns profile, experience, projects, skills, and education as a typed DTO.'}
                  </p>
                </div>
                <div className="py-3">
                  <p className="m-0 font-mono text-xs text-[var(--mint)]">POST /api/v1/contact</p>
                  <p className="mt-1 mb-0 text-xs text-[var(--muted)]">
                    {lang === 'es'
                      ? 'Valida ContactRequestDTO y reenvía a SPRING_API_BASE_URL si está configurado.'
                      : 'Validates ContactRequestDTO and forwards to SPRING_API_BASE_URL when configured.'}
                  </p>
                </div>
                <div className="py-3">
                  <p className="m-0 font-mono text-xs text-[var(--mint)]">GET /api/v1/health</p>
                  <p className="mt-1 mb-0 text-xs text-[var(--muted)]">
                    {lang === 'es'
                      ? 'Verifica disponibilidad del servicio y estado de conexión con Spring Boot.'
                      : 'Checks service availability and Spring Boot upstream proxy configuration.'}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={apiLoading}
                  onClick={() => runEndpointTest('health')}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-text)] transition-opacity duration-150 hover:opacity-90 disabled:opacity-50"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'es' ? 'Probar /health' : 'Test /health'}</span>
                </button>
                <button
                  type="button"
                  disabled={apiLoading}
                  onClick={() => runEndpointTest('portfolio')}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] transition-colors duration-150 hover:border-[var(--accent)] disabled:opacity-50"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'es' ? 'Probar /portfolio' : 'Test /portfolio'}</span>
                </button>
              </div>
            </SpotlightCard>

            <SpotlightCard className="min-w-0 p-0 lg:col-span-7">
              <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-3">
                <span className="font-mono text-xs text-[var(--muted)]">
                  {lang === 'es' ? 'Respuesta JSON en vivo' : 'Live JSON response'}
                </span>
                {apiOutput && (
                  <button
                    type="button"
                    onClick={() => copySnippet('json', apiOutput)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]"
                  >
                    {copiedKey === 'json' ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>{lang === 'es' ? 'Copiado' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{lang === 'es' ? 'Copiar' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-auto p-5">
                {apiLoading ? (
                  <p className="m-0 font-mono text-xs text-[var(--muted)]">
                    {lang === 'es' ? 'Consultando endpoint...' : 'Fetching endpoint...'}
                  </p>
                ) : apiError ? (
                  <p className="m-0 font-mono text-xs text-rose-400">{apiError}</p>
                ) : apiOutput ? (
                  <pre className="m-0 font-mono text-xs leading-6 text-[var(--text)]">{apiOutput}</pre>
                ) : (
                  <p className="m-0 font-mono text-xs text-[var(--muted)]">
                    {lang === 'es'
                      ? 'Haz clic en "Probar /health" o "Probar /portfolio" para ver el DTO devuelto por el servidor.'
                      : 'Click "Test /health" or "Test /portfolio" to inspect the live DTO returned by the backend.'}
                  </p>
                )}
              </div>
            </SpotlightCard>
          </div>
        )}

        {activeTab === 'angular' && (
          <SpotlightCard className="p-0">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3 sm:px-5">
              <span className="min-w-0 flex-1 truncate font-mono text-xs text-[var(--muted)]">
                starter-projects/frontend-angular/src/app/services/portfolio.service.ts
              </span>
              <button
                type="button"
                onClick={() => copySnippet('angular', ANGULAR_SERVICE_SNIPPET)}
                className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[var(--accent)]"
              >
                {copiedKey === 'angular' ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>{lang === 'es' ? 'Copiado' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{lang === 'es' ? 'Copiar código' : 'Copy code'}</span>
                  </>
                )}
              </button>
            </div>
            <pre className="m-0 overflow-x-auto p-5 font-mono text-xs leading-6 text-[var(--text)]">
              <code>{ANGULAR_SERVICE_SNIPPET}</code>
            </pre>
          </SpotlightCard>
        )}

        {activeTab === 'spring' && (
          <SpotlightCard className="p-0">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3 sm:px-5">
              <span className="min-w-0 flex-1 truncate font-mono text-xs text-[var(--muted)]">
                starter-projects/backend-spring/src/main/java/com/sergiovelasco/portfolio/controller/PortfolioController.java
              </span>
              <button
                type="button"
                onClick={() => copySnippet('spring', SPRING_CONTROLLER_SNIPPET)}
                className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[var(--accent)]"
              >
                {copiedKey === 'spring' ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>{lang === 'es' ? 'Copiado' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{lang === 'es' ? 'Copiar código' : 'Copy code'}</span>
                  </>
                )}
              </button>
            </div>
            <pre className="m-0 overflow-x-auto p-5 font-mono text-xs leading-6 text-[var(--text)]">
              <code>{SPRING_CONTROLLER_SNIPPET}</code>
            </pre>
          </SpotlightCard>
        )}
      </div>
    </section>
  );
}
