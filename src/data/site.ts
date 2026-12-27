// Single source of truth for identity and contact details (LinkedIn primary, email secondary).
// Do not add phone numbers, street addresses or other personal details anywhere in this repo.
export const site = {
  name: 'Tristen Campayne',
  title: 'Tristen Campayne — Data Science, Product & Applied AI',
  description:
    'Portfolio of Tristen Campayne: experiment analysis, decision dashboards and a human-reviewed AI workflow, with code, methods and limitations.',
  eyebrow: 'Data Science · Product · Applied AI',
  headline: 'I turn complex data into better product and business decisions.',
  lede:
    'My work spans machine learning, causal inference, experimentation and applied AI, with a focus on translating technical insights into measurable business outcomes.',
  education: 'BSBA, Marketing · University of Central Florida · Expected December 2026',
  links: {
    linkedin: 'https://www.linkedin.com/in/tristen-campayne/',
    github: 'https://github.com/tcampayne',
    tableau: 'https://public.tableau.com/app/profile/tristen.campayne',
    source: 'https://github.com/tcampayne/tcampayne.github.io',
  },
  email: 'tcampayne@gmail.com',
} as const;
