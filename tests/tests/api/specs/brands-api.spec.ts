import { test, expect } from '@playwright/test';
import { getBrandsList, putBrandsList } from '../requests/api-requests';

test.describe('Brands API', () => {

    test('GET brandsList should return 200 and list of brands', async ({request}) => {
        const response = await getBrandsList(request);

        await test.step('verify HTTP status', async () => {
            expect(response.status()).toBe(200);
        });

        const body = await response.json();

        await test.step('verify response body structure', async () => {
            expect(body.responseCode).toBe(200);
            expect(body).toHaveProperty('brands');
            expect(Array.isArray(body.brands)).toBeTruthy();
            expect(body.brands.length).toBeGreaterThan(0);
        });

        await test.step('verify brand item shape', async () => {
            expect(body.brands[0]).toHaveProperty('id');
            expect(body.brands[0]).toHaveProperty('brand');
            expect(typeof body.brands[0].id).toBe('number');
            expect(typeof body.brands[0].brand).toBe('string');
        });
    });

    test('PUT brandsList is rejected as unsupported method', async ({request}) => {
        const response = await putBrandsList(request);
        // This API always returns HTTP 200; the actual result is in body.responseCode
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.responseCode).toBe(405);
        expect(body.message).toBe('This request method is not supported.'); 
    });

});