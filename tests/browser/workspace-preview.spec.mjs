import { test, expect } from '@playwright/test';

const workspaces = [
  { name:'paper', title:'Paper', caption:'Write with your figures, citations, and working notes in reach.', alt:/Paper workspace.*demonstration manuscript/ },
  { name:'figure', title:'Figure', caption:'Compose the whole figure. Refine every individual part.', alt:/Figure workspace.*authored materials composition/ },
  { name:'slides', title:'Slides', caption:'Give the same figures a timeline. Build the explanation step by step.', alt:/Slides.*Plots in Motion earthquake map.*editable animation steps/ },
  { name:'library', title:'Library', caption:'A lasting collection of references, ready for every project.', alt:/Library workspace.*structural biology bibliography/ },
  { name:'reader', title:'Reader', caption:'Read closely. Keep your notes connected to the evidence.', alt:/Reader.*AlphaFold paper.*highlighted passage/ },
];

const filename = name => name === "figure" ? "figure-materials" : name;
const preview = page => page.locator('[data-workspace-preview]');
const choice = (page, name) => preview(page).locator(`[data-workspace="${name}"]`);
const settle = page => page.evaluate(() => Promise.all(document.getAnimations().map(animation => animation.finished.catch(() => {}))));

async function expectWorkspace(page, name) {
  const workspace = workspaces.find(item => item.name === name);
  const surface = preview(page);
  const current = surface.locator('.hero-image img:not([aria-hidden])');
  await expect(choice(page, name)).toHaveAttribute('aria-selected', 'true');
  await expect(surface.locator('[role="tab"][aria-selected="true"]')).toHaveCount(1);
  await expect(choice(page, name)).toHaveAttribute('tabindex', '0');
  await expect(current).toHaveAttribute('src', new RegExp(`/assets/media/${filename(name)}\\.webp$|^assets/media/${filename(name)}\\.webp$`));
  await expect(current).toHaveAttribute('alt', workspace.alt);
  await expect.poll(() => current.evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true);
  await expect(surface.locator('[data-workspace-caption]')).toHaveText(workspace.caption);
  expect(await surface.locator('[data-workspace-guide]').evaluate(a=>new URL(a.href).pathname)).toBe(`/docs/${name}.html`);
  await expect(surface.locator('[data-workspace-guide]')).toHaveAccessibleName(`Explore ${workspace.title}`);
  await expect(surface.locator('.hero-image')).toHaveAttribute('href', new RegExp(`assets/media/${filename(name)}\\.webp$`));
  await expect(surface.locator('.hero-image')).toHaveAccessibleName(`Enlarge the Flux ${workspace.title} workspace`);
  await expect(surface).not.toHaveAttribute('aria-busy', 'true');
}

test('five workspace choices keep the image, description, guide, and enlargement together', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await settle(page);
  await expect(preview(page).getByRole('tablist', { name:'Choose a Flux workspace' }).getByRole('tab')).toHaveCount(5);
  for (const workspace of workspaces) {
    await choice(page, workspace.name).click();
    await expectWorkspace(page, workspace.name);
    const opener = preview(page).locator('.hero-image');
    await opener.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.locator('#media-dialog-image')).toHaveAttribute('src', new RegExp(`assets/media/${filename(workspace.name)}\\.webp$`));
    await expect(page.locator('#media-dialog-caption')).toHaveText(`${workspace.title} in Flux. ${workspace.caption}`);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
    await expect(opener).toBeFocused();
  }
  await preview(page).locator('[data-workspace-guide]').click();
  await expect(page).toHaveURL(/\/docs\/reader.html$/);
  expect(errors).toEqual([]);
});

test('workspace choices support arrow wraparound, Home, and End with matching focus', async ({ page }) => {
  await page.goto('/');
  await settle(page);
  await choice(page, 'figure').focus();
  for (const [key, name] of [
    ['ArrowLeft', 'reader'],
    ['ArrowRight', 'figure'],
    ['ArrowRight', 'slides'],
    ['End', 'reader'],
    ['Home', 'figure'],
  ]) {
    await page.keyboard.press(key);
    await expect(choice(page, name)).toBeFocused();
    await expectWorkspace(page, name);
  }
});

