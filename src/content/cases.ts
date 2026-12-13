/**
 * Structural data for portfolio cases. Translatable copy (title, summary, task,
 * solution, result) lives in the `cases` namespace in messages/{ru,kk,en}.json
 * keyed by `slug` (e.g. `cases.xaid.title`). `metrics` are structural keys whose
 * localized labels live under `cases.<slug>.metrics.<key>`.
 *
 * `url` is the live production link. `featured` flags the cases shown on the home
 * page preview. `tags` are tech/stack labels rendered as-is (not translated).
 */
export type CaseSlug =
  | "wear"
  | "cave-boulder"
  | "suslicke"
  | "animeenigma"
  | "xaid"
  | "python-guide"
  | "web-interview"
  | "loyrush"
  | "exchange-bridge"
  | "ai-diagnostic"
  | "nda-furniture"
  | "scioffice"
  | "nda-school"
  | "admp";

export interface CaseItem {
  slug: CaseSlug;
  /** Live production URL; "" for NDA cases and projects that are no longer online. */
  url: string;
  /** Tech/stack tags, rendered verbatim. */
  tags: readonly string[];
  featured: boolean;
  /** Structural metric keys; labels live in messages under cases.<slug>.metrics. */
  metrics: readonly string[];
  year: number;
  /**
   * Confidential case — no public URL. Render a "Под NDA" badge instead of a
   * live link, and exclude it from the live-projects grid and the home marquee.
   */
  nda?: boolean;
}

/**
 * Human-facing display names per case slug (brand names, rendered verbatim — not
 * translated). Used by the live-projects grid and the home marquee. The `slug`
 * stays the routing key.
 */
export const CASE_DISPLAY_NAMES: Record<CaseSlug, string> = {
  wear: "SuslickeTEAM WEAR",
  "cave-boulder": "Cave Boulder",
  suslicke: "suslicke.com",
  animeenigma: "AnimeEnigma",
  xaid: "xaid.ai",
  "python-guide": "Python Guide",
  "web-interview": "Web Interview",
  loyrush: "LoyRush",
  "exchange-bridge": "Exchange Bridge",
  "ai-diagnostic": "AI Diagnostic",
  "nda-furniture": "Магазин мебели (NDA)",
  scioffice: "SciOffice",
  "nda-school": "Учебный портал (NDA)",
  admp: "admp.pro",
};

export const wearCase: CaseItem = {
  slug: "wear",
  url: "https://wear.suslicketeam.com/",
  tags: ["E-commerce", "JavaScript", "Canvas", "WhatsApp"],
  metrics: ["languages", "currencies"],
  featured: true,
  year: 2026,
};

export const cases: readonly CaseItem[] = [
  wearCase,
  {
    slug: "cave-boulder",
    url: "https://caveboulder.kz",
    tags: ["React Native", "Expo", "Next.js", "Supabase", "Altegio CRM", "Computer Vision"],
    metrics: ["ecosystem", "integration"],
    featured: true,
    year: 2026,
  },
  {
    slug: "animeenigma",
    url: "https://animeenigma.ru",
    tags: ["Next.js", "PostgreSQL", "Стриминг", "Аниме"],
    metrics: ["load", "library"],
    featured: false,
    year: 2026,
  },
  {
    slug: "xaid",
    url: "https://xaid.ai",
    tags: ["HealthTech", "AI", "Web-портал", "Админ-панель", "DICOM/HL7"],
    metrics: ["admin", "international"],
    featured: true,
    year: 2026,
  },
  {
    slug: "python-guide",
    url: "https://python-guide.suslicke.com",
    tags: ["Next.js", "MDX", "Education", "Собеседования"],
    metrics: ["traffic", "seo"],
    featured: false,
    year: 2025,
  },
  {
    slug: "web-interview",
    url: "https://web-interview.suslicke.com",
    tags: ["React", "Education", "Собеседования"],
    metrics: ["engagement", "questions"],
    featured: false,
    year: 2025,
  },
  {
    slug: "loyrush",
    url: "https://loyrush.com",
    tags: ["SaaS", "Vue", "Лояльность", "Геймификация", "Дашборд"],
    metrics: ["subscription", "analytics"],
    featured: true,
    year: 2026,
  },
  {
    // Rebuilt from scratch in 2026 (was a terminal-UI portfolio). Sits after
    // loyrush so the year bump keeps its place in the year-sorted list.
    slug: "suslicke",
    url: "https://suslicke.com",
    tags: ["Next.js", "React Three Fiber", "WebGL", "FastAPI", "Telegram Bot"],
    metrics: ["personas", "telegram"],
    featured: false,
    year: 2026,
  },
  {
    slug: "exchange-bridge",
    // Site is offline — no live link (and not NDA, so no badge either).
    url: "",
    tags: ["Fintech", "Money Transfer", "Real-time", "Дашборд"],
    metrics: ["realtime", "savings"],
    featured: false,
    year: 2025,
  },
  {
    slug: "ai-diagnostic",
    url: "https://ai-diagnostic.ru",
    tags: ["HealthTech", "AI", "PACS", "Рентгенология"],
    metrics: ["pacs", "pathologies"],
    featured: true,
    year: 2025,
  },
  {
    slug: "nda-furniture",
    url: "",
    nda: true,
    tags: ["E-commerce", "NDA"],
    metrics: ["role", "confidential"],
    featured: false,
    year: 2025,
  },
  {
    slug: "scioffice",
    url: "https://scioffice.com",
    tags: ["No-Code", "Low-Code", "Бизнес-системы", "CRM", "Лендинг"],
    metrics: ["role", "scope"],
    featured: false,
    year: 2023,
  },
  {
    slug: "nda-school",
    url: "",
    nda: true,
    tags: ["EdTech", "Backend", "Аналитика", "NDA"],
    metrics: ["role", "confidential"],
    featured: false,
    year: 2025,
  },
  {
    slug: "admp",
    url: "https://admp.pro",
    tags: ["Telegram", "Автоматизация", "Ozon", "Wildberries", "Реклама"],
    metrics: ["automation", "marketplaces"],
    featured: false,
    year: 2024,
  },
] as const;
