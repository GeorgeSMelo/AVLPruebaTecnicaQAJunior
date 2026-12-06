import { driver, expect } from '@wdio/globals';
import CatalogPage from '../page-objects/CatalogPage';
import MenuPage from '../page-objects/MenuPage';
import LoginPage from '../page-objects/LoginPage';
import ProductDetailPage from '../page-objects/ProductDetailPage';
import CartPage from '../page-objects/CartPage';
import mobileData from '../test-data/mobileData.json';

describe('SauceLabs My Demo App - Flujos Móviles Principales', () => {
  beforeEach(async () => {
    await driver.execute('mobile: clearApp', { appId: mobileData.appPackage });
    await driver.activateApp(mobileData.appPackage);
    await expect(await CatalogPage.isLoaded()).toBe(true);
  });

  it('TC-01 | Login exitoso con credenciales válidas', async () => {
    await CatalogPage.openMenu();
    await MenuPage.goToLogin();
    await LoginPage.login(
      mobileData.users.valid.username,
      mobileData.users.valid.password
    );

    await expect(await CatalogPage.isLoaded()).toBe(true);
  });

  it('TC-02 | Login fallido con credenciales inválidas muestra mensaje de error', async () => {
    await CatalogPage.openMenu();
    await MenuPage.goToLogin();
    await LoginPage.login(
      mobileData.users.invalid.username,
      mobileData.users.invalid.password
    );

    const errorMessage = await LoginPage.getErrorMessage();
    await expect(errorMessage).toContain(mobileData.messages.invalidCredentials);
  });

  it('TC-03 | Navegación desde el catálogo hacia el detalle de un producto', async () => {
    await CatalogPage.selectProductByName(mobileData.product.name);

    await expect(await ProductDetailPage.isLoaded()).toBe(true);
    await expect(
      await ProductDetailPage.isProductTitleDisplayed(mobileData.product.name)
    ).toBe(true);
    await expect(
      await ProductDetailPage.isPriceDisplayed(mobileData.product.expectedPrice)
    ).toBe(true);
  });

  it('TC-04 | Agregar producto al carrito actualiza el contador y el contenido', async () => {
    await CatalogPage.selectProductByName(mobileData.product.name);
    await expect(await ProductDetailPage.isLoaded()).toBe(true);

    await ProductDetailPage.tapAddToCart();
    const badgeCount = await ProductDetailPage.getCartBadgeCount();
    await expect(badgeCount).toBe('1');

    await ProductDetailPage.openCart();
    await expect(await CartPage.isLoaded()).toBe(true);
    await expect(await CartPage.getProductName()).toBe(mobileData.product.name);
    await expect(await CartPage.getTotalItemsText()).toContain('1');
  });
});