import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function testConnection() {
  try {
    // Test the connection by counting users
    const userCount = await prisma.user.count();
    console.log(`Database connection successful! Found ${userCount} users.`);
  } catch (error) {
    console.error('Database connection failed:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testConnection();