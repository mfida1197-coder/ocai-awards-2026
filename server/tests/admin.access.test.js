const request = require('supertest');
const app = require('../src/app');
const { useTestDatabase } = require('./helpers/testDatabase');
const {
  createUser,
  createAdmin,
  createAward,
  authHeader,
  nominationBody,
} = require('./helpers/factories');

useTestDatabase();

const placeholderId = '64b7f0c2a1b2c3d4e5f60718';

const adminRoutes = [
  { method: 'get', path: '/api/admin/dashboard' },
  { method: 'get', path: '/api/admin/nominations' },
  {
    method: 'patch',
    path: `/api/admin/nominations/${placeholderId}/status`,
    body: { status: 'Accepted' },
  },
  {
    method: 'post',
    path: '/api/admin/awards',
    body: {
      title: 'Blocked Award',
      description: 'Should never be created.',
      eligibilityCriteria: 'Nobody, this request should be refused.',
    },
  },
  { method: 'patch', path: `/api/admin/awards/${placeholderId}`, body: { isActive: false } },
  { method: 'get', path: '/api/admin/users' },
];

describe.each(adminRoutes)('$method $path', ({ method, path, body }) => {
  it('rejects a visitor without a token with a 401', async () => {
    const response = await request(app)[method](path).send(body);

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  it('rejects a logged-in non-admin user with a 403', async () => {
    const user = await createUser();

    const response = await request(app)[method](path).set(authHeader(user)).send(body);

    expect(response.status).toBe(403);
    expect(response.body).toEqual({
      success: false,
      message: 'You do not have permission to do that',
    });
  });
});

describe('admin workflows', () => {
  it('returns dashboard counts for users and each nomination status', async () => {
    const admin = await createAdmin();
    const member = await createUser();
    const award = await createAward();
    await request(app)
      .post('/api/nominations')
      .set(authHeader(member))
      .send(nominationBody(award._id));

    const response = await request(app).get('/api/admin/dashboard').set(authHeader(admin));

    expect(response.status).toBe(200);
    expect(response.body.data).toMatchObject({
      totalUsers: 1,
      totalNominations: 1,
      pendingNominations: 1,
      acceptedNominations: 0,
      rejectedNominations: 0,
    });
    expect(response.body.data.recentNominations).toHaveLength(1);
  });

  it('accepts a nomination with remarks and the nominator sees the new status', async () => {
    const admin = await createAdmin();
    const member = await createUser();
    const award = await createAward();
    const created = await request(app)
      .post('/api/nominations')
      .set(authHeader(member))
      .send(nominationBody(award._id));

    const review = await request(app)
      .patch(`/api/admin/nominations/${created.body.data._id}/status`)
      .set(authHeader(admin))
      .send({ status: 'Accepted', adminRemarks: 'Strong nomination.' });
    const mine = await request(app).get('/api/nominations/me').set(authHeader(member));

    expect(review.status).toBe(200);
    expect(mine.body.data.items[0]).toMatchObject({
      status: 'Accepted',
      adminRemarks: 'Strong nomination.',
    });
  });

  it('rejects a status other than Accepted or Rejected with a 400', async () => {
    const admin = await createAdmin();

    const response = await request(app)
      .patch(`/api/admin/nominations/${placeholderId}/status`)
      .set(authHeader(admin))
      .send({ status: 'Approved' });

    expect(response.status).toBe(400);
  });

  it('returns a 404 when reviewing a nomination that does not exist', async () => {
    const admin = await createAdmin();

    const response = await request(app)
      .patch(`/api/admin/nominations/${placeholderId}/status`)
      .set(authHeader(admin))
      .send({ status: 'Rejected' });

    expect(response.status).toBe(404);
  });

  it('filters all nominations by status', async () => {
    const admin = await createAdmin();
    const member = await createUser();
    const award = await createAward();
    const created = await request(app)
      .post('/api/nominations')
      .set(authHeader(member))
      .send(nominationBody(award._id));
    await request(app)
      .post('/api/nominations')
      .set(authHeader(member))
      .send(nominationBody(award._id));
    await request(app)
      .patch(`/api/admin/nominations/${created.body.data._id}/status`)
      .set(authHeader(admin))
      .send({ status: 'Rejected' });

    const response = await request(app)
      .get('/api/admin/nominations?status=Rejected')
      .set(authHeader(admin));

    expect(response.status).toBe(200);
    expect(response.body.data.items).toHaveLength(1);
    expect(response.body.data.items[0].submittedBy.email).toBe(member.email);
  });

  it('creates an award, deactivates it, and hides it from the public listing', async () => {
    const admin = await createAdmin();

    const created = await request(app).post('/api/admin/awards').set(authHeader(admin)).send({
      title: 'Rising Star',
      description: 'For a newcomer who made a big impression this year.',
      eligibilityCriteria: 'First public work released in 2025 or 2026.',
    });
    const updated = await request(app)
      .patch(`/api/admin/awards/${created.body.data._id}`)
      .set(authHeader(admin))
      .send({ isActive: false });
    const publicListing = await request(app).get('/api/awards');
    const adminListing = await request(app).get('/api/awards?status=all').set(authHeader(admin));

    expect(created.status).toBe(201);
    expect(updated.body.data.isActive).toBe(false);
    expect(publicListing.body.data.items).toHaveLength(0);
    expect(adminListing.body.data.items).toHaveLength(1);
  });

  it('rejects an award with a title that already exists with a 409', async () => {
    const admin = await createAdmin();
    await createAward({ title: 'Community Champion' });

    const response = await request(app).post('/api/admin/awards').set(authHeader(admin)).send({
      title: 'community champion',
      description: 'Same title in a different case.',
      eligibilityCriteria: 'Should be refused as a duplicate.',
    });

    expect(response.status).toBe(409);
  });

  it('lists users with their nomination counts and never includes a password', async () => {
    const admin = await createAdmin();
    const member = await createUser();
    const award = await createAward();
    await request(app)
      .post('/api/nominations')
      .set(authHeader(member))
      .send(nominationBody(award._id));

    const response = await request(app).get('/api/admin/users').set(authHeader(admin));
    const listedMember = response.body.data.items.find((user) => user.email === member.email);

    expect(response.status).toBe(200);
    expect(listedMember.nominationCount).toBe(1);
    expect(JSON.stringify(response.body)).not.toMatch(/password/i);
  });
});
