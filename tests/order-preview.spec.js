import { expect, test } from '@playwright/test'

test('the desktop walkthrough runs from keyboard selection to delivery', async ({ page }) => {
  await page.goto('/#order-steps')
  const section = page.getByRole('region', { name: 'How to use the SMM panel' })
  await expect(section.getByRole('listitem')).toHaveCount(5)
  await expect(section.getByRole('button', { name: 'Get Started' })).toBeVisible()
  const trigger = section.getByRole('button', { name: 'Preview an order' })
  await trigger.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Preview an order' })
  await expect(dialog.getByText('Sample walkthrough')).toBeVisible()
  const start = dialog.getByRole('button', { name: 'Run preview' })
  await expect(start).toBeDisabled()
  await dialog.getByLabel('Platform').selectOption({ label: 'Instagram' })
  await expect(start).toBeDisabled()
  await dialog.getByRole('radio', { name: '500', exact: true }).press('Space')
  await start.press('Enter')
  const status = dialog.getByRole('status')
  await expect(status).toHaveText('Queued')
  await expect(dialog.getByLabel('Platform')).toBeDisabled()
  await expect(status).toHaveText('Processing')
  await expect(status).toHaveText('Delivered')
  await expect(dialog.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '500')
  await expect(dialog.getByText('500 / 500 sample units')).toBeVisible()

  await dialog.getByRole('button', { name: 'Run again' }).click()
  await expect(status).toHaveText('Queued')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
  await trigger.press('Enter')
  await expect(dialog.getByLabel('Platform')).toHaveValue('')
  await expect(dialog.getByRole('status')).toHaveText('Waiting to run')
})

test.describe('mobile walkthrough', () => {
  test.use({ viewport: { width: 390, height: 667 }, isMobile: true, hasTouch: true })

  test('touch controls and status fit in the scrollable dialog', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/#order-steps')
    const trigger = page.getByRole('button', { name: 'Preview an order' })
    await trigger.tap()
    const dialog = page.getByRole('dialog', { name: 'Preview an order' })
    await expect(dialog).toBeVisible()
    await dialog.getByLabel('Platform').selectOption({ label: 'YouTube' })
    await dialog.getByText('1,000', { exact: true }).tap()
    await dialog.getByRole('button', { name: 'Run preview' }).tap()
    await expect(dialog.getByRole('region', { name: 'Order status' })).toBeInViewport()
    await expect(dialog.getByRole('status')).toHaveText('Delivered')
    await expect(dialog.getByText('1,000 / 1,000 sample units')).toBeVisible()
    await expect(dialog.getByRole('progressbar')).toHaveAttribute('aria-valuemax', '1000')
    const size = await dialog.evaluate((element) => ({
      overflow: element.scrollWidth - element.clientWidth,
      height: element.getBoundingClientRect().height,
      viewport: innerHeight,
    }))
    expect(size.overflow).toBeLessThanOrEqual(1)
    expect(size.height).toBeLessThan(size.viewport)
    await dialog.getByRole('button', { name: 'Close preview' }).tap()
    await expect(trigger).toBeFocused()
  })
})
