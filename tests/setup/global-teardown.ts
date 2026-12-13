import { request, expect, FullConfig } from '@playwright/test';
import { deleteAccount } from '../tests/api/requests/api-requests';
import * as fs from 'fs';
import { UserData } from '../interfaces/user';

async function globalTeardown(config: FullConfig){
    let  user: UserData; 
    try { 
            user = JSON.parse(fs.readFileSync('tests/data/global-user.json', 'utf-8'))
        } catch (error) {
            console.warn('Could not read global test user file: ' + (error as Error).message);
            return;
        };
    
    const apiContext = await request.newContext({
        baseURL: config.projects[0].use.baseURL,
    });
    
    let responseBody;
    try {
        const response  = await deleteAccount(apiContext, user);
        responseBody = await response.json();
    } finally {
        await apiContext.dispose();
    }
    expect(responseBody, 'Could not delete global test user: ' + responseBody.message).toHaveProperty('responseCode', 200);
    console.log('Global test user deleted.');
}

export default globalTeardown;