const request = require('supertest');
const app = require('../index');

describe('ThAmCo API Automated Tests', () => {

  test('GET /products should return status 200', async () => {
    const response = await request(app).get('/products');
    expect(response.statusCode).toBe(200);
  });

});
