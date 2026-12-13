import { type Page, type Locator } from '@playwright/test'; 

class CartPage {
    readonly page: Page;
    readonly cartRows: Locator;
    readonly emptyCartMessage: Locator;

    constructor (page: Page) {
        this.page = page;
        this.cartRows = page.locator(`#cart_info_table > tbody tr`);
        this.emptyCartMessage = page.locator(`#empty_cart`);
    }

    cartRow(id: number){
        return this.page.locator(`#product-${id}`);
    }

    removeButtonLocator(id: number){
        return this.cartRow(id).locator(`.cart_quantity_delete`);
    }
    
    async getProductName(id: number){
        return await this.cartRow(id).locator('.cart_description h4').textContent();
    }

    async getProductPrice(id: number){
        return await this.cartRow(id).locator('.cart_price p').textContent();
    }

    async getProductQuantity(id: number){
        return await this.cartRow(id).locator('.cart_quantity button').textContent();
    }

    async removeProduct(id: number){
        await this.removeButtonLocator(id).click();
    }
}

export default CartPage;