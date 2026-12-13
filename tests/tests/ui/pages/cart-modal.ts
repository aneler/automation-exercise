import { type Page, Locator } from '@playwright/test'; 

class CartModal {
    readonly page: Page;
    
    readonly cartPopup: Locator;
    readonly viewCartLink: Locator;
    readonly continueShoppingBtn: Locator;

    constructor (page: Page) {
        this.page = page;
        this.cartPopup = page.locator('#cartModal');
        this.viewCartLink = this.cartPopup.getByRole('link', { name: 'View Cart' });
        this.continueShoppingBtn = this.cartPopup.getByRole('button', { name: 'Continue Shopping' });
    }

    async clickViewCart(){
        await this.viewCartLink.click();
    }

    async clickContinueShopping(){
        await this.continueShoppingBtn.click();
    }

}

export default CartModal;