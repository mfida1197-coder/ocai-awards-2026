const request = require('supertest');
const app = require('../src/app');
const User = require('../src/models/User');
const { useTestDatabase } = require('./helpers/testDatabase');

useTestDatabase();

const newMember = {
  name: 'Ayesha Khan',
  email: 'ayesha@test.example.com',
  password: 'Password123',
};

describe('POST /api/auth/register', () => {
  it('creates an account and returns a token without the password', async () => {
    const response = await request(app).post('/api/auth/register').send(newMember);

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.token).toEqual(expect.any(String));
    expect(response.body.data.user).toMatchObject({ email: newMember.email, role: 'user' });
    expect(response.body.data.user.password).toBeUndefined();
  });

  it('stores a bcrypt hash instead of the plain password', async () => {
    await request(app).post('/api/auth/register').send(newMember);

    const storedUser = await User.findOne({ email: newMember.email }).select('+password');
    expect(storedUser.password).not.toBe(newMember.password);
    expect(storedUser.password).toMatch(/^\$2[aby]\$10\$/);
  });

  it('ignores a role sent by the client so nobody can register as an admin', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({ ...newMember, role: 'admin' });

    expect(response.status).toBe(201);
    expect(response.body.data.user.role).toBe('user');
  });

  it('rejects a second account with the same email with a 409', async () => {
    await request(app).post('/api/auth/register').send(newMember);
    const response = await request(app).post('/api/auth/register').send(newMember);

    expect(response.status).toBe(409);
    expect(response.body).toEqual({
      success: false,
      message: 'An account with this email already exists',
    });
  });

  it('rejects a password shorter than eight characters with a 400', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({ ...newMember, password: 'abc12' });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toMatch(/password/);
  });

  it('rejects an invalid email address with a 400', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({ ...newMember, email: 'not-an-email' });

    expect(response.status).toBe(400);
  });
});

describe('POST /api/auth/login', () => {
  beforeEach(async () => {
    await request(app).post('/api/auth/register').send(newMember);
  });

  it('returns a token for the correct email and password', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: newMember.email, password: newMember.password });

    expect(response.status).toBe(200);
    expect(response.body.data.token).toEqual(expect.any(String));
    expect(response.body.data.user.password).toBeUndefined();
  });

  it('rejects a wrong password with a 401 and a message that does not reveal which field was wrong', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: newMember.email, password: 'WrongPassword1' });

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ success: false, message: 'Incorrect email or password' });
  });

  it('rejects an unknown email with the same 401 message', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: 'nobody@test.example.com', password: newMember.password });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe('Incorrect email or password');
  });
});

describe('protected routes', () => {
  it('rejects a request without a token with a 401', async () => {
    const response = await request(app).get('/api/nominations/me');

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  it('rejects a tampered token with a 401', async () => {
    const response = await request(app)
      .get('/api/nominations/me')
      .set('Authorization', 'Bearer not.a.real.token');

    expect(response.status).toBe(401);
  });
});
