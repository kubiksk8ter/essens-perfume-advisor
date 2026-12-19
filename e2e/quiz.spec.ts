import { expect, test } from '@playwright/test'

test('user completes the quiz and gets a recommendation', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Začít výběr' }).click()

  // Submitting without an answer shows a validation error
  await page.getByRole('button', { name: 'Další' }).click()
  await expect(page.getByRole('alert')).toHaveText('Vyber prosím jednu možnost.')

  const steps = [
    { answer: 'Pro ženu', button: 'Další' },
    { answer: 'Květinová', button: 'Další' },
    { answer: 'Na každý den', button: 'Další' },
    { answer: 'Slabá', button: 'Zobrazit doporučení' },
  ]

  for (const { answer, button } of steps) {
    await page.getByText(answer, { exact: true }).click()
    await page.getByRole('button', { name: button }).click()
  }

  await expect(page.getByRole('heading', { name: 'Doporučujeme ti' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Dámský parfém W209' })).toBeVisible()

  await page.getByRole('button', { name: 'Začít znovu' }).click()
  await expect(page.getByRole('button', { name: 'Začít výběr' })).toBeVisible()
})
