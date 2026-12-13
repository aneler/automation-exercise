import { test, expect } from '../fixtures/fixtures';

import Header from '../pages/header';
import CookiePopup from '../pages/cookie-popup';
import ProductsPage from '../pages/products-page';
import CartModal from '../pages/cart-modal';
import CartPage from '../pages/cart-page';

let header: Header;
let cookiePopup: CookiePopup;
let productsPage: ProductsPage;
let cartModal: CartModal;
let cartPage: CartPage;
const PRODUCT_ID = 1;

test.describe(`shopping cart tests`, () =>  {

    test.beforeEach(async ({ page }) => {
        cookiePopup = new CookiePopup(page);
        header = new Header(page);
        productsPage = new ProductsPage(page);
        cartModal = new CartModal(page);
        cartPage = new CartPage(page);
        await page.goto('/');
        await cookiePopup.acceptCookieIfVisible();
    });

    test(`put item in the shopping cart`, async ({ page }) => {
        await header.clickProducts();
        await page.waitForURL('**/products');
        
        const productName = await productsPage.getProductName(PRODUCT_ID);
        const productPrice = await productsPage.getProductPrice(PRODUCT_ID);
    
        await productsPage.addProductToCart(PRODUCT_ID);
        await expect(cartModal.cartPopup).toBeVisible();
        await cartModal.clickViewCart();
        
        await expect(cartPage.cartRows).toHaveCount(1);
        expect(await cartPage.getProductName(PRODUCT_ID)).toBe(productName);
        expect(await cartPage.getProductPrice(PRODUCT_ID)).toBe(productPrice);
        expect(await cartPage.getProductQuantity(PRODUCT_ID)).toBe("1");
    })

    test(`remove item from the shopping cart`, async ({ page }) => {
        await header.clickProducts();
        await page.waitForURL('**/products');

        await productsPage.addProductToCart(PRODUCT_ID);
        await expect(cartModal.cartPopup).toBeVisible();
        await cartModal.clickViewCart();
        await page.waitForURL('**/view_cart');
        
        await cartPage.removeProduct(PRODUCT_ID);
        await expect(cartPage.cartRows).toHaveCount(0);
        await expect(cartPage.emptyCartMessage).toBeVisible();
    })
})