# CountWise Kwara

**AI-Powered Population Intelligence and Community Data Management for Kwara State, Nigeria**

CountWise Kwara is a comprehensive web application designed to organize, analyze, and manage population data for Kwara State, with initial focus on Ilorin metropolitan area. The application helps planners, researchers, and government officials make informed decisions based on reliable population intelligence.

## Features

- **Dashboard**: Interactive overview of population data metrics
- **Population Intelligence**: Manage population counts, estimates, and projections
- **Interactive Map**: Visualize population distribution using Leaflet maps
- **Geographic References**: Comprehensive LGA and ward management system
- **Data Sources**: Catalog and track various population data sources
- **Community Submissions**: Allow organizations to submit population data
- **FieldProof AI**: Intelligent data validation and verification engine
- **Verification Centre**: Administrative review workflow for submitted data
- **Reports**: Generate comprehensive population analysis reports

## Technology Stack

### Frontend
- React with TypeScript
- Vite build system
- Tailwind CSS for styling
- React Router for navigation
- Recharts for data visualization
- Leaflet for interactive mapping

### Backend
- Node.js with Express
- TypeScript
- SQLite database
- Prisma ORM

### AI Integration
- OpenRouter API integration
- Configurable AI models (default: qwen/qwen3-coder)

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies for both frontend and backend
3. Configure environment variables
4. Initialize the database

### Backend Setup

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run seed
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Environment Variables

Create a `.env` file in the backend directory based on `.env.example`:

```bash
# Database Configuration
DATABASE_URL="file:./dev.db"

# OpenRouter API Configuration (optional)
OPENROUTER_API_KEY=your_openrouter_api_key_here
OPENROUTER_MODEL=qwen/qwen3-coder

# Application Configuration
PORT=3000
NODE_ENV=development

# Security
JWT_SECRET=your_jwt_secret_here
ADMIN_PASSWORD=your_admin_password_here
```

## Database Structure

The application includes demonstration data for:
- **LGAs**: Ilorin West, Ilorin East, Ilorin South (clearly labeled as DEMONSTRATION DATA)
- **Wards**: Sample wards with geographic boundaries
- **Data Sources**: GRID3, WorldPop, and Census data references
- **Population Records**: Sample population data with validation metadata
- **Users**: Admin and verifier accounts for demonstration

## API Endpoints

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

### Geographic Data
- `GET /api/geographic/lgas` - List all LGAs
- `GET /api/geographic/wards` - List all wards
- `GET /api/geographic/lga/:id` - Get specific LGA details

### Population Data
- `GET /api/population/records` - List population records
- `POST /api/population/records` - Create new population record
- `GET /api/population/record/:id` - Get specific record
- `PUT /api/population/record/:id` - Update record
- `DELETE /api/population/record/:id` - Delete record

### Data Sources
- `GET /api/datasources` - List data sources
- `POST /api/datasources` - Create new data source

### Community Submissions
- `GET /api/submissions` - List submissions
- `POST /api/submissions` - Create new submission
- `GET /api/submissions/:id` - Get submission details

### FieldProof AI Validation
- `POST /api/fieldproof/validate` - Validate dataset
- `POST /api/fieldproof/compare` - Compare records
- `POST /api/fieldproof/duplicates` - Detect duplicates
- `POST /api/fieldproof/analysis` - AI analysis of dataset

### Verification Workflow
- `GET /api/verification/pending` - List pending verifications
- `POST /api/verification/approve/:id` - Approve record
- `POST /api/verification/reject/:id` - Reject record

## FieldProof AI Integration

The application integrates with OpenRouter API for intelligent data validation:

1. **Deterministic Fallback**: All validation works without AI when API key is not configured
2. **API Key Configuration**: Set `OPENROUTER_API_KEY` in environment variables
3. **Model Selection**: Configurable via `OPENROUTER_MODEL` environment variable

## Data Quality Assurance

All data is clearly labeled as "DEMONSTRATION DATA — NOT OFFICIAL STATISTICS" to ensure no confusion with actual population statistics for Kwara State.

## Development

### Running Tests
```bash
cd backend
npm test
```

### Database Management
```bash
# View database in browser
npx prisma studio

# Reset database (deletes all data)
npx prisma migrate reset

# Create new migration after schema changes
npx prisma migrate dev --name migration_name
```

## Deployment

For production deployment:
1. Set `NODE_ENV=production` in environment variables
2. Use a production database (PostgreSQL recommended)
3. Configure proper security settings
4. Set up reverse proxy (nginx/Apache)
5. Configure SSL certificates

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Important Disclaimer

⚠️ **ALL DATA IS LABELED AS DEMONSTRATION DATA — NOT OFFICIAL STATISTICS**

Every piece of data inserted includes explicit disclaimers that this is demonstration data only, ensuring no confusion with actual population statistics for Kwara State.