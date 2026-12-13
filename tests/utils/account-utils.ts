import { expect } from '@playwright/test';
import Header from '../tests/ui/pages/header';
import AccountMessagePage from '../tests/ui/pages/account-message-page';
import { AccountMessages } from '../constants/test-strings';

export async function deleteUserAndVerify(header: Header, accountMessage: AccountMessagePage) {
    await header.clickDeleteUser();
    expect(await accountMessage.getMessageText()).toBe(AccountMessages.DELETED_MSG);
    await accountMessage.clickContinueButton();
}
