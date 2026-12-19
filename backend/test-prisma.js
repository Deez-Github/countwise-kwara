const { PrismaClient } = require('@prisma/client');

async function testPrisma() {
  const prisma = new PrismaClient();
  
  try {
    console.log('Testing Prisma client...');
    
    // Try to connect to the database
    await prisma.$connect();
    console.log('Prisma client connected successfully!');
    
    // Try a simple query
    const users = await prisma.user.findMany();
    console.log(`Found ${users.length} users`);
    
  } catch (error) {
    console.error('Prisma test failed:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

testPrisma();