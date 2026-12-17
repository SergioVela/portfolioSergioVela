export type Language = 'es' | 'en';
export type Theme = 'dark' | 'light';

export interface ProfileDTO {
  fullName: string;
  firstName: string;
  lastName: string;
  headline: string;
  roleLine: string;
  location: string;
  availability: string;
  phone: string;
  email: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubLabel: string;
  cvPdfUrl: string;
  summary: string;
  aboutLead: string;
  aboutBody: string;
}

export interface HighlightMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ExperienceDTO {
  id: string;
  role: string;
  company: string;
  companySubtitle?: string;
  period: string;
  modality: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectDTO {
  id: string;
  category: 'banking' | 'cloud' | 'fullstack' | 'mobile' | 'ai' | 'personal' | (string & {});
  categoryLabel: string;
  status: string;
  title: string;
  context: string;
  summary: string;
  architectureNote: string;
  deliverables: string[];
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface SkillCategoryDTO {
  id: 'backend' | 'frontend' | 'mobile' | 'databases' | 'cloud' | 'methodologies';
  title: string;
  items: string[];
}

export interface EducationDTO {
  degree: string;
  specialty: string;
  institution: string;
  graduationYear: string;
  recognition: string;
}

export interface LanguageProficiencyDTO {
  name: string;
  level: string;
}

export interface CertificationDTO {
  id: string;
  title: string;
  issuer: string;
  issuerKey: 'google' | 'mongodb' | 'santander' | 'alura' | 'aws' | 'other';
  issuedDate: string;
  credentialId?: string;
  credentialUrl?: string;
  summary?: string;
  skills: string[];
}

export interface LinkedInPostDTO {
  id: string;
  title: string;
  topic: string;
  author?: string;
  publishedAt?: string;
  summary?: string;
  images?: string[];
  embedUrl: string;
  postUrl?: string;
  height?: number;
}

export interface PortfolioDTO {
  lang: Language;
  profile: ProfileDTO;
  highlights: HighlightMetric[];
  experiences: ExperienceDTO[];
  projects: ProjectDTO[];
  skillCategories: SkillCategoryDTO[];
  certifications: CertificationDTO[];
  linkedinPosts?: LinkedInPostDTO[];
  education: EducationDTO;
  languages: LanguageProficiencyDTO[];
  apiContractVersion: string;
}

export interface ContactRequestDTO {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResponseDTO {
  id: string;
  status: 'RECEIVED' | 'FORWARDED_TO_SPRING';
  receivedAt: string;
  message: string;
}

export interface ApiHealthDTO {
  status: 'UP';
  service: string;
  springProxyConfigured: boolean;
  endpoints: string[];
  timestamp: string;
}

export interface StarterFileDTO {
  project: 'backend-spring' | 'frontend-angular';
  path: string;
  content: string;
}

export interface StarterProjectResponseDTO {
  files: StarterFileDTO[];
}

