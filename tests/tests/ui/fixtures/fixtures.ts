import { test as base, expect } from '@playwright/test';
import { generateSingleUser } from '../../../utils/generateTestData';
import { deleteAccount } from '../../api/requests/api-requests';
import { UserData } from '../../../interfaces/user';

export const test = base.extend<{ newUser: UserData }>({
    newUser: async ({ request }, use) => {
        const user = generateSingleUser();
        await use(user);
        await deleteAccount(request, user);
    }

})

export { expect };