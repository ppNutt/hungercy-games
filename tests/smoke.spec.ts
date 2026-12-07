import { expect, test, type Page } from '@playwright/test'

/**
 * Smoke tests for the hackathon starter.
 * They run against the local production build (vite preview) by default,
 * or against a live deployment when PAGES_BASE_URL is set.
 */

function collectErrors(page: Page) {
  const consoleErrors: string[] = []
  const failedRequests: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text())
  })
  page.on('response', (res) => {
    if (res.status() >= 400) failedRequests.push(`${res.status()} ${res.url()}`)
  })
  return { consoleErrors, failedRequests }
}

test.describe('homepage (demo)', () => {
  test('loads without errors, auth or missing assets', async ({ page }) => {
    const { consoleErrors, failedRequests } = collectErrors(page)
    await page.goto('./')
    await expect(page).toHaveTitle(/The Voter's Receipt/)
    await expect(
      page.getByRole('heading', { name: /check the receipt/i }),
    ).toBeVisible()
    // No login/auth UI of any kind.
    await expect(page.locator('input[type="password"]')).toHaveCount(0)
    await expect(
      page.getByRole('button', { name: /^(log ?in|sign ?in)$/i }),
    ).toHaveCount(0)
    await expect(
      page.getByRole('link', { name: /^(log ?in|sign ?in)$/i }),
    ).toHaveCount(0)
    expect(failedRequests, 'no missing assets').toEqual([])
    expect(consoleErrors, 'no critical console errors').toEqual([])
  })

  test('links to the walkthrough', async ({ page }) => {
    await page.goto('./')
    await page
      .getByRole('banner')
      .getByRole('link', { name: 'Walkthrough' })
      .click()
    await expect(page).toHaveURL(/walkthrough\/page1\/$/)
  })

  test('party ranking opens its evidence receipt', async ({ page }) => {
    await page.goto('./')
    const greens = page.getByRole('button', {
      name: /Australian Greens, rank 1, 2 of 2 verified outcomes/,
    })
    await greens.click()
    await expect(greens).toHaveAttribute('aria-pressed', 'true')
    await expect(
      page.getByRole('heading', { name: 'Australian Greens' }),
    ).toBeVisible()
    await expect(
      page.getByRole('link', { name: /Parliament bill record/ }).first(),
    ).toHaveAttribute('href', /aph\.gov\.au/)

    await page
      .getByRole('button', { name: /One Nation, rank/ })
      .click()
    await expect(
      page.getByRole('heading', { name: 'Pauline Hanson’s One Nation' }),
    ).toBeVisible()
    await expect(page.getByText('0 / 2')).toBeVisible()
  })

  test('mobile layout has no horizontal overflow', async ({ page }, testInfo) => {
    test.skip(
      testInfo.project.name !== 'mobile-chromium',
      'mobile project only',
    )
    await page.setViewportSize({ width: 360, height: 800 })
    await page.goto('./')
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    )
    expect(overflow, 'page should not scroll horizontally on mobile').toBe(false)
  })
})

test.describe('walkthrough', () => {
  test('page 1 loads directly with correct counter and disabled Back', async ({
    page,
  }) => {
    const { failedRequests } = collectErrors(page)
    await page.goto('./walkthrough/page1/')
    await expect(
      page.getByRole('heading', { name: /Trust needs receipts/ }),
    ).toBeVisible()
    const nav = page.getByRole('navigation', { name: 'Walkthrough' })
    await expect(nav).toBeVisible()
    await expect(nav.locator('[data-walkthrough-count]')).toHaveText('1 / 5')
    await expect(nav.getByRole('button', { name: 'Back' })).toBeDisabled()
    await expect(nav.getByRole('button', { name: 'Next' })).toBeEnabled()
    expect(failedRequests, 'no missing assets on page 1').toEqual([])
  })

  test('Next and Back buttons navigate between pages', async ({ page }) => {
    await page.goto('./walkthrough/page1/')
    const nav = page.getByRole('navigation', { name: 'Walkthrough' })
    await nav.getByRole('button', { name: 'Next' }).click()
    await expect(page).toHaveURL(/walkthrough\/page2\//)
    await expect(
      page
        .getByRole('navigation', { name: 'Walkthrough' })
        .locator('[data-walkthrough-count]'),
    ).toHaveText('2 / 5')
    await page
      .getByRole('navigation', { name: 'Walkthrough' })
      .getByRole('button', { name: 'Back' })
      .click()
    await expect(page).toHaveURL(/walkthrough\/page1\//)
  })

  test('keyboard navigation works (arrows, space, page up/down)', async ({
    page,
  }) => {
    await page.goto('./walkthrough/page1/')
    await page.keyboard.press('ArrowRight')
    await expect(page).toHaveURL(/walkthrough\/page2\//)
    await page.keyboard.press('Space')
    await expect(page).toHaveURL(/walkthrough\/page3\//)
    await page.keyboard.press('PageDown')
    await expect(page).toHaveURL(/walkthrough\/page4\//)
    await page.keyboard.press('ArrowLeft')
    await expect(page).toHaveURL(/walkthrough\/page3\//)
    await page.keyboard.press('PageUp')
    await expect(page).toHaveURL(/walkthrough\/page2\//)
  })

  test('typing in an input does not change pages', async ({ page }) => {
    await page.goto('./walkthrough/page3/')
    const input = page.locator('#notes')
    await input.click()
    await input.pressSequentially('hello world', { delay: 10 })
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('Space')
    await expect(page).toHaveURL(/walkthrough\/page3\//)
    await expect(input).toHaveValue(/hello world/)
  })

  test('final page: Next is disabled and navigation stops', async ({ page }) => {
    await page.goto('./walkthrough/page5/')
    const nav = page.getByRole('navigation', { name: 'Walkthrough' })
    await expect(nav.locator('[data-walkthrough-count]')).toHaveText('5 / 5')
    // On the last page the Next button reads "End" and is disabled.
    await expect(nav.getByRole('button', { name: 'End' })).toBeDisabled()
    await page.keyboard.press('ArrowRight')
    await expect(page).toHaveURL(/walkthrough\/page5\//)
  })

  test('demo link and Demo button return to the demo', async ({ page }) => {
    await page.goto('./walkthrough/page3/')
    await page.getByRole('link', { name: 'Open the live demo' }).click()
    await expect(page).toHaveTitle(/The Voter's Receipt/)
    await page.goto('./walkthrough/page1/')
    await page
      .getByRole('navigation', { name: 'Walkthrough' })
      .getByRole('button', { name: 'Demo' })
      .click()
    await expect(page).toHaveTitle(/The Voter's Receipt/)
  })
})
