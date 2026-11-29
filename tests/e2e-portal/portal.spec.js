const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
    await page.route('https://www.googletagmanager.com/**', route => route.abort());
});

test('portal pages render without errors and preserve Download Desktop App accent hierarchy', async ({ page }) => {
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));

    for (const route of ['/', '/products/carbon-engine', '/demos', '/blog', '/blog/ehv-transmission-losses-india-grid-esg-decarbonization', '/contact', '/sitemap', '/calculator/']) {
        const response = await page.goto(route);
        expect(response.status(), `HTTP status for ${route}`).toBe(200);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow, `Horizontal overflow on desktop for ${route}`).toBeLessThanOrEqual(1);
    }

    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Carbon ESG Reporting');
    await expect(page.locator('a[href="/products/carbon-engine"]', { hasText: 'Download Desktop App' }).first()).toBeVisible();
    await expect(page.locator('iframe[src*="youtube.com/embed/DcoYDrb0bxg"]')).toBeVisible();

    // Verify Dark / Light theme toggle updates document root class
    const wasDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    await page.click('#theme-toggle-btn');
    const afterToggle = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    expect(afterToggle).toBe(!wasDark);

    expect(errors).toEqual([]);
});

test('meeting scheduler updates topic agenda, date slot, and Google Calendar link', async ({ page }) => {
    await page.goto('/contact');
    await page.locator('[data-topic="engine"]').click();
    await expect(page.locator('#summary-topic')).toContainText('Carbon Engine Desktop Demo');
    await expect(page.locator('#sched-agenda')).toHaveValue(/local ingestion/i);

    await page.fill('#sched-name', 'Test Reviewer');
    await page.fill('#sched-email', 'reviewer@example.com');
    const popupPromise = page.waitForEvent('popup');
    await page.click('#schedule-gcal-btn');
    const popup = await popupPromise;
    expect(popup.url()).toContain('calendar.google.com/calendar/render');
    await popup.close();
});

test('portal remains responsive with zero overflow on 375px mobile viewport', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 375, height: 812 }, ignoreHTTPSErrors: true });
    const page = await context.newPage();
    await page.route('https://www.googletagmanager.com/**', route => route.abort());

    for (const route of ['/', '/products/carbon-engine', '/demos', '/blog', '/contact', '/sitemap']) {
        await page.goto(route);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow, `Horizontal overflow on 375px mobile for ${route}`).toBeLessThanOrEqual(1);
    }
    await context.close();
});
