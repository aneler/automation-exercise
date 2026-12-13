import { test, expect } from '../fixtures/fixtures';

import Header from '../pages/header';
import LoginPage from '../pages/login-page';
import SignUpPage from '../pages/signup-page';
import MainPage from '../pages/main-page';
import CookiePopup from '../pages/cookie-popup';
import AccountMessagePage from '../pages/account-message-page';
import { LoginPageMsg } from '../../../constants/test-strings';

let header: Header;
let loginPage: LoginPage;
let mainPage: MainPage;
let cookiePopup: CookiePopup;

test.describe('Login user', () => {

    test.beforeEach(async ({ page }) => {
      loginPage = new LoginPage(page);
      cookiePopup = new CookiePopup(page);
      mainPage = new MainPage(page);
      header = new Header(page);
      await page.goto('/');

        if (await cookiePopup.isCookieDialogVisible()){
            await cookiePopup.clickConsent();
        }
    });

    test(`login with correct email and password`, async ( {page, registeredUser} ) => {
        await header.clickLogin();

        await loginPage.fillLoginEmail(registeredUser.email);
        await loginPage.fillLoginPassword(registeredUser.password);
        await loginPage.clickLoginButton();

        expect(await header.isDeleteUserLinkVisible()).toBeTruthy();
        expect(await header.getName()).toBe(registeredUser.customerfullname);

        await expect(page).toHaveURL('/');
        expect(await mainPage.isSliderVisible()).toBeTruthy();     
    });

    test(`logout from header`, async ( { page, registeredUser } ) => {
        await header.clickLogin();
        await loginPage.fillLoginEmail(registeredUser.email);
        await loginPage.fillLoginPassword(registeredUser.password);
        await loginPage.clickLoginButton();

        await header.clickLogout();
        await expect(page).toHaveURL('/login');
        expect(await loginPage.isLoginFormVisible()).toBeTruthy();
    })

    test(`should show error for correct email and wrong password`, async ({registeredUser}) => {
        await header.clickLogin();
        await loginPage.fillLoginEmail(registeredUser.email);
        await loginPage.fillLoginPassword('wrongPassword123');
        await loginPage.clickLoginButton();
        expect(await loginPage.getLoginErrorMessage()).toBe(LoginPageMsg.LOGIN_ERROR_MSG);        
    });

    test(`should show error for unregistered email`, async ({newUser}) => {
        await header.clickLogin();
        await loginPage.fillLoginEmail(newUser.email);
        await loginPage.fillLoginPassword(newUser.password);
        await loginPage.clickLoginButton();
        expect(await loginPage.getLoginErrorMessage()).toBe(LoginPageMsg.LOGIN_ERROR_MSG);        
    });

})
