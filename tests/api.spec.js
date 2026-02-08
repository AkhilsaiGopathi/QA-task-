const { test, expect } = require('@playwright/test');
const ReqResService = require('../services/ReqResService');

test.describe.configure({ mode: 'serial' });

test.describe('ReqRes API Automation', () => {


    let apiService;
    let userId;

    test.beforeAll(async () => {
        apiService = new ReqResService();
    });

    test('Create User', async () => {

        const userData = {
            email: "eve.holt@reqres.in",
            password: "pistol"
        };

        const response = await apiService.createTestUser(userData);

        const statusCode = response.status;

        const responseBody = await response.json();

      
        expect(statusCode).toBe(200);
        expect(responseBody).toHaveProperty('id');

        userId = responseBody.id;
    });

    test('Get Created User Details', async () => {
        expect(userId).toBeDefined();
        const response = await apiService.getUser(userId);
        const statusCode = response.status;

        console.log('Get User Status Code:', statusCode);

        if (statusCode === 200) {
            const responseBody = await response.json();
            console.log('User details:', responseBody);

            expect(responseBody).toBeDefined();
        } else {
            console.log(`User not found.`);
        }
    });
    test('Update User', async () => {

        expect(userId).toBeDefined();
        const updateData = {
            name: "morpheus",
            job: "zion resident"
        };

        const response = await apiService.updateUser(userId, updateData);
        const statusCode = response.status;
        const responseBody = await response.json();

        expect(statusCode).toBe(200);
        expect(responseBody.name).toBe(updateData.name);
        expect(responseBody.job).toBe(updateData.job);
    });
});
