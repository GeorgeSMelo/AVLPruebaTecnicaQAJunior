import { BasePage } from './BasePage';

class CartPage extends BasePage {
  private readonly cartScreen = '~cart screen';
  private readonly productLabel = '~product label';
  private readonly totalNumber = '~total number';

  async isLoaded(): Promise<boolean> {
    const screen = await this.waitForVisible(this.cartScreen);
    return screen.isDisplayed();
  }

  async getProductName(): Promise<string> {
    const label = await this.waitForVisible(this.productLabel);
    return label.getText();
  }

  async getTotalItemsText(): Promise<string> {
    const total = await this.waitForVisible(this.totalNumber);
    return total.getText();
  }
}

export default new CartPage();