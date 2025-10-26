const request = require('supertest');
const app = require('./server');

test('should return Denys Lysenok KI-221 on /', async () => {
  const response = await request(app).get('/');
  expect(response.statusCode).toBe(200);
  expect(response.text).toBe('Denys Lysenok KI-221');
});
