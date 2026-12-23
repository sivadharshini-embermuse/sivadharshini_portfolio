export type AccentTone = 'electric' | 'warm';

export type LayerId =
  | 'browser'
  | 'frontend'
  | 'gateway'
  | 'services'
  | 'database'
  | 'response';

export interface IntroPanel {
  id: string;
  index: string;
  label: string;
  title: string;
  body: string;
  accent: AccentTone;
  highlights?: string[];
}

export interface ProfileData {
  displayName: string;
  name: string;
  role: string;
  tagline: string;
  location: string;
  availability: string;
  email: string;
  photoUrl?: string;
  resumeUrl: string;
  socials: {
    github: string;
    linkedin: string;
    website: string;
  };
  heroMeta: {
    requestMethod: string;
    requestPath: string;
    statusLabel: string;
  };
  introPanels: IntroPanel[];
  recruiterSummary: string;
}

export interface SkillUsage {
  projectId: string;
  projectName: string;
  context: string;
}

export interface SkillItem {
  slug: string;
  name: string;
  category: string;
  method: string;
  endpoint: string;
  summary: string;
  tools: string[];
  usedIn: SkillUsage[];
  highlights: string[];
  meta?: {
    version: string;
    servedFrom: string;
  };
}

export interface ArchNode {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  tone: AccentTone;
}

export interface ArchEdge {
  from: string;
  to: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  stationCode: string;
  name: string;
  subtitle: string;
  status: string;
  problem: string;
  built: string;
  tech: string[];
  result: string;
  links: {
    live: string;
    github: string;
  };
  accent: AccentTone;
  architecture: {
    nodes: ArchNode[];
    edges: ArchEdge[];
  };
}

export interface ExperienceItem {
  id: string;
  type: 'experience' | 'education';
  role: string;
  org: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export type DataSource = 'live' | 'cache' | 'fallback';

export interface ApiEnvelope<T> {
  status: number;
  endpoint: string;
  source?: string;
  count?: number;
  data: T;
  timestamp: string;
}

export interface ApiResult<T> {
  data: T;
  raw: ApiEnvelope<T>;
  status: number;
  latencyMs: number;
  serverTimeMs: number | null;
  source: DataSource;
  endpoint: string;
}

export interface ContactResponse {
  status: number;
  ok: boolean;
  referenceId?: string;
  mode?: 'smtp' | 'dry-run';
  message?: string;
  error?: string;
  fields?: Record<string, string>;
}
