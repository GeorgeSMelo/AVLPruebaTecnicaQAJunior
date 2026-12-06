import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import { apiConfig } from '../config/env';
import productSchema from '../schemas/product.schema.json';
import createdProductSchema from '../schemas/created-product.schema.json';
import errorSchema from '../schemas/error.schema.json';

const ajv = new Ajv({ allErrors: true });
const validateProduct = ajv.compile(productSchema);
const validateCreatedProduct = ajv.compile(createdProductSchema);
const validateError = ajv.compile(errorSchema);

test.describe('DummyJSON API - Integración y Contratos', () => {
  test('TC-06 | GET /products/1 - Valida 200 OK, cabecera Content-Type, JSON Schema y latencia < 1.5s', async ({ request }) => {
    const startTime = Date.now();
    const response = await request.get('/products/1');
    const elapsedMs = Date.now() - startTime;

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    expect(elapsedMs).toBeLessThan(apiConfig.maxResponseTimeMs);

    const body = await response.json();
    const isValid = validateProduct(body);
    expect(isValid, JSON.stringify(validateProduct.errors, null, 2)).toBe(true);
    expect(body.id).toBe(1);
  });

  test('TC-07 | POST /products/add - Crea producto con datos dinámicos, valida 201 Created, Schema y latencia < 1.5s', async ({ request }) => {
    const uniqueSuffix = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const dynamicPayload = {
      title: `GPS Tracker AVL ${uniqueSuffix}`,
      price: Number((49.99 + Math.random() * 100).toFixed(2)),
      description: `Dispositivo de telemetria generado en prueba ${uniqueSuffix}`,
      category: 'electronics',
    };

    const startTime = Date.now();
    const response = await request.post('/products/add', {
      data: dynamicPayload,
    });
    const elapsedMs = Date.now() - startTime;

    expect(response.status()).toBe(201);
    expect(response.headers()['content-type']).toContain('application/json');
    expect(elapsedMs).toBeLessThan(apiConfig.maxResponseTimeMs);

    const body = await response.json();
    const isValid = validateCreatedProduct(body);
    expect(isValid, JSON.stringify(validateCreatedProduct.errors, null, 2)).toBe(true);
    expect(body.title).toBe(dynamicPayload.title);
    expect(body.price).toBe(dynamicPayload.price);
    expect(body.category).toBe(dynamicPayload.category); 
  });

  test('TC-08 | GET /products/999999 - Recurso inexistente retorna 404 Not Found y contrato de error', async ({ request }) => {
    const startTime = Date.now();
    const response = await request.get('/products/999999');
    const elapsedMs = Date.now() - startTime;

    expect(response.status()).toBe(404);
    expect(response.headers()['content-type']).toContain('application/json');
    expect(elapsedMs).toBeLessThan(apiConfig.maxResponseTimeMs);

    const body = await response.json();
    const isValid = validateError(body);
    expect(isValid, JSON.stringify(validateError.errors, null, 2)).toBe(true);
    expect(body.message.toLowerCase()).toContain('not found');
  });

  test('TC-09 | POST /auth/login - Credenciales inválidas retornan 400 Bad Request sin token', async ({ request }) => {
    const startTime = Date.now();
    const response = await request.post('/auth/login', {
      data: {
        username: `${apiConfig.auth.username}_invalid`,
        password: 'wrong_password_123',
      },
    });
    const elapsedMs = Date.now() - startTime;

    expect(response.status()).toBe(400);
    expect(response.headers()['content-type']).toContain('application/json');
    expect(elapsedMs).toBeLessThan(apiConfig.maxResponseTimeMs);

    const body = await response.json();
    const isValid = validateError(body);
    expect(isValid, JSON.stringify(validateError.errors, null, 2)).toBe(true);
    expect(body).not.toHaveProperty('accessToken');
  });
});