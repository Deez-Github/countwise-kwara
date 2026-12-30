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
- PostgreSQL database
- Prisma ORM

### AI Integration
- OpenRouter API integration
- Configurable AI models (default: qwen/qwen3-coder)

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Install PostgreSQL and create a dedicated local development database.
2. Copy `backend/.env.example` to `backend/.env`.
3. Set `DATABASE_URL` to the local PostgreSQL connection and generate a unique `JWT_SECRET`.
4. Install backend and frontend dependencies.
5. Inspect the database with `npx prisma migrate status` before applying any migrations.
6. Start the backend and frontend.

Never use a production database URL for local development. Do not run `prisma migrate reset` against a database containing data. Production uses PostgreSQL configured through Render's private environment variables; frontend deployments connect through `VITE_API_URL` and must never contain backend credentials.

Detailed installation instructions can be found in the setup documentation.

## Project Structure

```
countwise-kwara/
├── frontend/          # React frontend application
├── backend/           # Node.js Express backend API
├── data/              # Data files and templates
├── docs/              # Documentation
├── tests/             # Test files
└── README.md         # This file
```

## Development

This project follows a monorepo structure with separate frontend and backend directories. Both applications can be developed and deployed independently.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built for the Kwara AI Summit 2.0 hackathon
- Powered by FieldProof AI engine
- Designed for Kwara State, Nigeria population data management