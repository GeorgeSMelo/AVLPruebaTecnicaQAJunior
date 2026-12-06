import { BasePage } from './BasePage';

class MenuPage extends BasePage {
  private readonly loginMenuItem = '~menu item log in';
  private readonly catalogMenuItem = '~menu item catalog';

  async goToLogin() {
    await this.waitAndClick(this.loginMenuItem);
  }

  async goToCatalog() {
    await this.waitAndClick(this.catalogMenuItem);
  }
}

export default new MenuPage();