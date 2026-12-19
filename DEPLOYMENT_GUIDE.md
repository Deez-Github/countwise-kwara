# CountWise Kwara - Production Deployment Guide

## Prerequisites
1. GitHub repository with the latest code
2. Render account for backend deployment
3. Vercel account for frontend deployment
4. Neon PostgreSQL database (or any PostgreSQL provider)
5. OpenRouter API key

## Backend Deployment to Render

### Step 1: Prepare Database
1. Create a PostgreSQL database using Neon (https://neon.tech/)
2. Get your database connection string

### Step 2: Deploy to Render
1. Go to https://render.com and sign in
2. Click "New Web Service"
3. Connect your GitHub repository
4. Select the backend directory
5. Set the following configuration:
   - Name: `countwise-kwara-backend`
   - Region: Choose your preferred region
   - Branch: `main` (or your deployment branch)
   - Environment: `Node`
   - Build Command: `npm install && npx prisma generate && npm run build`
   - Start Command: `npm start`

### Step 3: Set Environment Variables
In Render dashboard, set these environment variables:
```
DATABASE_URL=your_neon_postgresql_connection_string
OPENROUTER_API_KEY=your_openrouter_api_key
JWT_SECRET=your_random_jwt_secret_string
ADMIN_PASSWORD=your_admin_password
FRONTEND_URL=https://your-vercel-app.vercel.app
NODE_ENV=production
```

### Step 4: Manual Database Migration and Seeding
After deployment completes:
1. Go to Render dashboard
2. Click on your service
3. Go to "Connect" tab
4. Click "Connect to SSH session"
5. Run these commands:
```bash
# Generate Prisma client
npx prisma generate

# Run database migration
npm run migrate:prod

# Seed the database with demonstration data
npm run seed:prod
```

## Frontend Deployment to Vercel

### Step 1: Deploy to Vercel
1. Go to https://vercel.com and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Select the frontend directory
5. Set the following configuration:
   - Framework Preset: `Vite`
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

### Step 2: Set Environment Variables
In Vercel dashboard, set this environment variable:
```
VITE_API_URL=https://countwise-kwara-backend.onrender.com
```

## Database Migration and Seeding

### PostgreSQL Setup (Neon)
1. Go to https://neon.tech and create an account
2. Create a new project
3. Copy the connection string (it will look like):
   `postgresql://username:password@host.neon.tech/database`

### Migration Commands
Run these commands in your local environment or via Render SSH:
```bash
# Generate Prisma client for PostgreSQL
npx prisma generate

# Run initial migration
npx prisma migrate dev --name init_production

# Seed with demonstration data
npm run seed
```

## Environment Variables Required

### Backend (.env)
```bash
DATABASE_URL=postgresql://username:password@host:port/database
OPENROUTER_API_KEY=your_openrouter_api_key_here
OPENROUTER_MODEL=qwen/qwen3-coder
PORT=3000
NODE_ENV=production
JWT_SECRET=your_jwt_secret_here
ADMIN_PASSWORD=your_admin_password_here
FRONTEND_URL=https://your-vercel-app.vercel.app
```

### Frontend (.env.production)
```bash
VITE_API_URL=https://your-render-app.onrender.com
```

## Testing the Deployment

### Backend Health Check
Visit: `https://your-render-app.onrender.com/api/health`

Expected response:
```json
{
  "status": "OK",
  "message": "CountWise Kwara API is running"
}
```

### Dashboard API Test
Visit: `https://your-render-app.onrender.com/api/dashboard/stats`

Expected response:
```json
{
  "success": true,
  "data": {
    "totalPopulationRecords": 0,
    "totalDatasets": 0,
    "lgasCovered": 0,
    "wardsWithBoundaries": 0,
    "communitySubmissions": 0,
    "pendingVerifications": 0,
    "approvedRecords": 0,
    "lastUpdated": "2023-12-19T10:30:00.000Z"
  }
}
```

## Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure `FRONTEND_URL` environment variable is set correctly in Render

2. **Database Connection Failed**: 
   - Verify `DATABASE_URL` format
   - Check if the database is accessible
   - Ensure the database user has proper permissions

3. **API Key Not Working**:
   - Verify `OPENROUTER_API_KEY` is set correctly
   - Check if the key has proper permissions

4. **Frontend Not Loading**:
   - Verify `VITE_API_URL` points to the correct backend URL
   - Check if both services are deployed successfully

### Checking Logs
- **Render**: Go to your service dashboard → Logs tab
- **Vercel**: Go to your project dashboard → Logs tab

## Next Steps After Deployment

1. Test all API endpoints
2. Verify database seeding worked correctly
3. Test the frontend application
4. Verify FieldProof AI integration
5. Test submission and verification workflows
6. Confirm all demonstration data is properly labeled

## Important Notes

⚠️ **ALL DATA IS LABELED AS DEMONSTRATION DATA — NOT OFFICIAL STATISTICS**

Every piece of data inserted includes explicit disclaimers that this is demonstration data only, ensuring no confusion with actual population statistics for Kwara State.

The application is now ready for hackathon submission with a complete working backend on Render and frontend on Vercel.