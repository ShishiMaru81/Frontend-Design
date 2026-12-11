import { expect, test } from '@playwright/test'

const viewports = [
  { width: 375, height: 812 }, { width: 390, height: 844 }, { width: 430, height: 932 },
  { width: 768, height: 1024 }, { width: 1024, height: 768 }, { width: 1280, height: 900 },
  { width: 1440, height: 900 }, { width: 1920, height: 1080 },
]
const captureWidths = new Set([390, 768, 1440, 1920])

for (const viewport of viewports) {
  test(`all regions render at ${viewport.width}px`, async ({ page }, info) => {
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.setViewportSize(viewport)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Cheapest SMM Panel')
    await expect(page.locator('header, main > section, footer')).toHaveCount(20)
    const socialGlass = page.locator('.hero-social-glass')
    await expect.poll(() => socialGlass.locator('img').evaluate((marks) => marks.naturalWidth)).toBe(542)
    const socialBottom = await socialGlass.evaluate((panel) => panel.getBoundingClientRect().bottom)
    const heroBottom = await page.locator('.hero').evaluate((hero) => hero.getBoundingClientRect().bottom)
    expect(socialBottom).toBeLessThan(heroBottom)
    const readiness = await page.evaluate(async () => {
      for (const image of document.images) image.loading = 'eager'
      await document.fonts.ready
      const images = [...document.images]
      await Promise.all(images.map((image) => image.decode().catch(() => {})))
      return {
        broken: images.filter((image) => !image.naturalWidth).map((image) => image.currentSrc),
        overflow: document.documentElement.scrollWidth - innerWidth,
        regions: [...document.querySelectorAll('header, main > section, footer')].map((element) => {
          const { y, width, height } = element.getBoundingClientRect()
          return { name: element.getAttribute('aria-label') ?? element.id ?? element.className, y, width, height }
        }),
      }
    })
    expect(readiness.broken).toEqual([])
    expect(readiness.overflow).toBeLessThanOrEqual(1)
    expect(errors).toEqual([])
    if (captureWidths.has(viewport.width)) {
      await page.screenshot({ path: info.outputPath('first-viewport.png'), animations: 'disabled' })
      await page.screenshot({ path: info.outputPath('full-page.png'), animations: 'disabled', fullPage: true })
      await info.attach('region geometry', {
        body: JSON.stringify(readiness.regions, null, 2),
        contentType: 'application/json',
      })
    }
  })
}

test('desktop tabs, theme, and account dialog are keyboard accessible', async ({ page }) => {
  await page.goto('/')
  const lightTheme = page.getByRole('switch', { name: 'Light theme' })
  await lightTheme.click()
  await expect(lightTheme).toBeChecked()
  await page.reload()
  await expect(lightTheme).toBeChecked()
  await lightTheme.click()
  await expect(lightTheme).not.toBeChecked()

  const signIn = page.getByRole('button', { name: 'Sign In', exact: true })
  await signIn.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(signIn).toBeFocused()

  const facebook = page.getByRole('tab', { name: 'Facebook', exact: true })
  await facebook.focus()
  await facebook.press('ArrowRight')
  await expect(page.getByRole('tab', { name: 'Instagram', exact: true })).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel')).toContainText('Instagram SMM Panel Services')
  await page.keyboard.press('Home')
  await expect(facebook).toHaveAttribute('aria-selected', 'true')
})