test('the final workspace choice survives earlier images finishing out of order', async ({ page }) => {
  const pending = new Map();
  const releases = new Map();
  await page.route(/\/assets\/media\/(paper|slides|library)\.webp$/, async route => {
    const name = route.request().url().match(/\/(paper|slides|library)\.webp$/)[1];
    pending.set(name, route.request());
    await new Promise(resolve => releases.set(name, resolve));
    await route.continue();
  });
  try {
    // Slides may already be loading in advance of the first automatic switch.
    await page.goto('/', { waitUntil:'domcontentloaded' });
    await settle(page);
    for (const name of ['paper', 'slides', 'library']) {
      await choice(page, name).click();
      await expect.poll(() => pending.has(name)).toBe(true);
    }
    await choice(page, 'reader').click();
    await expectWorkspace(page, 'reader');
    for (const name of ['library', 'slides', 'paper']) {
      const responsePromise = page.waitForResponse(response => response.request() === pending.get(name));
      releases.get(name)();
      const response = await responsePromise;
      await response.finished();
      // Give completed image decodes their browser tasks before checking for a stale swap.
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      await expectWorkspace(page, 'reader');
    }
  } finally {
    for (const release of releases.values()) release();
    await page.unrouteAll({ behavior:'wait' });
  }
});

test('reduced motion preserves manual workspace selection without an image fade', async ({ page }) => {
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { level:1 })).toBeVisible();
  expect(await page.locator('.hero').evaluate(hero => hero.getAnimations({ subtree:true }).length)).toBe(0);
  await choice(page, 'slides').click();
  await expectWorkspace(page, 'slides');
  expect(await preview(page).locator('.hero-image img').evaluate(image => image.getAnimations().length)).toBe(0);
});

test('the pill tours the workspaces on its own until a visitor chooses one', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') });
  await page.clock.pauseAt(new Date('2026-01-01T00:00:01Z'));
  await page.goto('/#explore');
  await settle(page);
  // Freeze the outgoing layer so even a slow test runner can sample the blend.
  const pause = await page.addStyleTag({ content: '.hero-image img[aria-hidden] { animation-play-state: paused; }' });
  await expectWorkspace(page, 'figure');
  await preview(page).scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  await page.clock.runFor(2499);
  await expectWorkspace(page, 'figure');
  await page.clock.runFor(1);
  await expectWorkspace(page, 'slides');
  const outgoing = preview(page).locator('.hero-image img[aria-hidden]');
  await expect(outgoing).toHaveAttribute('src', /figure-materials\.webp$/);
  const midpoint = await outgoing.evaluate(img => {
    const [fade] = img.getAnimations();
    fade.currentTime = fade.effect.getTiming().duration / 2;
    const opacity = Number(getComputedStyle(img).opacity);
    fade.finish();
    return opacity;
  });
  expect(midpoint).toBeCloseTo(0.5, 1);
  await expect(outgoing).toHaveCount(0);
  await pause.evaluate(style => style.remove());
  await page.clock.runFor(2500);
  await expectWorkspace(page, 'paper');
  // The indicator follows the active mode.
  await expect(preview(page).locator('[role="tablist"]')).toHaveAttribute('style', /--mi:\s*2/);
  await choice(page, 'library').click();
  await expectWorkspace(page, 'library');
  await page.mouse.move(0, 0);
  await page.clock.runFor(15000);
  await expectWorkspace(page, 'library');
});

test('reduced motion never starts the tour', async ({ page }) => {
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.clock.install();
  await page.goto('/');
  await page.clock.runFor(10000);
  await expectWorkspace(page, 'figure');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled:false });

  test('the Figure image and workspace guide remain usable while unavailable choices stay hidden', async ({ page }) => {
    await page.goto('/');
    const surface = preview(page);
    await expect(surface.locator('.workspace-choices')).toBeHidden();
    await expect(surface.getByRole('button')).toHaveCount(0);
    await expect(surface.getByRole('tab')).toHaveCount(0);
    await expectWorkspace(page, 'figure');
    await surface.locator('[data-workspace-guide]').click();
    await expect(page).toHaveURL(/\/docs\/figure.html$/);
    await page.goto('/');
    await surface.locator('.hero-image').click();
    await expect(page).toHaveURL(/\/assets\/media\/figure-materials\.webp$/);
    await expect.poll(() => page.locator('img').evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true);
  });
});
