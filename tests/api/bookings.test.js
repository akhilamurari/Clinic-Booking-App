const request = require('supertest');
const { createApp } = require('../../src/app');

const future = (days) => new Date(Date.now() + days * 86400000).toISOString();
let app;
beforeEach(() => { app = createApp(); }); // a fresh empty app for every test

describe('POST /api/bookings', () => {
  test('creates a booking (201)', async () => {
    const res = await request(app).post('/api/bookings').send({ name: 'Akhila', date: future(2) });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ id: 1, name: 'Akhila' });
  });
  test('rejects missing name (400)', async () => {
    const res = await request(app).post('/api/bookings').send({ date: future(2) });
    expect(res.status).toBe(400);
    expect(res.body.errors).toContain('Name is required');
  });
  test('rejects a past date (400)', async () => {
    const res = await request(app).post('/api/bookings').send({ name: 'A', date: future(-2) });
    expect(res.status).toBe(400);
  });
  test('rejects double booking of the same time (409)', async () => {
    const date = future(3);
    await request(app).post('/api/bookings').send({ name: 'A', date });
    const res = await request(app).post('/api/bookings').send({ name: 'B', date });
    expect(res.status).toBe(409);
  });
  test('rejects empty body (400)', async () => {
    const res = await request(app).post('/api/bookings').send();
    expect(res.status).toBe(400);
  });
});

describe('GET and DELETE', () => {
  test('lists bookings', async () => {
    await request(app).post('/api/bookings').send({ name: 'A', date: future(2) });
    const res = await request(app).get('/api/bookings');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
  });
  test('cancels a booking (204) and it is gone', async () => {
    await request(app).post('/api/bookings').send({ name: 'A', date: future(2) });
    expect((await request(app).delete('/api/bookings/1')).status).toBe(204);
    expect((await request(app).get('/api/bookings')).body).toHaveLength(0);
  });
  test('cancelling unknown id gives 404', async () => {
    expect((await request(app).delete('/api/bookings/99')).status).toBe(404);
  });
});