for (const width of [1440, 390]) {
  test.describe(`hero, theme, and Services motion at ${width}px`, () => {
    const touch = width === 390
    test.use({ viewport: { width, height: 844 }, isMobile: touch, hasTouch: touch })

    test('plays the hero once and animates the visible controls', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'no-preference' })
      await page.addInitScript(() => {
        document.addEventListener('animationstart', (event) => {
          if (event.animationName === 'chart-glow') event.target.dataset.started = 'true'
          if (event.animationName === 'globe-signal') event.target.dataset.started = 'true'
        })
        document.addEventListener('animationiteration', (event) => {
          if (event.animationName === 'globe-signal') event.target.dataset.looped = 'true'
        })
        document.addEventListener('transitionrun', (event) => {
          if (event.target.matches('.theme-thumb') && event.propertyName === 'transform') {
            event.target.dataset.moved = 'true'
          }
        })
      })
      await page.goto('/')
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      const glow = page.locator('.hero-chart-light')
      await expect(glow).toHaveAttribute('data-started', 'true')
      await expect(glow).toHaveCSS('animation-iteration-count', '1')
      await expect(glow).toHaveCSS('opacity', '0')
      const routes = page.locator(touch ? '.hero-network-mobile' : '.hero-network-desktop')
      const ray = routes.locator('.hero-network-ray').first()
      await expect(routes.locator('.hero-network-ray')).toHaveCount(touch ? 4 : 6)
      const directions = await routes.locator('.hero-network-ray').evaluateAll((rays) => rays.map((path) => {
        const start = path.getPointAtLength(0)
        const end = path.getPointAtLength(path.getTotalLength())
        return { x: Math.sign(end.x - start.x), y: Math.sign(end.y - start.y) }
      }))
      expect(directions.map(({ x }) => x)).toEqual(expect.arrayContaining([-1, 1]))
      expect(directions.map(({ y }) => y)).toEqual(expect.arrayContaining([-1, 1]))
      await expect(ray).toHaveAttribute('data-started', 'true')
      await expect(ray).toHaveCSS('animation-play-state', 'running')
      await expect(ray).toHaveCSS('animation-iteration-count', 'infinite')
      await expect.poll(() => ray.evaluate((element) =>
        parseFloat(getComputedStyle(element).strokeDashoffset))).toBeLessThan(0)

      const activate = (control) => touch ? control.tap() : control.click()
      await ray.evaluate((element) => {
        const animation = element.getAnimations()[0]
        const { duration, delay } = animation.effect.getTiming()
        animation.currentTime = duration + delay - 100
      })
      await expect(ray).toHaveAttribute('data-looped', 'true')
      await activate(page.getByRole('button', { name: 'Pause globe animation' }))
      await expect(ray).toHaveCSS('animation-play-state', 'paused')
      await activate(page.getByRole('button', { name: 'Play globe animation' }))
      await expect(ray).toHaveCSS('animation-play-state', 'running')

      const toggle = page.getByRole('switch', { name: 'Light theme' })
      const thumb = toggle.locator('.theme-thumb')
      await activate(toggle)
      await expect(toggle).toBeChecked()
      await expect(thumb).toHaveAttribute('data-moved', 'true')
      await expect(thumb).toHaveCSS('transform', 'matrix(1, 0, 0, 1, -30, 0)')
      await expect(toggle.locator('.theme-moon')).toHaveCSS('opacity', '1')
      await activate(toggle)
      await expect(thumb).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)')

      const tabs = page.getByRole('tablist', { name: 'Social platforms' })
      await activate(tabs.getByRole('tab', { name: 'Instagram' }))
      await expect(ray).toHaveCSS('animation-play-state', 'paused')
      await expect(tabs).toHaveAttribute('data-selection-motion', 'slide')
      await expect(page.getByRole('tabpanel').getByRole('heading')).toContainText('Instagram')
      await expect(page.locator('.service-artwork-frame')).toHaveCount(1)

      await activate(tabs.getByRole('tab', { name: 'TikTok' }))
      await activate(tabs.getByRole('tab', { name: 'Telegram' }))
      await expect(tabs).toHaveAttribute('data-selection-motion', 'fade')
      await expect(tabs.getByRole('tab', { name: 'Telegram' }).locator('.service-tab-highlight')).toHaveCSS('opacity', '1')
      await expect(page.getByRole('tabpanel').getByRole('heading')).toContainText('Telegram')
      await expect(page.locator('.service-artwork-frame')).toHaveCount(1)
    })
  })
}

test('reduced motion keeps the hero, service selection, and switch steady', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('.hero-chart-glow')).toBeHidden()
  const network = page.locator('.hero-network')
  await expect(network.locator('.hero-network-track').first()).toBeVisible()
  expect(await network.evaluate((element) => element.getAnimations({ subtree: true }).length)).toBe(0)
  await expect(page.getByRole('button', { name: 'Pause globe animation' })).toBeHidden()
  const toggle = page.getByRole('switch', { name: 'Light theme' })
  await toggle.click()
  await expect(toggle).toBeChecked()
  await expect(toggle.locator('.theme-thumb')).toHaveCSS('transition-duration', '0s')
  await expect(toggle.locator('.theme-thumb')).toHaveCSS('transform', 'matrix(1, 0, 0, 1, -30, 0)')
  const tabs = page.getByRole('tablist', { name: 'Social platforms' })
  await tabs.getByRole('tab', { name: 'Instagram' }).click()
  await expect(tabs).toHaveAttribute('data-selection-motion', 'instant')
  await expect(page.getByRole('tabpanel').getByRole('heading')).toContainText('Instagram')
})

test('payment badges orbit, pause in place, and respect reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const scene = page.getByRole('img', { name: /payment methods include/i })
  const badge = scene.locator('[data-badge="nexuspay"]')
  const playState = () => badge.evaluate((element) => element.getAnimations()[0]?.playState ?? 'idle')

  await expect.poll(playState).toBe('idle')
  await scene.scrollIntoViewIfNeeded()
  await expect.poll(playState).toBe('running')
  const left = (await badge.boundingBox()).x
  await expect.poll(async () => Math.abs((await badge.boundingBox()).x - left)).toBeGreaterThan(3)

  await page.getByRole('button', { name: 'Pause payment animation' }).press('Enter')
  await expect.poll(playState).toBe('paused')
  const pausedAt = await badge.boundingBox()
  await expect(page.getByRole('button', { name: 'Play payment animation' })).toBeFocused()
  expect(await badge.boundingBox()).toEqual(pausedAt)
  await page.getByRole('button', { name: 'Play payment animation' }).press('Enter')
  await expect.poll(playState).toBe('running')

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await expect.poll(playState).toBe('paused')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect.poll(playState).toBe('idle')
  await expect(page.getByRole('button', { name: 'Pause payment animation' })).toBeHidden()
  await scene.scrollIntoViewIfNeeded()
  await expect.poll(playState).toBe('idle')
})

