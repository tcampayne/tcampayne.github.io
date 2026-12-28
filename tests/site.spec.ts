import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const projectPages = [
  '/projects/promotion-incrementality/',
  '/projects/application-copilot/',
  '/projects/fpa-dashboard/',
  '/projects/libtech-conjoint/',
  '/projects/costco-meal-prep/',
  '/projects/trader-joes/',
];
const pages = ['/', ...projectPages, '/how-i-built-this-site/', '/404.html'];

for (const path of pages) {
  test.describe(path, () => {
    test('has no automatically detectable WCAG 2.2 AA violations', async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.length} node(s)`)).toEqual([]);
    });

    test('has one h1, a title, description, canonical and OG image', async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page).toHaveTitle(/Tristen Campayne/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{40,}/);
      if (path === '/404.html') await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
      else await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /^https:\/\/tcampayne\.github\.io\//);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/og\/.+\.png$/);
    });

    test('does not scroll horizontally at 320px', async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 800 });
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });

    test('all internal links and assets resolve', async ({ page, request }) => {
      await page.goto(path);
      const urls = await page.evaluate(() => [
        ...Array.from(document.querySelectorAll('a[href]')).map((a) => (a as HTMLAnchorElement).href),
        ...Array.from(document.querySelectorAll('img[src], link[rel~="icon"], link[rel="apple-touch-icon"]')).map((e) => (e as HTMLImageElement).src || (e as HTMLLinkElement).href),
      ]);
      const origin = new URL(page.url()).origin;
      const internal = [...new Set(urls.filter((u) => u.startsWith(origin)).map((u) => u.split('#')[0]))];
      for (const u of internal) {
        const res = await request.get(u);
        expect(res.status(), u).toBeLessThan(400);
      }
    });
  });
}

test('skip link moves focus to main content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test('every simulated number on the Promotion page sits next to a Simulated badge', async ({ page }) => {
  await page.goto('/projects/promotion-incrementality/');
  const metrics = page.locator('figure.metric');
  await expect(metrics).toHaveCount(3);
  for (const m of await metrics.all()) await expect(m.getByText('Simulated outcome')).toBeVisible();
  await expect(page.locator('figure.chart').getByText('Simulated outcome')).toBeVisible();
});

test('chart has an accessible data table built from the same numbers', async ({ page }) => {
  await page.goto('/projects/promotion-incrementality/');
  await page.locator('figure.chart').getByText('View data table').click();
  const table = page.locator('figure.chart table');
  await expect(table).toContainText('+$28.50');
  await expect(table).toContainText('$37.79');
  await expect(table).toContainText('−$9.29');
});

test('home passes the 30-second test above the fold on desktop', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop');
  await page.goto('/');
  const fold = page.viewportSize()!.height;
  for (const loc of [page.locator('.wordmark'), page.locator('h1'), page.getByRole('link', { name: /LinkedIn/ }).first()]) {
    const box = await loc.boundingBox();
    expect(box && box.y < fold, 'visible above the fold').toBeTruthy();
  }
});

test('weekly chart table matches the verified weekly means', async ({ page }) => {
  await page.goto('/projects/promotion-incrementality/');
  const fig = page.locator('figure.wk').first();
  await fig.getByText('View data table').click();
  const rows = fig.locator('tbody tr');
  await expect(rows).toHaveCount(12);
  await expect(rows.nth(6)).toContainText('$107.60');
  await expect(rows.nth(6)).toContainText('$116.33');
  await expect(rows.nth(6)).toContainText('Post');
  await expect(rows.nth(5)).toContainText('Pre');
});

for (const path of pages) {
  test(`${path} every image actually loads (decoded, non-zero size) after scrolling`, async ({ page }) => {
    await page.goto(path);
    const imgs = page.locator('img');
    for (const img of await imgs.all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  });
}

test('Promotion reports both populations with verified values and labels net as revenue, not profit', async ({ page }) => {
  await page.goto('/projects/promotion-incrementality/');
  const pop = page.getByRole('region', { name: /active cohort and the full randomized cohort/ });
  await expect(pop).toContainText('55,102');
  await expect(pop).toContainText('61,863');
  await expect(pop).toContainText('+$25.36');
  await expect(pop).toContainText('$20.89 to $29.84');
  await expect(pop).toContainText('−$8.29');
  await expect(page.locator('figure.metric').filter({ hasText: 'Net revenue impact' })).toContainText('−$9.29');
  await expect(page.locator('main')).not.toContainText('Net per user');
  await expect(page.locator('main')).toContainText('not profit');
});

test('Copilot surfaces four capabilities, approved ownership, and requires confirmation for unverified experience', async ({ page }) => {
  await page.goto('/projects/application-copilot/');
  const caps = page.getByRole('list', { name: 'Core capabilities' });
  for (const c of ['Evidence-grounded AI', 'Deterministic routing', 'Evaluation framework', 'Human oversight']) await expect(caps).toContainText(c);
  const main = page.locator('main');
  await expect(main).toContainText('AI coding agents generated most of the implementation code.');
  await expect(main).not.toContainText('reviewed every change');
  await expect(main).toContainText('isn’t answered “yes” by default');
  await expect(main).toContainText('outlined as default fills, not confirmed facts');
});

test('case-study mobile order: findings and visuals come before the key-facts panel', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile');
  for (const path of projectPages) {
    await page.goto(path);
    const lead = await page.locator('.cs-lead').boundingBox();
    const aside = await page.locator('.case-aside').boundingBox();
    expect(lead!.y, path).toBeLessThan(aside!.y);
  }
});

test('all six projects are listed and Costco links to the shopper research case', async ({ page }) => {
  await page.goto('/#work');
  await expect(page.locator('#work article h3 a')).toHaveText([
    'Promotion Incrementality & Causal Inference',
    'AI Application Copilot',
    'FP&A Profitability Dashboard',
    'LibTech Conjoint & Pricing Analysis',
    'Costco Capital Budgeting & Launch Strategy',
    'Trader Joe’s Shopper Research',
  ]);
  const costco = page.getByRole('link', { name: /Costco Capital Budgeting & Launch Strategy/ });
  await expect(costco).toHaveCount(1);
  await costco.click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('What would make a Costco meal-prep launch viable?');
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toContainText('Costco Capital Budgeting & Launch Strategy');
  await expect(page.getByRole('navigation', { name: 'More projects' }).getByRole('link', { name: /Next.*Trader Joe’s/ })).toHaveAttribute('href', '/projects/trader-joes/');
  await page.getByRole('link', { name: /Previous.*LibTech/ }).click();
  await expect(page.getByRole('navigation', { name: 'More projects' }).getByRole('link', { name: /FP&A Profitability Dashboard/ })).toBeVisible();
});

test('break-even map starts at the published result and responds to keyboard, drag and reset', async ({ page }) => {
  await page.goto('/');
  const map = page.getByRole('region', { name: 'Would this discount pay for itself?' });
  const net = map.locator('[data-net]');
  await expect(net).toHaveText('−$9.29');
  await expect(map).toContainText('needs a lift of 11.1%');
  await expect(map.getByText('Simulated outcome', { exact: true })).toBeVisible();
  await expect(map).toContainText('The study simulated a 10% discount');
  await expect(map).toContainText('excludes costs beyond the discount');

  const discount = map.getByRole('slider', { name: /Discount/ });
  await discount.focus();
  await page.keyboard.press('Home');
  await expect(net).toHaveText('+$28.50');
  await expect(discount).toHaveAttribute('aria-valuetext', /pays for itself/);
  await map.getByRole('button', { name: 'Back to my result' }).click();
  await expect(net).toHaveText('−$9.29');

  const plot = map.locator('[data-plot]');
  await plot.scrollIntoViewIfNeeded();
  const box = (await plot.boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.6);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.25, box.y + box.height * 0.2, { steps: 4 });
  await page.mouse.up();
  // 5% off with a 20% lift: 349.37 * (0.20 - 0.05 * 1.20) = +$48.91
  await expect(map.locator('[data-dout]')).toHaveText('5%');
  await expect(net).toContainText('+$4');
});

test('background motion can be paused and stays still under reduced motion', async ({ page }) => {
  await page.goto('/');
  const toggle = page.locator('[data-motion]');
  await expect(toggle).toHaveAccessibleName('Pause background motion');
  await toggle.click();
  await expect(toggle).toHaveAccessibleName('Play background motion');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(toggle).toBeHidden();
});

test('Costco simulator reproduces the workbook and finds the thin margin', async ({ page }) => {
  await page.goto('/projects/costco-meal-prep/');
  const sim = page.getByRole('region', { name: 'Would you fund this launch?' });
  const npv = sim.locator('[data-npv]');
  await expect(npv).toHaveText('+$32.03M');
  await sim.getByRole('button', { name: 'Sell 3 fewer multipacks' }).click();
  await expect(npv).toHaveText(/^−/);
  await expect(sim).toContainText('misses the 20% hurdle');
  await sim.getByRole('button', { name: 'Our base case' }).click();
  await sim.getByRole('slider', { name: /Food-court/ }).fill('25'); // worst-case food-court volume, as in model.py
  await expect(npv).toHaveText('−$2.49M');
});

test('LibTech builder scores the two designs from published utilities', async ({ page }) => {
  await page.goto('/projects/libtech-conjoint/');
  const b = page.getByRole('region', { name: 'Design your own laptop loan' });
  await expect(b.locator('[data-score]')).toHaveText('+47.1');
  await expect(b).toContainText('This is our original concept');
  await b.getByRole('button', { name: 'What we recommended' }).click();
  await expect(b.locator('[data-score]')).toHaveText('+151.2');
  await expect(b).toContainText('This is what we recommended');
  await b.getByRole('radio', { name: '$20 per week' }).check();
  await expect(b).toContainText('Your design');
});

test('new case studies link to accessible evidence and serve their social previews', async ({ page, request }) => {
  const checks = [
    {
      path: '/projects/libtech-conjoint/',
      link: 'See modeled preference',
      values: ['44.92%', '57.02%', '$37.08'],
    },
    {
      path: '/projects/costco-meal-prep/',
      link: 'See the demand sensitivity',
      values: ['+$32.03M', '−$71.58M'],
    },
  ];
  for (const { path, link, values } of checks) {
    await page.goto(path);
    const evidence = page.getByRole('link', { name: link });
    const hash = await evidence.getAttribute('href');
    expect(hash).toMatch(/^#/);
    await evidence.click();
    const figure = page.locator(`${hash} figure`);
    await expect(figure).toBeVisible();
    for (const value of values) await expect(figure).toContainText(value);

    const image = await page.locator('meta[property="og:image"]').getAttribute('content');
    const response = await request.get(new URL(image!).pathname);
    expect(response.ok()).toBeTruthy();
    expect(response.headers()['content-type']).toContain('image/png');
  }
});

test('Promotion page includes the break-even map without a link to itself', async ({ page }) => {
  await page.goto('/projects/promotion-incrementality/');
  const map = page.getByRole('region', { name: 'Would this discount pay for itself?' });
  await expect(map.locator('[data-net]')).toHaveText('−$9.29');
  await expect(map.getByRole('link')).toHaveCount(0);
});

test('Copilot demo answers only from confirmed facts, keeps edits and leaves the rest to the person', async ({ page }) => {
  await page.goto('/projects/application-copilot/');
  const demo = page.getByRole('region', { name: 'Try the copilot' });
  const snow = demo.getByLabel('Do you have experience with Snowflake?');
  await demo.getByRole('button', { name: 'Fill the form' }).click();
  await expect(demo.getByLabel(/Which tools/)).toHaveValue('Tableau');
  await expect(snow).toHaveValue('');
  await expect(demo.getByRole('status')).toHaveText('2 filled by the copilot. 4 need you.');
  await demo.getByRole('checkbox', { name: 'Snowflake' }).check();
  await expect(snow).toHaveValue('Yes');
  await snow.fill('A little');
  await demo.getByRole('button', { name: 'Fill the form' }).click();
  await expect(snow).toHaveValue('A little');
  await expect(demo.getByLabel('Typed signature')).toHaveValue('');
  await demo.getByRole('button', { name: 'Start over' }).click();
  await expect(demo.getByRole('checkbox', { name: 'Tableau' })).toBeChecked();
  await expect(demo.getByRole('checkbox', { name: 'Snowflake' })).not.toBeChecked();
  await expect(snow).toHaveValue('');
  await demo.getByRole('button', { name: 'Fill the form' }).click();
  await expect(demo.getByLabel(/Which tools/)).toHaveAccessibleDescription('Simulated AI selection from confirmed facts');
  const axe = await new AxeBuilder({ page }).include('.demo').analyze();
  expect(axe.violations.map((v) => v.id)).toEqual([]);
});

test('FP&A links to the live Tableau dashboard and states no unverified-source restriction', async ({ page }) => {
  await page.goto('/projects/fpa-dashboard/');
  await expect(page.locator('main a[href^="https://public.tableau.com/views/Company_Performance_Dashboard/"]')).toHaveCount(1);
  await expect(page.locator('main')).not.toContainText('offline');
  await expect(page.locator('main')).toContainText('original provider isn’t documented');
});

test('Copilot: "fills only what it can verify" is scoped to the configuration shown', async ({ page }) => {
  await page.goto('/projects/application-copilot/');
  await expect(page.locator('main')).toContainText('In the evidence-grounded configuration shown on this page, the copilot fills only what it can verify');
});

test('FP&A screenshots are shown whole (dashboard aspect ratio, not a cropped strip)', async ({ page }) => {
  await page.goto('/projects/fpa-dashboard/');
  for (const img of await page.locator('figure.shot img').all()) {
    await img.scrollIntoViewIfNeeded();
    const ratio = await img.evaluate((el: HTMLImageElement) => el.naturalWidth / el.naturalHeight);
    expect(ratio).toBeGreaterThan(1.4);
    expect(ratio).toBeLessThan(1.8);
  }
});
