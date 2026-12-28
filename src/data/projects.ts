import type { Provenance } from '../components/Badge.astro';
import { libtech } from './libtech';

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
}

// Order = reading order on the home page and prev/next navigation.
export const projects: Project[] = [
  {
    slug: 'promotion-incrementality',
    name: 'Promotion Incrementality & Causal Inference',
    title: 'Should we roll out a 10% discount?',
    eyebrow: 'Experimentation & causal inference',
    summary:
      'A simulation study with a planted +8% effect. The analysis recovered it ($28.50 vs $27.99 true per user). The cost model estimated a −$9.29 net revenue impact per user for a blanket 10% discount.',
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
    title: 'Which spending moves with profit?',
    eyebrow: 'Business intelligence & strategy',
    summary:
      'A Tableau dashboard of public-company financials. Among the three measures compared, advertising had the highest R² with sales (36%) and R&D had the highest with profit (39%).',
    provenance: [],
    tools: ['Tableau', 'LOD expressions', 'Excel'],
    publish: true,
  },
  {
    slug: 'libtech-conjoint',
    name: 'LibTech Conjoint & Pricing Analysis',
    title: 'How should UCF design a semester laptop loan?',
    eyebrow: 'Product discovery & pricing',
    summary:
      `Our UCF team recommended a semester laptop loan included in tuition. I report ${libtech.studyResponses} study responses across the project. Price and loan length accounted for 57% of modeled attribute importance.`,
    provenance: ['group'],
    tools: ['Focus groups', 'Choice-based conjoint', 'Sawtooth Discover'],
    publish: true,
  },
  {
    slug: 'costco-meal-prep',
    name: 'Costco Capital Budgeting & Launch Strategy',
    title: 'What would make a Costco meal-prep launch viable?',
    eyebrow: 'Product strategy & financial modeling',
    summary:
      'A UCF team launch proposal with a seven-year cash flow model. The base case clears its return hurdle, but selling 7% fewer multipacks erases the return.',
    provenance: ['group', 'projected'],
    tools: ['Python', 'Excel', 'Competitive analysis', 'Discounted cash flow'],
    publish: true,
  },
  {
    slug: 'trader-joes',
    name: 'Trader Joe’s Shopper Research',
    title: 'Can a parking pilot improve the grocery trip?',
    eyebrow: 'Customer research',
    summary:
      'Our UCF team surveyed Winter Park shoppers and identified parking as a pain point. I used the results to propose testing better signage and peak-hour parking assistance.',
    provenance: ['group'],
    tools: ['Survey design', 'Cross-tabulation'],
    publish: true,
  },
];

export const published = projects.filter((p) => p.publish);
