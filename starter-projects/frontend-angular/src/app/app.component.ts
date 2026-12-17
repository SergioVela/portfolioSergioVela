import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SpotlightDirective } from './directives/spotlight.directive';
import { CertificationDTO, ContactRequestDTO, Language, LinkedInPostDTO, ProjectDTO } from './models/portfolio.model';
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
  private readonly sanitizer = inject(DomSanitizer);

  readonly lang = signal<Language>('es');
  readonly isDark = signal<boolean>(true);
  readonly portfolio = this.portfolioService.portfolio;
  readonly totalVisits = this.analyticsService.totalVisits;
  readonly projectFilter = signal<string>('all');
  readonly skillFilter = signal<string>('all');
  readonly certificationFilter = signal<string>('all');
  readonly postTopicFilter = signal<string>('all');
  readonly activeCodeTab = signal<'spring' | 'sql'>('spring');
  readonly selectedProject = signal<ProjectDTO | null>(null);
  readonly mobileMenuOpen = signal<boolean>(false);
  readonly copiedEmail = signal<boolean>(false);
  readonly shareStatus = signal<'idle' | 'shared' | 'copied'>('idle');
  readonly failedProjectImages = signal<Record<string, boolean>>({});
  readonly photoLinkedinPosts = signal<Record<string, boolean>>({});
  readonly failedLinkedinImages = signal<Record<string, boolean>>({});
  readonly lightboxPost = signal<{ post: LinkedInPostDTO; images: string[]; index: number } | null>(null);
  private readonly safeEmbedCache = new Map<string, SafeResourceUrl>();
  private copyTimer?: ReturnType<typeof setTimeout>;
  private shareTimer?: ReturnType<typeof setTimeout>;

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

  readonly resolvedLinkedinPosts = computed(() => {
    const posts: LinkedInPostDTO[] = this.portfolio()?.linkedinPosts ?? [];
    return posts
      .map((post) => ({
        ...post,
        safeEmbedUrl: this.getSafeLinkedInEmbedUrl(post.embedUrl),
      }))
      .filter((post): post is LinkedInPostDTO & { safeEmbedUrl: SafeResourceUrl } => Boolean(post.safeEmbedUrl));
  });

  readonly postTopics = computed(() =>
    Array.from(new Set(this.resolvedLinkedinPosts().map((post) => post.topic).filter(Boolean)))
  );

  readonly filteredLinkedinPosts = computed(() => {
    const posts = this.resolvedLinkedinPosts();
    const filter = this.postTopicFilter();
    if (filter === 'all') return posts;
    return posts.filter((post) => post.topic === filter);
  });

  toggleLinkedinPostView(post: LinkedInPostDTO): void {
    const showPhotos = !this.photoLinkedinPosts()[post.id];
    this.photoLinkedinPosts.update((prev) => ({ ...prev, [post.id]: showPhotos }));
    this.trackEvent(`linkedin-post-mode-${post.id}`, `${showPhotos ? 'Galería fotos' : 'Iframe'} LinkedIn: ${post.title}`);
  }

  markLinkedinImageFailed(postId: string, imgUrl: string): void {
    this.failedLinkedinImages.update((prev) => ({ ...prev, [`${postId}:${imgUrl}`]: true }));
  }

  allValidLinkedinImages(post: LinkedInPostDTO): string[] {
    const failed = this.failedLinkedinImages();
    return (post.images ?? []).filter((url) => !failed[`${post.id}:${url}`]);
  }

  visibleLinkedinImages(post: LinkedInPostDTO): string[] {
    return this.allValidLinkedinImages(post).slice(0, 4);
  }

  extraLinkedinImagesCount(post: LinkedInPostDTO): number {
    return Math.max(0, this.allValidLinkedinImages(post).length - 4);
  }

  openPhotoLightbox(post: LinkedInPostDTO, index: number): void {
    const images = this.allValidLinkedinImages(post);
    if (!images.length) return;
    this.trackEvent(`linkedin-post-media-${post.id}`, `Imagen LinkedIn: ${post.title}`);
    this.lightboxPost.set({ post, images, index });
  }

  stepLightbox(delta: number): void {
    const current = this.lightboxPost();
    if (!current || current.images.length <= 1) return;
    const nextIndex = (current.index + delta + current.images.length) % current.images.length;
    this.lightboxPost.set({ ...current, index: nextIndex });
  }

  private getSafeLinkedInEmbedUrl(rawInput: string): SafeResourceUrl | null {
    const trimmed = rawInput?.trim();
    if (!trimmed) return null;

    let candidate = trimmed;
    if (trimmed.toLowerCase().includes('<iframe')) {
      const match = trimmed.match(/src\s*=\s*["']([^"']+)["']/i);
      if (!match?.[1]) return null;
      candidate = match[1].trim();
    }

    let resolved: string | null = null;
    const urnMatch = candidate.match(/^(urn:li:(?:share|activity|ugcPost):[A-Za-z0-9_-]+)$/i);
    if (urnMatch) {
      resolved = `https://www.linkedin.com/embed/feed/update/${urnMatch[1]}`;
    } else {
      try {
        const parsed = new URL(candidate);
        if (
          parsed.protocol === 'https:' &&
          (parsed.hostname === 'www.linkedin.com' || parsed.hostname === 'linkedin.com')
        ) {
          if (parsed.pathname.startsWith('/embed/')) {
            parsed.searchParams.delete('collapsed');
            resolved = parsed.toString();
          } else {
            const postMatch =
              parsed.pathname.match(/-activity-(\d+)/) ||
              parsed.pathname.match(/(urn:li:(?:share|activity|ugcPost):[A-Za-z0-9_-]+)/i);
            if (postMatch?.[1]) {
              const value = postMatch[1];
              const urn = value.startsWith('urn:li:') ? value : `urn:li:activity:${value}`;
              resolved = `https://www.linkedin.com/embed/feed/update/${urn}`;
            }
          }
        }
      } catch {
        return null;
      }
    }

    if (!resolved) return null;

    const cached = this.safeEmbedCache.get(resolved);
    if (cached) return cached;

    const safe = this.sanitizer.bypassSecurityTrustResourceUrl(resolved);
    this.safeEmbedCache.set(resolved, safe);
    return safe;
  }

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
    if (this.lightboxPost()) {
      this.lightboxPost.set(null);
      return;
    }
    if (this.selectedProject()) {
      this.selectedProject.set(null);
    }
  }

  loadLanguage(nextLang: Language): void {
    this.lang.set(nextLang);
    this.postTopicFilter.set('all');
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

  async sharePortfolio(): Promise<void> {
    const profile = this.portfolio()?.profile;
    const url = `${window.location.origin}${window.location.pathname}`;
    const title = `${profile?.fullName || 'Sergio Velasco'} — Full-Stack Developer`;
    const text =
      this.lang() === 'es'
        ? 'Portafolio profesional de Sergio Velasco (Java · Spring Boot · Angular · SQL · AWS)'
        : 'Sergio Velasco — Full-Stack Developer Portfolio (Java · Spring Boot · Angular · SQL · AWS)';

    const setFeedback = (state: 'shared' | 'copied') => {
      this.shareStatus.set(state);
      if (this.shareTimer) clearTimeout(this.shareTimer);
      this.shareTimer = setTimeout(() => this.shareStatus.set('idle'), 2200);
    };

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, url });
        this.trackEvent('portfolio-share-native', 'Portafolio compartido (menú nativo)');
        setFeedback('shared');
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        // Fall through to clipboard fallback if native share is unsupported in this context
      }
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const helper = document.createElement('textarea');
        helper.value = url;
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      this.trackEvent('portfolio-share-copy', 'Enlace de portafolio copiado');
      setFeedback('copied');
    } catch {
      // Ignore clipboard errors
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
