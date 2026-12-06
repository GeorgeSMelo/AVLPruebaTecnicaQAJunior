import { BasePage } from './BasePage';

class ProductDetailPage extends BasePage {
  private readonly productScreen = '~product screen';
  private readonly addToCartButton = '~Add To Cart button';
  private readonly cartBadge = '~cart badge';

  async isLoaded(): Promise<boolean> {
    const screen = await this.waitForVisible(this.productScreen);
    return screen.isDisplayed();
  }

  async isProductTitleDisplayed(productName: string): Promise<boolean> {
    const title = await this.waitForVisible(`android=new UiSelector().text("${productName}")`);
    return title.isDisplayed();
  }

  async isPriceDisplayed(price: string): Promise<boolean> {
    const priceEl = await this.waitForVisible(`android=new UiSelector().text("${price}")`);
    return priceEl.isDisplayed();
  }

  async tapAddToCart() {
    await this.waitAndClick(this.addToCartButton);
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

export default new ProductDetailPage();