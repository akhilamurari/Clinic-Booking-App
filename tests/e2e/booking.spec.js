const { test, expect } = require('@playwright/test');

// makes a date text like "2026-12-10T09:30" a few days from now
function futureLocal(days) {
  const d = new Date(Date.now() + days * 86400000);
  d.setSeconds(0, 0);
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

test('user can book an appointment and see it in the list', async ({ page }) => {
  await page.goto('/');
  await page.fill('#name', 'Akhila');
  await page.fill('#date', futureLocal(5));
  await page.click('#submit');
  await expect(page.locator('#message')).toHaveText('Booked!');
  await expect(page.locator('#list li')).toContainText('Akhila');
});

test('shows an error when name is empty', async ({ page }) => {
  await page.goto('/');
  await page.fill('#date', futureLocal(6));
  await page.click('#submit');
  await expect(page.locator('#message')).toContainText('Name is required');
});

test('user can cancel a booking', async ({ page }) => {
  await page.goto('/');
  await page.fill('#name', 'Cancel Me');
  await page.fill('#date', futureLocal(7));
  await page.click('#submit');
  await page.locator('#list li', { hasText: 'Cancel Me' }).getByText('Cancel').click();
  await expect(page.locator('#list li', { hasText: 'Cancel Me' })).toHaveCount(0);
});