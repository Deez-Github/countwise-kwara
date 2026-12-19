# CountWise Kwara Database Setup and Seeding Guide

## Prerequisites Check

First, verify that Node.js and npm are installed on your local machine:

```bash
node --version
npm --version
```

If not installed, download and install Node.js from https://nodejs.org/

## Database Setup Instructions

### 1. Install Backend Dependencies

Navigate to the backend directory and install dependencies:

```bash
cd countwise-kwara/backend
npm install
```

This will install all required packages including:
- Express.js and related middleware
- Prisma ORM and Prisma Client
- TypeScript and development tools
- Authentication and security packages

### 2. Generate Prisma Client

Generate the Prisma client based on your schema:

```bash
npx prisma generate
```

This creates the TypeScript client that allows your application to communicate with the database.

### 3. Run Initial Database Migration

Create and apply the initial database migration:

```bash
npx prisma migrate dev --name init
```

This will:
- Create the `dev.db` SQLite database file
- Apply the schema defined in `prisma/schema.prisma`
- Create all tables with proper relationships

### 4. Execute Database Seeding

Run the pre-configured seed script:

```bash
npm run seed
```

Or alternatively:

```bash
npx ts-node prisma/seed.ts
```

## Expected Results

After successful execution, your database will contain:

### Demonstration LGAs
- Ilorin West (DEMONSTRATION DATA)
- Ilorin East (DEMONSTRATION DATA)
- Ilorin South (DEMONSTRATION DATA)

### Demonstration Wards
- Ajikobi (DEMO)
- Oke Oyi (DEMO)
- Iyana Offa (DEMO)
- Gaa Odota (DEMO)
- Olorunsogo (DEMO)
- Oke Aro (DEMO)
- Gambari (DEMO)

### Demonstration Data Sources
- GRID3 Nigeria Population Distribution (DEMONSTRATION)
- WorldPop Nigeria 2020 (DEMONSTRATION)
- Nigeria Population Census 2006 (DEMONSTRATION)

### Demonstration Users
- Admin User (Demo) - admin@countwise-kwara-demo.gov.ng
- Verifier User (Demo) - verifier@countwise-kwara-demo.gov.ng

### Demonstration Population Records
Sample population data for the wards with clear labeling as DEMONSTRATION DATA

## Verification

To verify the seeding was successful, you can:

1. Use Prisma Studio to browse the database:
   ```bash
   npx prisma studio
   ```

2. Or check the console output which should show:
   ```
   Starting database seeding with DEMONSTRATION DATA — NOT OFFICIAL STATISTICS...
   Seeding completed successfully with DEMONSTRATION DATA — NOT OFFICIAL STATISTICS!
   ```

## Important Notes

⚠️ **ALL DATA IS LABELED AS DEMONSTRATION DATA — NOT OFFICIAL STATISTICS**

Every piece of data inserted includes explicit disclaimers that this is demonstration data only, ensuring no confusion with actual population statistics for Kwara State.

The application is now ready to run with demonstration data for testing and presentation purposes.