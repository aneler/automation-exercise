import { request, expect, FullConfig } from '@playwright/test';
import { generateSingleUser } from '../utils/generateTestData';
import { createAccount } from '../tests/api/requests/api-requests';
import * as fs from 'fs';


async function globalSetup(config: FullConfig) {
    
    const apiContext = await request.newContext({
        baseURL: config.projects[0].use.baseURL,
    });
    
    const user = generateSingleUser();
    let responseBody;
    try {
        const response  = await createAccount(apiContext, user);
        responseBody = await response.json();
    } finally {
        await apiContext.dispose();
    }
    expect(responseBody, 'Could not create global test user: ' + responseBody.message).toHaveProperty('responseCode', 201);

    fs.writeFileSync('tests/data/global-user.json', JSON.stringify(user, null, 2));
    console.log('Global test user saved.');

}; 

export default globalSetup;