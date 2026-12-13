import { APIRequestContext } from '@playwright/test';
import { UserData } from '../../../interfaces/user';

export async function getProductsList(apiContext: APIRequestContext) {
    return await apiContext.get('/api/productsList');
}

export async function postProductsList(apiContext: APIRequestContext) {
    return await apiContext.post('/api/productsList');
}

export async function getBrandsList(apiContext: APIRequestContext) {
    return await apiContext.get('/api/brandsList');
}

export async function putBrandsList(apiContext: APIRequestContext) {
    return await apiContext.put('/api/brandsList');
}

export async function createAccount(apiContext: APIRequestContext, user: UserData) {
    return await apiContext.post('/api/createAccount', {
        form: {
            name: user.customerfullname,
            email: user.email,
            password: user.password,
            title: user.title,
            birth_date: user.birthDay,
            birth_month: user.birthMonth,
            birth_year: user.birthYear,
            firstname: user.firstName,
            lastname: user.lastName,
            company: user.company,
            address1: user.address,
            address2: user.address2,
            country: user.country,
            zipcode: user.zipcode,
            state: user.state,
            city: user.city,
            mobile_number: user.mobileNumber
        }
    });
}

export async function deleteAccount(apiContext: APIRequestContext, user: UserData) {
    return await apiContext.delete('/api/deleteAccount', {
        form: {
            email: user.email,
            password: user.password
        }
    });
}