import { $ } from '@wdio/globals';

export class BasePage {
  protected async waitForVisible(selector: string, timeout = 15000) {
    const element = $(selector);
    await element.waitForDisplayed({ timeout });
    return element;
  }

  protected async waitAndClick(selector: string, timeout = 15000) {
    const element = await this.waitForVisible(selector, timeout);
    await element.click();
  }

  protected async waitAndType(selector: string, value: string, timeout = 15000) {
    const element = await this.waitForVisible(selector, timeout);
    await element.clearValue();
    await element.setValue(value);
  }
}