import { test as base, expect } from '@playwright/test';
import { generateSingleUser } from '../../../utils/generateTestData';
import { deleteAccount, createAccount } from '../../api/requests/api-requests';
import { UserData } from '../../../interfaces/user';

export const test = base.extend<{ newUser: UserData; registeredUser: UserData }>({
    page: async ({ page }, use) => {
        await page.route(/googlesyndication|doubleclick|adservice|googleads/, route => route.abort());
        await use(page); 
    }, 

    newUser: async ({ request }, use) => {
        const user = generateSingleUser();
        await use(user);
        await deleteAccount(request, user);
    },

    registeredUser: async ({ request }, use) => {
        const user = generateSingleUser();
        const response = await createAccount(request, user);
        const responseBody = await response.json();
        expect(responseBody, 'Could not create test user: ' + responseBody.message).toHaveProperty('responseCode', 201);
        await use(user);
        await deleteAccount(request, user);
    }
})


export { expect };