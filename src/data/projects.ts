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
      'I simulated a randomized 10% discount offer using order histories from 55,102 high-value Instacart customers. I used SQL and Python to estimate incremental sales and check the result with difference-in-differences. Despite an estimated 8.2% lift, modeled net revenue fell $9.29 per customer.',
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
      'I designed a browser extension to speed up job applications without inventing answers. I defined when to use rules, consult an LLM or ask the applicant, then tested whether the extension preserved edits and left unsupported fields blank.',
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
      'I built a Tableau dashboard to compare public companies across two decades of financial data. I used regression to examine how advertising, R&D and long-term debt related to performance. Advertising tracked sales most closely, while R&D tracked profit.',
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
      `I helped design a UCF laptop lending study with ${libtech.studyResponses} responses overall and two focus groups of 12. I used choice-based conjoint analysis in Sawtooth to compare pricing and loan options. Our team recommended a semester loan included in tuition.`,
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
      'I evaluated a proposed meal prep line for Costco’s food courts and warehouses. I helped set prices and plan the rollout, then rebuilt our seven-year Excel model in Python. Selling about 7% fewer multipacks than planned would erase the projected $32.03M in net present value.',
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
      'I helped design a Trader Joe’s survey that drew 153 submissions. I used a chi-square test to analyze 78 shoppers’ responses about parking in Winter Park. The link between search time and leaving without shopping was inconclusive, so I proposed testing signage and parking assistance.',
    provenance: ['group'],
    tools: ['Survey design', 'Cross-tabulation'],
    publish: true,
  },
];

export const published = projects.filter((p) => p.publish);
