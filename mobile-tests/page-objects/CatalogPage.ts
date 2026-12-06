import { $ } from '@wdio/globals';
import { BasePage } from './BasePage';

class CatalogPage extends BasePage {
  private readonly productsScreen = '~products screen';
  private readonly openMenuButton = '~open menu';
  private readonly cartBadge = '~cart badge';

  async isLoaded(): Promise<boolean> {
    const screen = await this.waitForVisible(this.productsScreen);
    return screen.isDisplayed();
  }

  async openMenu() {
    await this.waitAndClick(this.openMenuButton);
  }

  async selectProductByName(productName: string) {
    const productSelector = `android=new UiSelector().text("${productName}")`;
    await this.waitAndClick(productSelector);
  }

  async getCartBadgeCount(): Promise<string> {
    const badge = await this.waitForVisible(this.cartBadge);
    const badgeText = badge.$('android.widget.TextView');
    await badgeText.waitForDisplayed({ timeout: 10000 });
    return badgeText.getText();
  }

  async openCart() {
    await this.waitAndClick(this.cartBadge);
  }
}

export default new CatalogPage();