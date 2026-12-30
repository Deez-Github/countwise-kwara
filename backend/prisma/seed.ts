import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('The demonstration seed must not be run in production');
  }

  console.log('Seeding local development metadata only — DEMONSTRATION DATA — NOT OFFICIAL STATISTICS.');

  const pilotLGAs = ['Ilorin West', 'Ilorin East', 'Ilorin South'];
  for (const name of pilotLGAs) {
    await prisma.lGA.upsert({
      where: { name },
      update: {},
      create: {
        name,
        description: 'DEMONSTRATION DATA — NOT OFFICIAL STATISTICS. Pilot LGA reference record.'
      }
    });
  }

  await prisma.dataSource.upsert({
    where: { name: 'Local demonstration source' },
    update: {},
    create: {
      name: 'Local demonstration source',
      description: 'DEMONSTRATION DATA — NOT OFFICIAL STATISTICS. No genuine population values are stored.',
      type: 'demonstration',
      verificationStatus: 'unverified'
    }
  });

  const adminPassword = process.env.ADMIN_PASSWORD;
  if (adminPassword) {
    if (
      adminPassword.length < 16 ||
      /^(your_|set_|change_me|changeme|replace_me)/i.test(adminPassword)
    ) {
      throw new Error('ADMIN_PASSWORD must be a non-placeholder password of at least 16 characters');
    }
    await prisma.user.upsert({
      where: { email: 'admin@localhost' },
      update: {},
      create: {
        email: 'admin@localhost',
        password: await bcrypt.hash(adminPassword, 12),
        name: 'Local Administrator',
        role: 'admin'
      }
    });
  } else {
    console.warn('ADMIN_PASSWORD is not set; no local administrator account was created.');
  }
}

main()
  .catch((error) => {
    console.error('Seeding failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
