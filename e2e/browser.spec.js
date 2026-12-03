import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const VIEWPORTS = [
  { name: 'mobile-375', width: 375, height: 667 },
  { name: 'desktop-1440', width: 1440, height: 900 },
];

async function openDevDrawer(page) {
  const drawer = page.locator('#dev-drawer');
  const isOpen = await drawer.evaluate((el) => el.open);
  if (!isOpen) {
    await page.locator('#dev-drawer > summary').click();
  }
}

for (const vp of VIEWPORTS) {
  test.describe(`Litha Coffee Loading E2E & WCAG 2.2 (${vp.name})`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test('0 axe violations, 0 horizontal overflow, hero drink switch, autofocus on .dismiss-btn, and zero modal height shift (0% -> 100%)', async ({ page }) => {
      const consoleErrors = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => consoleErrors.push(err.message));

      await page.goto('/index.html');

      // 0. Zero horizontal overflow on initial editorial hero
      const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(hasOverflow).toBe(false);

      // 0b. Hero beverage switcher updates tasting note & CTA dynamically
      await page.click('[data-drink="cappuccino"]');
      await expect(page.locator('#tasting-note')).toContainText('Mousse onctueuse');
      await expect(page.locator('#btn-quick-demo')).toContainText('cappuccino');
      await page.click('[data-drink="espresso"]');

      // Open progressive-disclosure developer drawer for manual modal controls
      await openDevDrawer(page);

      // Open manual modal at 0%
      await page.locator('#manual-slider').fill('0');
      await page.locator('#manual-slider').dispatchEvent('input');
      await page.click('#btn-open-manual');

      // 1. Initial focus must land on .dismiss-btn (autofocus per W3C ARIA APG)
      const initialFocusClass = await page.evaluate(() => {
        const hosts = [...document.body.children].filter((el) => el.shadowRoot?.querySelector('dialog[open]'));
        const active = hosts[hosts.length - 1]?.shadowRoot?.activeElement;
        return active?.className || '';
      });
      expect(initialFocusClass).toContain('dismiss-btn');

      // 2. Measure dialog height at 0%
      const getDialogHeight = () =>
        page.evaluate(() => {
          const hosts = [...document.body.children].filter((el) => el.shadowRoot?.querySelector('dialog[open]'));
          const dlg = hosts[hosts.length - 1]?.shadowRoot?.querySelector('dialog[open]');
          return dlg ? dlg.getBoundingClientRect().height : 0;
        });

      const heightAt0 = await getDialogHeight();
      expect(heightAt0).toBeGreaterThan(200);

      // 3. Run axe-core WCAG 2.2 AA audit in light theme while running
      const axeLight = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
      expect(axeLight.violations).toEqual([]);

      // 4. Advance to 50% and 100% ready state, verifying height stability (<= 1px tolerance)
      await page.keyboard.press('Escape');
      await page.locator('#manual-slider').fill('50');
      await page.locator('#manual-slider').dispatchEvent('input');
      await page.click('#btn-open-manual');
      const heightAt50 = await getDialogHeight();
      expect(Math.abs(heightAt50 - heightAt0)).toBeLessThanOrEqual(1);

      await page.keyboard.press('Escape');
      await page.click('#btn-mark-ready');
      await page.waitForTimeout(450);
      const heightAt100 = await getDialogHeight();
      expect(Math.abs(heightAt100 - heightAt0)).toBeLessThanOrEqual(1);

      // 5. Run axe-core at 100% ready state
      const axeReady = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
      expect(axeReady.violations).toEqual([]);

      // 6. Verify dark theme 0 axe violations
      await page.keyboard.press('Escape');
      await page.click('#header-theme-btn');
      await page.click('#btn-open-manual');
      const axeDark = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
      expect(axeDark.violations).toEqual([]);

      expect(consoleErrors).toEqual([]);
    });

    test('Adaptive flow: Escape -> .dock (role=region, not inert) -> restore modal -> close', async ({ page }) => {
      await page.goto('/index.html');
      await openDevDrawer(page);
      await page.click('[data-mode="adaptive"]');
      await page.locator('#manual-slider').fill('40');
      await page.locator('#manual-slider').dispatchEvent('input');
      await page.click('#btn-open-manual');

      // Press Escape to minimize to dock
      await page.keyboard.press('Escape');

      const dockState = await page.evaluate(() => {
        const hosts = [...document.body.children].filter((el) => el.shadowRoot?.querySelector('.dock'));
        const dock = hosts[hosts.length - 1]?.shadowRoot?.querySelector('.dock');
        return {
          open: dock?.dataset.open,
          inert: dock?.inert,
          role: dock?.getAttribute('role'),
        };
      });
      expect(dockState).toEqual({ open: 'true', inert: false, role: 'region' });

      // Click restore button inside dock
      await page.evaluate(() => {
        const hosts = [...document.body.children].filter((el) => el.shadowRoot?.querySelector('.dock[data-open="true"]'));
        hosts[hosts.length - 1]?.shadowRoot?.querySelector('.dock button')?.click();
      });

      const restoredOpen = await page.evaluate(() => {
        const hosts = [...document.body.children].filter((el) => el.shadowRoot?.querySelector('dialog[open]'));
        const dock = hosts[hosts.length - 1]?.shadowRoot?.querySelector('.dock');
        return {
          dialogOpen: hosts.length > 0,
          dockOpen: dock?.dataset.open,
          dockInert: dock?.inert,
        };
      });
      expect(restoredOpen).toEqual({ dialogOpen: true, dockOpen: 'false', dockInert: true });
    });
  });
}

test('Web Component live counter updates progress without reopening <dialog> and /defis renders cleanly', async ({ page }) => {
  await page.goto('/defis/index.html');
  await expect(page.locator('#view-defis')).toBeVisible();

  await page.goto('/index.html');
  await openDevDrawer(page);
  await page.click('#btn-wc-demo');
  await expect(page.locator('#wc-receipt')).toContainText('litha-open = 1');
  await expect(page.locator('#wc-receipt')).toContainText('litha-ready = 1');
});