for (const width of [1440, 390]) {
  test(`country timeline reveals once in scroll order at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 })
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    await page.goto('/')
    const timeline = page.locator('#countries .timeline')
    const rows = timeline.getByRole('listitem')
    await expect(rows).toHaveCount(4)
    await expect(timeline.locator('[data-revealed="true"]')).toHaveCount(0)

    for (const [index, country] of ['USA', 'India', 'Bangladesh', 'UK'].entries()) {
      const row = rows.nth(index)
      await row.locator('.timeline-node').evaluate((node) => window.scrollBy({
        top: node.getBoundingClientRect().top - (innerHeight - 140),
        behavior: 'instant',
      }))
      await expect(timeline.locator('[data-revealed="true"]')).toHaveCount(index + 1)
      await expect(row.getByRole('heading')).toContainText(country)
      await expect(row.locator('.country-card')).toHaveCSS('opacity', '1')
      await expect(row.locator('.country-card')).toHaveCSS('transform', 'none')
      if (index > 0) {
        const track = rows.nth(index - 1).locator('.timeline-track')
        const node = await row.locator('.timeline-node').boundingBox()
        const rail = await track.boundingBox()
        expect(rail.x + rail.width / 2).toBeCloseTo(node.x + node.width / 2, 0)
        expect(rail.y + rail.height).toBeCloseTo(node.y + node.height / 2, 0)
      }
    }

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await rows.first().scrollIntoViewIfNeeded()
    await expect(timeline.locator('[data-revealed="true"]')).toHaveCount(4)
    expect(await timeline.evaluate((element) => element.getAnimations({ subtree: true }).length)).toBe(0)
  })
}

test('reduced motion shows the countries timeline fully before scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const timeline = page.locator('#countries .timeline')
  await expect(timeline.locator('.country-card').first()).toHaveCSS('transform', 'none')
  await expect(timeline.locator('.country-card').last()).toHaveCSS('opacity', '1')
  expect(await timeline.locator('.timeline-track').first().evaluate(
    (rail) => getComputedStyle(rail, '::after').transform,
  )).toBe('none')
  await timeline.scrollIntoViewIfNeeded()
  expect(await timeline.evaluate((element) => element.getAnimations({ subtree: true }).length)).toBe(0)
})

test('a quick scroll keeps overlapping country reveals in order', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 844 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const timeline = page.locator('#countries .timeline')
  await timeline.evaluate((element) => {
    element.addEventListener('animationstart', (event) => {
      if (event.animationName === 'timeline-pulse') {
        const index = Array.from(element.children).indexOf(event.target.parentElement)
        element.dataset.pulseOrder = (element.dataset.pulseOrder ?? '') + index
      }
    })
    window.scrollBy({
      top: element.getBoundingClientRect().top - 125,
      behavior: 'instant',
    })
  })
  await expect(timeline.locator('[data-revealed="true"]')).toHaveCount(3)
  await timeline.locator('.timeline-node').last().evaluate((node) => window.scrollBy({
    top: node.getBoundingClientRect().top - (innerHeight - 140),
    behavior: 'instant',
  }))
  await expect(timeline).toHaveAttribute('data-pulse-order', '0123')
})

test.describe('mobile touch and keyboard', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })

  test('navigation, disclosures, and carousels respond with reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    const menu = page.getByRole('button', { name: 'Open menu' })
    await menu.tap()
    await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toHaveCount(0)
    await expect(menu).toBeFocused()
    await menu.tap()
    await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Service', exact: true }).click()
    await expect(page).toHaveURL(/#services$/)

    const faq = page.getByRole('region', { name: 'Frequently asked questions' })
    const rows = faq.locator('details')
    await expect(rows.nth(0)).toHaveAttribute('open', '')
    await rows.nth(2).locator('summary').click()
    await expect(rows.nth(2)).toHaveAttribute('open', '')
    await expect(rows.nth(0)).not.toHaveAttribute('open', '')
    await rows.nth(2).locator('summary').press('Enter')
    await expect(rows.nth(2)).not.toHaveAttribute('open', '')

    const featureRail = page.getByLabel('features cards', { exact: true })
    await page.getByRole('button', { name: 'Next features', exact: true }).click()
    await expect.poll(() => featureRail.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0)
    await page.getByRole('button', { name: 'Next testimonials', exact: true }).click()
    await expect.poll(async () => Number(await page.getByRole('slider', { name: 'Testimonial position' }).inputValue())).toBeGreaterThan(0)
  })
})
