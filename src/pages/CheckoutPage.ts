import { expect, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { type Customer } from '../utils/dataFactory';

export class CheckoutPage extends BasePage {
  readonly path = '/checkout-step-one.html';

  constructor(page: Page) {
    super(page);
  }

  async fillCustomer(c: Customer) {
    await this.page.getByTestId('firstName').fill(c.firstName);
    await this.page.getByTestId('lastName').fill(c.lastName);
    await this.page.getByTestId('postalCode').fill(c.postalCode);
    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async itemTotal(): Promise<number> {
    const text = await this.page.getByTestId('subtotal-label').innerText();
    return Number(text.split('$')[1]);
  }

  async finish() {
    await this.page.getByRole('button', { name: 'Finish' }).click();
  }

  async expectComplete() {
    await expect(this.page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
  }
}
