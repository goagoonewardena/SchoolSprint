const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('../src/routes/auth');
require('dotenv').config({ path: './.env' });


const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);


const uniqueId = Date.now();
const uniqueEmail = `jestuser${uniqueId}@test.com`;
const uniqueUsername = `Jest User ${uniqueId}`;
const testUser = {
  username: uniqueUsername,
  email: uniqueEmail,
  password: 'testpass123',
};


beforeAll(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  await mongoose.connection.collection('users').deleteMany({
    $or: [{ email: testUser.email }, { username: testUser.username }],
  });
});

afterAll(async () => {
  await mongoose.connection.collection('users').deleteMany({
    $or: [{ email: testUser.email }, { username: testUser.username }],
  });
  await mongoose.connection.close();
});

describe('Auth API', () => {

  it('should sign up a new user', async () => {
    const res = await request(app)
      .post('/api/auth/signup')
      .send(testUser);
    expect(res.statusCode).toBe(201);
    expect(res.body.user.email).toBe(testUser.email);
  });

  it('should not allow duplicate signup', async () => {
    const res = await request(app)
      .post('/api/auth/signup')
      .send(testUser);
    expect(res.statusCode).toBe(409);
  });

  it('should login with correct credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: testUser.email, password: testUser.password });
    expect(res.statusCode).toBe(200);
    expect(res.body.user.email).toBe(testUser.email);
  });

  it('should fail login with wrong password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: testUser.email, password: 'wrongpass' });
    expect(res.statusCode).toBe(401);
  });
});
