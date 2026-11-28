import { expect, test } from '@playwright/test';

test.describe('membership application', () => {
  test('shows validation errors on empty submit', async ({ page }) => {
    await page.goto('/ja/apply');
    await page.getByTestId('form-submit').click();
    await expect(page.getByTestId('form-error')).toBeVisible();
    await expect(page.getByTestId('form-error')).toBeFocused();
    await expect(page.locator('#f-email-error')).toHaveText('この項目は必須です。');
    await expect(page.locator('#f-email')).toHaveAttribute('aria-invalid', 'true');
  });

  test('accepts a valid application (prototype mode, fictional data)', async ({ page }) => {
    await page.goto('/ja/apply');
    await page.fill('#f-name', '架空 テスト');
    await page.fill('#f-email', 'e2e@example.test');
    await page.fill('#f-area', '東京都港区');
    await page.fill('#f-dogName', 'テスト犬');
    await page.fill('#f-dogBreed', 'ミックス');
    await page.fill('#f-dogBirth', '2022-04');
    await page.check('input[name="dogSex"][value="female"]');
    await page.check('input[name="dogNeutered"][value="yes"]');
    await page.selectOption('#f-dogVaccination', 'up_to_date');
    await page.check('input[name="interests"][value="HOTEL"]');
    await page.check('#f-consentPrivacy');
    await page.check('#f-consentTerms');
    await page.getByTestId('form-submit').click();
    const success = page.getByTestId('form-success');
    await expect(success).toBeVisible();
    await expect(success).toContainText(/APP-[A-Z0-9]{5}-[A-Z0-9]{5}/);
    await expect(success).toContainText('データベースに保存されません');
  });

  test('keeps entered values when validation fails', async ({ page }) => {
    await page.goto('/en/apply');
    await page.fill('#f-name', 'Kept Value');
    await page.fill('#f-email', 'not-an-email');
    await page.getByTestId('form-submit').click();
    await expect(page.locator('#f-email-error')).toHaveText('Please enter a valid email address.');
    await expect(page.locator('#f-name')).toHaveValue('Kept Value');
  });
});

test('contact form submits', async ({ page }) => {
  await page.goto('/en/contact');
  await page.fill('#f-name', 'Fictional Person');
  await page.fill('#f-email', 'contact@example.test');
  await page.fill('#f-message', 'This is a test enquiry with fictional data.');
  await page.check('#f-consentPrivacy');
  await page.getByTestId('form-submit').click();
  await expect(page.getByTestId('form-success')).toContainText(/INQ-/);
});

test('visit request rejects missing consent', async ({ page }) => {
  await page.goto('/ja/visit');
  await page.fill('#f-name', '架空 見学');
  await page.fill('#f-email', 'visit@example.test');
  await page.selectOption('#f-location', 'tokyo');
  await page.getByTestId('form-submit').click();
  await expect(page.locator('#f-consentPrivacy-error')).toHaveText('送信には同意が必要です。');
});
