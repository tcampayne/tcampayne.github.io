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
      'Would a 10% discount pay for itself? I simulated a randomized test using orders from 55,102 Instacart customers. Even with an estimated 8.2% sales lift, the discount cut modeled net revenue by $9.29 per customer.',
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
      'How much of a job application can AI safely fill in? I designed a browser extension that uses verified facts, flags gaps for review and leaves submission to the applicant.',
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
      'Which financial measures track sales and profit most closely? I compared three in Tableau across two decades of company data. Advertising had the strongest link to sales and R&D to profit.',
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
      `What would make a laptop loan work for UCF students? Our study drew ${libtech.studyResponses} responses overall. My conjoint analysis identified price and loan length as the top priorities, guiding our proposal for a semester loan included in tuition.`,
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
      'Should Costco launch a meal prep line? I tested our team’s seven-year cash flow model in Python. Selling about 7% fewer multipacks than planned would erase the projected return.',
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
      'Were shoppers leaving the Winter Park Trader Joe’s without finding parking? I analyzed our shopper survey and found that parking ease scored just 1.9 out of 5. I proposed a weekend test of clearer signs and parking assistance.',
    provenance: ['group'],
    tools: ['Survey design', 'Cross-tabulation'],
    publish: true,
  },
];

export const published = projects.filter((p) => p.publish);
