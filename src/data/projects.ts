import type { Provenance } from '../components/Badge.astro';

export interface Project {
  slug: string;
  /** Canonical project name, identical on site, profile README and repo. */
  name: string;
  /** Case-study H1: the question the project answers. */
  title: string;
  eyebrow: string;
  summary: string;
  provenance: Provenance[];
  tools: string[];
  // Draft projects build locally for review but are excluded from navigation until approved.
  publish: boolean;
  featured?: boolean;
}

// Order = reading order on the home page and prev/next navigation.
export const projects: Project[] = [
  {
    slug: 'promotion-incrementality',
    name: 'Promotion Incrementality',
    title: 'Should we roll out a 10% discount?',
    eyebrow: 'Experimentation & causal inference',
    summary:
      'A simulation study with a planted +8% effect. The analysis recovered it ($28.50 vs $27.99 true per user), and the cost model showed a blanket 10% discount returns −$9.29 per user in net revenue after discount costs.',
    provenance: ['simulated', 'public-data'],
    tools: ['SQL', 'Python', 'statsmodels', 'Streamlit'],
    publish: true,
  },
  {
    slug: 'application-copilot',
    name: 'AI Application Copilot',
    title: 'An AI copilot that drafts, but never submits',
    eyebrow: 'Applied AI & product development',
    summary:
      'A human-in-the-loop browser assistant: deterministic routing first, evidence-grounded LLM answers that abstain when unsupported, an evaluation framework, and a person who reviews and clicks every Submit.',
    provenance: ['synthetic'],
    tools: ['Python', 'LLM structured output', 'Browser extension', 'pytest'],
    publish: true,
  },
  {
    slug: 'fpa-dashboard',
    name: 'FP&A Profitability Dashboard',
    title: 'Where do profits come from across industries?',
    eyebrow: 'Business intelligence & strategy',
    summary:
      'A two-view Tableau dashboard for seeing where profit comes from: revenue, margin, R&D and advertising spend compared across companies and industries, fiscal years 2000–2023.',
    provenance: [],
    tools: ['Tableau', 'LOD expressions', 'Excel'],
    publish: true,
  },
  {
    slug: 'libtech-conjoint',
    name: 'LibTech Semester Access',
    title: 'How should UCF design a semester laptop loan?',
    eyebrow: 'Product discovery & pricing',
    summary:
      'Our UCF team used focus groups and 84 conjoint responses to recommend a semester-long laptop loan included in tuition. Price and loan length drove 57% of the choice.',
    provenance: ['group'],
    tools: ['Focus groups', 'Choice-based conjoint', 'Sawtooth Discover'],
    publish: true,
  },
  {
    slug: 'costco-meal-prep',
    name: 'Costco Meal Prep Strategy',
    title: 'What would make a Costco meal-prep launch viable?',
    eyebrow: 'Product strategy & financial modeling',
    summary:
      'A UCF team launch proposal with a seven-year cash flow model. The base case clears its return hurdle, but selling 7% fewer multipacks erases the return.',
    provenance: ['group', 'projected'],
    tools: ['Python', 'Excel', 'Competitive analysis', 'Discounted cash flow'],
    publish: true,
    featured: false,
  },
];

export const published = projects.filter((p) => p.publish);
export const featured = published.filter((p) => p.featured !== false);
