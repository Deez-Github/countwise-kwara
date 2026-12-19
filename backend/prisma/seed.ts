import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seeding with DEMONSTRATION DATA — NOT OFFICIAL STATISTICS...');
  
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

  const ilorinSouth = await prisma.lGA.create({
    data: {
      name: 'Ilorin South (DEMONSTRATION DATA)',
      description: 'Southern Local Government Area of Ilorin - DEMONSTRATION DATA ONLY'
    }
  });

  // Create sample wards
  const wards = [
    { name: 'Ajikobi (DEMO)', lgaId: ilorinWest.id },
    { name: 'Oke Oyi (DEMO)', lgaId: ilorinWest.id },
    { name: 'Iyana Offa (DEMO)', lgaId: ilorinWest.id },
    { name: 'Gaa Odota (DEMO)', lgaId: ilorinEast.id },
    { name: 'Olorunsogo (DEMO)', lgaId: ilorinEast.id },
    { name: 'Oke Aro (DEMO)', lgaId: ilorinSouth.id },
    { name: 'Gambari (DEMO)', lgaId: ilorinSouth.id }
  ];

  for (const wardData of wards) {
    await prisma.ward.create({
      data: wardData
    });
  }

  // Create sample data sources
  const grid3 = await prisma.dataSource.create({
    data: {
      name: 'GRID3 Nigeria Population Distribution (DEMONSTRATION)',
      description: 'Gridded Population of the World, Version 4 (GPWv4): Nigeria Population Density - DEMONSTRATION DATA ONLY',
      type: 'GRID3',
      url: 'https://www.grid3.org/'
    }
  });

  const worldPop = await prisma.dataSource.create({
    data: {
      name: 'WorldPop Nigeria 2020 (DEMONSTRATION)',
      description: 'WorldPop provides open access to spatial demographic datasets - DEMONSTRATION DATA ONLY',
      type: 'WorldPop',
      url: 'https://www.worldpop.org/'
    }
  });

  const census2006 = await prisma.dataSource.create({
    data: {
      name: 'Nigeria Population Census 2006 (DEMONSTRATION)',
      description: 'Official Nigerian census data from 2006 - DEMONSTRATION DATA ONLY',
      type: 'Census',
      url: 'https://nigerianstat.gov.ng/'
    }
  });

  // Create sample population records
  const populationRecords = [
    {
      wardId: 1, // Ajikobi
      dataSourceId: grid3.id,
      year: 2020,
      population: 15000,
      maleCount: 7200,
      femaleCount: 7800,
      age0to14: 4500,
      age15to64: 8500,
      age65plus: 2000,
      notes: 'DEMONSTRATION DATA - Estimated from satellite imagery',
      submittedById: 1
    },
    {
      wardId: 2, // Oke Oyi
      dataSourceId: worldPop.id,
      year: 2020,
      population: 12500,
      maleCount: 6100,
      femaleCount: 6400,
      age0to14: 3800,
      age15to64: 7200,
      age65plus: 1500,
      notes: 'DEMONSTRATION DATA - WorldPop model estimate',
      submittedById: 1
    },
    {
      wardId: 3, // Iyana Offa
      dataSourceId: census2006.id,
      year: 2006,
      population: 8900,
      maleCount: 4400,
      femaleCount: 4500,
      age0to14: 2700,
      age15to64: 5200,
      age65plus: 1000,
      notes: 'DEMONSTRATION DATA - Census recorded data',
      submittedById: 1
    }
  ];

  for (const record of populationRecords) {
    await prisma.populationRecord.create({
      data: record
    });
  }

  // Create sample users
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@countwise-kwara-demo.gov.ng',
      password: 'demo_password_hashed', // In real app, this would be hashed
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

  console.log('Seeding completed successfully with DEMONSTRATION DATA — NOT OFFICIAL STATISTICS!');
}

main()
  .catch((e) => {
    console.error('Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });