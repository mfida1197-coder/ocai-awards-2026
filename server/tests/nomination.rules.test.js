const request = require('supertest');
const app = require('../src/app');
const Nomination = require('../src/models/Nomination');
const { useTestDatabase } = require('./helpers/testDatabase');
const { createUser, createAward, authHeader, nominationBody } = require('./helpers/factories');

useTestDatabase();

function submitNomination(user, body) {
  return request(app).post('/api/nominations').set(authHeader(user)).send(body);
}

describe('nomination ID and default status', () => {
  it('gives a new nomination a generated OCAI-2026 ID and a Pending status', async () => {
    const user = await createUser();
    const award = await createAward();

    const response = await submitNomination(user, nominationBody(award._id));

    expect(response.status).toBe(201);
    expect(response.body.data.nominationId).toMatch(/^OCAI-2026-[A-Z0-9]{6}$/);
    expect(response.body.data.status).toBe('Pending');
    expect(response.body.data.award.title).toBe(award.title);
  });

  it('never gives two nominations the same ID', async () => {
    const user = await createUser();
    const award = await createAward();

    const first = await submitNomination(user, nominationBody(award._id));
    const second = await submitNomination(user, nominationBody(award._id));

    expect(first.body.data.nominationId).not.toBe(second.body.data.nominationId);
  });
});

describe('two-category limit', () => {
  it('allows nominations in two different categories', async () => {
    const user = await createUser();
    const firstAward = await createAward();
    const secondAward = await createAward();

    const first = await submitNomination(user, nominationBody(firstAward._id));
    const second = await submitNomination(user, nominationBody(secondAward._id));

    expect(first.status).toBe(201);
    expect(second.status).toBe(201);
  });

  it('rejects a third nomination in a new category', async () => {
    const user = await createUser();
    const [firstAward, secondAward, thirdAward] = await Promise.all([
      createAward(),
      createAward(),
      createAward(),
    ]);
    await submitNomination(user, nominationBody(firstAward._id));
    await submitNomination(user, nominationBody(secondAward._id));

    const response = await submitNomination(user, nominationBody(thirdAward._id));

    expect(response.status).toBe(409);
    expect(response.body).toEqual({
      success: false,
      message: "You've already nominated in two categories — that's the maximum.",
    });
    expect(await Nomination.countDocuments({ submittedBy: user._id })).toBe(2);
  });

  it('still allows a different nominee in a category the user already used', async () => {
    const user = await createUser();
    const firstAward = await createAward();
    const secondAward = await createAward();
    await submitNomination(user, nominationBody(firstAward._id));
    await submitNomination(user, nominationBody(secondAward._id));

    const response = await submitNomination(user, nominationBody(firstAward._id));

    expect(response.status).toBe(201);
  });

  it('counts the limit per user, so another user can still nominate in a third category', async () => {
    const firstUser = await createUser();
    const secondUser = await createUser();
    const awards = await Promise.all([createAward(), createAward(), createAward()]);
    await submitNomination(firstUser, nominationBody(awards[0]._id));
    await submitNomination(firstUser, nominationBody(awards[1]._id));

    const response = await submitNomination(secondUser, nominationBody(awards[2]._id));

    expect(response.status).toBe(201);
  });
});

describe('duplicate prevention', () => {
  it('rejects the same nominee email in the same category from the same user with a 409', async () => {
    const user = await createUser();
    const award = await createAward();
    const body = nominationBody(award._id);
    await submitNomination(user, body);

    const response = await submitNomination(user, { ...body, nomineeName: 'Different Name' });

    expect(response.status).toBe(409);
    expect(response.body).toEqual({
      success: false,
      message: "You've already nominated this person for this award.",
    });
  });

  it('treats nominee emails as case-insensitive when checking for duplicates', async () => {
    const user = await createUser();
    const award = await createAward();
    const body = nominationBody(award._id, { nomineeEmail: 'zara@test.example.com' });
    await submitNomination(user, body);

    const response = await submitNomination(user, {
      ...body,
      nomineeEmail: 'ZARA@test.example.com',
    });

    expect(response.status).toBe(409);
  });

  it('allows the same nominee in a different category', async () => {
    const user = await createUser();
    const firstAward = await createAward();
    const secondAward = await createAward();
    const nomineeEmail = 'same.person@test.example.com';
    await submitNomination(user, nominationBody(firstAward._id, { nomineeEmail }));

    const response = await submitNomination(
      user,
      nominationBody(secondAward._id, { nomineeEmail }),
    );

    expect(response.status).toBe(201);
  });

  it('is backed by a unique index, so the database rejects a duplicate even without the service', async () => {
    const user = await createUser();
    const award = await createAward();
    const record = {
      submittedBy: user._id,
      award: award._id,
      nominateFor: 'someone',
      nomineeName: 'Index Test',
      nomineeEmail: 'index@test.example.com',
      nomineePhone: '+92 300 1234567',
      biography: 'Inserted straight through the model to prove the index works.',
      ageGroup: '26-40',
    };
    await Nomination.create({ ...record, nominationId: 'OCAI-2026-AAAAAA' });

    await expect(
      Nomination.create({ ...record, nominationId: 'OCAI-2026-BBBBBB' }),
    ).rejects.toMatchObject({ code: 11000 });
  });

  it('uses the account email for self-nominations so the duplicate rule cannot be dodged', async () => {
    const user = await createUser();
    const award = await createAward();
    const selfNomination = { nominateFor: 'self', nomineeName: user.name };
    await submitNomination(
      user,
      nominationBody(award._id, { ...selfNomination, nomineeEmail: 'first@test.example.com' }),
    );

    const response = await submitNomination(
      user,
      nominationBody(award._id, { ...selfNomination, nomineeEmail: 'second@test.example.com' }),
    );

    expect(response.status).toBe(409);
  });
});

describe('guardian requirement for nominees aged 8–17', () => {
  it('rejects a nominee aged 8–17 without guardian details with a 400', async () => {
    const user = await createUser();
    const award = await createAward();

    const response = await submitNomination(user, nominationBody(award._id, { ageGroup: '8-17' }));

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      success: false,
      message: "Nominees aged 8–17 need a parent or legal guardian's name and contact.",
    });
  });

  it('rejects a nominee aged 8–17 with a guardian name but no contact', async () => {
    const user = await createUser();
    const award = await createAward();

    const response = await submitNomination(
      user,
      nominationBody(award._id, { ageGroup: '8-17', guardianName: 'Farah Ahmed' }),
    );

    expect(response.status).toBe(400);
  });

  it('accepts a nominee aged 8–17 when guardian name and contact are given', async () => {
    const user = await createUser();
    const award = await createAward();

    const response = await submitNomination(
      user,
      nominationBody(award._id, {
        ageGroup: '8-17',
        guardianName: 'Farah Ahmed',
        guardianContact: '+92 300 7654321',
      }),
    );

    expect(response.status).toBe(201);
    expect(response.body.data.guardianName).toBe('Farah Ahmed');
  });

  it('does not store guardian details for adult nominees', async () => {
    const user = await createUser();
    const award = await createAward();

    const response = await submitNomination(
      user,
      nominationBody(award._id, {
        ageGroup: '18-25',
        guardianName: 'Not Needed',
        guardianContact: '+92 300 7654321',
      }),
    );

    expect(response.status).toBe(201);
    expect(response.body.data.guardianName).toBeUndefined();
  });
});

describe('award availability and input validation', () => {
  it('rejects a nomination for an inactive award with a 404', async () => {
    const user = await createUser();
    const award = await createAward({ isActive: false });

    const response = await submitNomination(user, nominationBody(award._id));

    expect(response.status).toBe(404);
  });

  it('rejects a nomination with a missing nominee name with a 400', async () => {
    const user = await createUser();
    const award = await createAward();
    const body = nominationBody(award._id);
    delete body.nomineeName;

    const response = await submitNomination(user, body);

    expect(response.status).toBe(400);
    expect(response.body.message).toMatch(/nomineeName/);
  });

  it('rejects a nomination from a visitor who is not logged in with a 401', async () => {
    const award = await createAward();

    const response = await request(app).post('/api/nominations').send(nominationBody(award._id));

    expect(response.status).toBe(401);
  });
});

describe('GET /api/nominations/me', () => {
  it('returns only the logged-in user’s own nominations', async () => {
    const owner = await createUser();
    const otherUser = await createUser();
    const award = await createAward();
    await submitNomination(owner, nominationBody(award._id, { nomineeName: 'Owner Nominee' }));
    await submitNomination(otherUser, nominationBody(award._id, { nomineeName: 'Other Nominee' }));

    const response = await request(app).get('/api/nominations/me').set(authHeader(owner));

    expect(response.status).toBe(200);
    expect(response.body.data.items).toHaveLength(1);
    expect(response.body.data.items[0].nomineeName).toBe('Owner Nominee');
    expect(response.body.data.pagination).toMatchObject({ page: 1, total: 1, totalPages: 1 });
  });
});
