// Renders 1200x630 social preview images and touch icons with local Chrome. Run: node scripts/og.mjs
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const font = (p) => readFileSync(fileURLToPath(new URL(`../node_modules/${p}`, import.meta.url))).toString('base64');
const inter = font('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2');
const mono = font('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2');
const css = `@font-face{font-family:Inter;src:url(data:font/woff2;base64,${inter}) format('woff2');font-weight:100 900}
@font-face{font-family:Mono;src:url(data:font/woff2;base64,${mono}) format('woff2')}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#0A0F1E;color:#E6EAF2;font-family:Inter;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between;border-bottom:10px solid #8AB4FF}
.e{font-family:Mono;font-size:22px;letter-spacing:.08em;text-transform:uppercase;color:#8AB4FF}
h1{font-size:64px;line-height:1.08;letter-spacing:-.025em;font-weight:600;max-width:980px}
p{font-size:28px;color:#A6B0C3;max-width:960px;line-height:1.35;margin-top:20px}
.f{display:flex;justify-content:space-between;align-items:flex-end;font-size:24px;color:#A6B0C3}
.b{font-family:Mono;font-size:18px;letter-spacing:.06em;text-transform:uppercase;color:#F5B66A;background:#2A1E0F;border:1px solid #F5B66A;border-radius:6px;padding:4px 12px}`;

const cards = [
  { file: 'home', eyebrow: 'Data Science · Product · Applied AI', title: 'Tristen Campayne', dek: 'I solve business problems with data, experiments and applied AI. Case studies with the decision, method, evidence and limitations.' },
  { file: 'promotion-incrementality', eyebrow: 'Case study · Experimentation', title: 'Should we roll out a 10% discount?', dek: 'Planted +8% effect recovered ($28.50 vs $27.99 per user). The discount costs $37.79, so the net is −$9.29.', badge: 'Simulated outcome' },
  { file: 'application-copilot', eyebrow: 'Case study · Applied AI', title: 'An AI copilot that drafts, but never submits', dek: 'Rules first, AI last. Ground it or abstain. Never overwrite the person.' },
  { file: 'fpa-dashboard', eyebrow: 'Case study · BI', title: 'Which spending moves with profit?', dek: 'A Tableau dashboard on two decades of public-company financials. Ads track sales; R&D tracks profit.' },
  { file: 'libtech-conjoint', eyebrow: 'Case study · Product research', title: 'How should UCF design a semester laptop loan?', dek: 'Focus groups and conjoint research informed a semester-long laptop loan included in tuition.' },
  { file: 'costco-meal-prep', eyebrow: 'Case study · Product strategy', title: 'What would make a Costco meal-prep launch viable?', dek: 'An academic launch proposal, and the sales assumption that decides whether it pays off.' },
  { file: 'trader-joes', eyebrow: 'Case study · Customer research', title: 'Can a parking pilot improve the grocery trip?', dek: 'A Winter Park shopper survey and a proposed test of peak-hour signage and parking assistance.', badge: 'Group project' },
];

const requested = process.argv.slice(2);
const selected = requested.length ? cards.filter(({ file }) => requested.includes(file)) : cards;
if (requested.some((file) => !selected.some((card) => card.file === file))) {
  throw new Error('Pass a known social preview filename without its .png extension.');
}

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const c of selected) {
  await page.setContent(`<style>${css}</style><div><div class="e">${c.eyebrow}</div><h1 style="margin-top:28px">${c.title}</h1><p>${c.dek}</p></div><div class="f"><span>Tristen Campayne</span>${c.badge ? `<span class="b">${c.badge}</span>` : '<span>tcampayne.github.io</span>'}</div>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og/${c.file}.png` });
}
const icon = async (size, path) => {
  const p = await browser.newPage({ viewport: { width: size, height: size } });
  await p.setContent(`<style>${css}body{width:${size}px;height:${size}px;padding:0;border:0;background:#0A0F1E;display:grid;place-items:center;color:#E6EAF2;font-weight:700;font-size:${size * 0.44}px;letter-spacing:-.03em}</style>TC`);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path });
};
if (!requested.length) {
  await icon(180, 'public/apple-touch-icon.png');
  await icon(32, 'scripts/.favicon-32.png');
}
await browser.close();
console.log(requested.length ? 'Selected social previews written' : 'Social previews and icons written');
