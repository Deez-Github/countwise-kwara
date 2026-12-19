const { PrismaClient } = require('@prisma/client');

async function testAndSeed() {
  const prisma = new PrismaClient();
  
  try {
    console.log('Testing database connection...');
    
    // Test connection by counting existing records
    const userCount = await prisma.user.count();
    console.log(`Found ${userCount} existing users in database`);
    
    if (userCount === 0) {
      console.log('Database is empty, seeding with DEMONSTRATION DATA — NOT OFFICIAL STATISTICS...');
      
      // Create sample LGAs
      const ilorinWest = await prisma.lGA.create({
        data: {
          name: 'Ilorin West (DEMONSTRATION DATA)',
          description: 'Western Local Government Area of Ilorin - DEMONSTRATION DATA ONLY'
        }
      });

      const ilorinEast = await prisma.lGA.create({
        data: {
          name: 'Ilorin East (DEMONSTRATION DATA)',
          description: 'Eastern Local Government Area of Ilorin - DEMONSTRATION DATA ONLY'
        }
      });

      console.log('Created sample LGAs with DEMONSTRATION DATA');
      
      // Create sample users
      const adminUser = await prisma.user.create({
        data: {
          email: 'admin@countwise-kwara-demo.gov.ng',
          password: 'demo_password_hashed',
          name: 'Admin User (Demo)',
          role: 'admin'
        }
      });

      const verifierUser = await prisma.user.create({
        data: {
          email: 'verifier@countwise-kwara-demo.gov.ng',
          password: 'demo_password_hashed',
          name: 'Verifier User (Demo)',
          role: 'verifier'
        }
      });

      console.log('Created sample users with DEMONSTRATION DATA');
      console.log('Seeding completed successfully with DEMONSTRATION DATA — NOT OFFICIAL STATISTICS!');
    } else {
      console.log('Database already contains data, skipping seeding');
    }
    
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

testAndSeed();