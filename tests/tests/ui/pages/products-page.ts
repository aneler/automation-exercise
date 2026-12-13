import { type Page } from '@playwright/test'; 

class ProductsPage {
    readonly page: Page;

    constructor (page: Page) {
        this.page = page;
    }

    productCard(id: number) {
        return this.page.locator(`.productinfo a[data-product-id="${id}"]`).locator('..');
    }

    async getProductName(id: number){
        return await this.productCard(id).locator('p').textContent();
    }

    async getProductPrice(id: number){
        return await this.productCard(id).locator('h2').textContent();
    }

    async addProductToCart(id: number){
        await this.productCard(id).locator('a').click();
    }

}

export default ProductsPage;