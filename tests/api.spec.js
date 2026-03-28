const { test, expect } = require('@playwright/test');

const helloSchema = {
  required: ['message'],
  types: {
    message: 'string'
  }
};

function validateObjectSchema(data, schema) {
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    return false;
  }

  for (const key of schema.required) {
    if (!(key in data)) {
      return false;
    }
  }

  for (const [key, expectedType] of Object.entries(schema.types)) {
    if (typeof data[key] !== expectedType) {
      return false;
    }
  }

  return true;
}

test('GET /hello returns 200', async ({ request }) => {
  const response = await request.get('/hello');
  expect(response.status()).toBe(200);
});

test('GET /hello returns JSON', async ({ request }) => {
  const response = await request.get('/hello');
  const contentType = response.headers()['content-type'] || '';
  expect(contentType).toContain('application/json');
});

test('GET /hello contains message field', async ({ request }) => {
  const response = await request.get('/hello');
  const data = await response.json();
  expect(data).toHaveProperty('message');
});

test('GET /hello returns expected greeting', async ({ request }) => {
  const response = await request.get('/hello');
  const data = await response.json();
  expect(data.message).toBe('Hello World!');
});

test('GET /hello response matches schema', async ({ request }) => {
  const response = await request.get('/hello');
  const data = await response.json();
  expect(validateObjectSchema(data, helloSchema)).toBe(true);
});

test('PUT /hello returns 200', async ({ request }) => {
  const response = await request.put('/hello', {
    data: { message: 'Test PUT' }
  });
  expect(response.status()).toBe(200);
});

test('PUT /hello echoes updated message', async ({ request }) => {
  const message = 'Updated via test';
  const response = await request.put('/hello', {
    data: { message }
  });
  const data = await response.json();
  expect(data.updated).toBe(message);
});

test('PUT /hello missing message returns 400', async ({ request }) => {
  const response = await request.put('/hello', {
    data: {}
  });
  expect(response.status()).toBe(400);
});

test('PUT /hello non-string message returns 400', async ({ request }) => {
  const response = await request.put('/hello', {
    data: { message: 123 }
  });
  const data = await response.json();
  expect(response.status()).toBe(400);
  expect(data).toHaveProperty('error');
});

test('GET unknown route returns 404', async ({ request }) => {
  const response = await request.get('/does-not-exist');
  expect(response.status()).toBe(404);
});
