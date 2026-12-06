import { BasePage } from './BasePage';

class LoginPage extends BasePage {
  private readonly usernameInput = '~Username input field';
  private readonly passwordInput = '~Password input field';
  private readonly loginButton = '~Login button';
  private readonly genericErrorContainer = '~generic-error-message';

  async login(username: string, password: string) {
    await this.waitAndType(this.usernameInput, username);
    await this.waitAndType(this.passwordInput, password);
    await this.waitAndClick(this.loginButton);
  }

  async getErrorMessage(): Promise<string> {
    const container = await this.waitForVisible(this.genericErrorContainer);
    const errorText = container.$('android.widget.TextView');
    await errorText.waitForDisplayed({ timeout: 10000 });
    return errorText.getText();
  }
}

export default new LoginPage();