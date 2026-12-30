import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';
import { authenticateCredentials } from './authService';

const testDatabaseUrl = process.env.TEST_DATABASE_URL;
let prisma: PrismaClient | undefined;
let testEmail: string | undefined;

if (testDatabaseUrl) {
  const parsedUrl = new URL(testDatabaseUrl);
  if (parsedUrl.protocol !== 'postgresql:' && parsedUrl.protocol !== 'postgres:') {
    throw new Error('TEST_DATABASE_URL must use PostgreSQL');
  }
  if (!/(^|[_-])test($|[_-])/i.test(parsedUrl.pathname.replace(/^\//, ''))) {
    throw new Error('Refusing database auth integration test: database name must clearly include "test"');
  }
  prisma = new PrismaClient({ datasources: { db: { url: testDatabaseUrl } } });
}

describe.skipIf(!testDatabaseUrl)('database-backed authentication', () => {
  beforeAll(async () => {
    await prisma!.$connect();
    testEmail = `auth-test-${randomUUID()}@example.invalid`;
    await prisma!.user.create({
      data: {
        email: testEmail,
        password: await bcrypt.hash('Correct-test-password-123!', 12),
        role: 'user'
      }
    });
  });

  afterAll(async () => {
    if (testEmail) {
      await prisma!.user.deleteMany({ where: { email: testEmail } });
    }
    await prisma?.$disconnect();
  });

  it('accepts the correct password and rejects incorrect credentials', async () => {
    expect(await authenticateCredentials(prisma!, testEmail!, 'Wrong-password-123!')).toBeNull();
    expect(await authenticateCredentials(prisma!, testEmail!, 'Correct-test-password-123!')).toMatchObject({
      email: testEmail,
      role: 'user'
    });
    expect(await authenticateCredentials(prisma!, 'missing@example.invalid', 'Wrong-password-123!')).toBeNull();
  });
});
