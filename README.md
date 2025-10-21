# FinTrack API

A Node.js/Express REST API for the FinTrack personal finance management application.

## Features

- User authentication with JWT
- Account management
- Category management
- Financial record tracking
- MongoDB database integration
- Security middleware (helmet, rate limiting, etc.)

## Prerequisites

- Node.js (v14 or higher - recommended v20)
- MongoDB database (local or Atlas)
- npm or yarn

## Installation

1. Clone the repository:

```bash
git clone https://github.com/DeveloperMastery/fintrack-api
cd fintrack-api
```

2. Install dependencies:

```bash
npm install
```

3. Create environment file:

```bash
cp .env
```

4. Configure environment variables in `.env`:

```env
MONGODB_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/your-database
JWT_SECRET=your-super-secret-jwt-key
NODE_ENV=development
PORT=5000
```

## Running the Application

### Development

```bash
npm run server
```

### Production

```bash
npm start
```

The API will be available at `http://localhost:5000`

## API Endpoints

### Authentication

- `POST /users` - Register new user
- `POST /auth` - Login user
- `GET /auth` - Get current user (protected)

### Accounts

- `GET /accounts` - Get all accounts (protected)
- `POST /accounts` - Create new account (protected)
- `PUT /accounts/:id` - Update account (protected)
- `DELETE /accounts/:id` - Delete account (protected)

### Categories

- `GET /categories` - Get all categories (protected)
- `POST /categories` - Create new category (protected)
- `PUT /categories/:id` - Update category (protected)
- `DELETE /categories/:id` - Delete category (protected)

### Records

- `GET /records` - Get all records (protected)
- `POST /records` - Create new record (protected)
- `PUT /records/:id` - Update record (protected)
- `DELETE /records/:id` - Delete record (protected)

## Environment Variables

| Variable      | Description                          | Required |
| ------------- | ------------------------------------ | -------- |
| `MONGODB_URI` | MongoDB connection string            | Yes      |
| `JWT_SECRET`  | Secret key for JWT tokens            | Yes      |
| `NODE_ENV`    | Environment (development/production) | No       |
| `PORT`        | Server port (default: 5001)          | No       |

## Docker Setup

### Development with Docker Compose

For local development with hot reload and MongoDB:

```bash
# Start development environment
docker-compose -f docker-compose.dev.yaml up -d

# View logs
docker-compose -f docker-compose.dev.yaml logs -f api

# Stop environment
docker-compose -f docker-compose.dev.yaml down
```

### Production Deployment

For production deployment (e.g., Digital Ocean + Atlas):

1. **Create production `.env` file:**

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@your-atlas-cluster.mongodb.net/database
JWT_SECRET=your_strong_secret_here
CORS_ORIGINS=https://yourfrontend.vercel.app
```

2. **Deploy using the script:**

```bash
./deploy.sh
```

3. **Health check:**

```bash
curl http://localhost:5001/health
```

4. **Test Dockerfile locally:**

```bash
# Build and test manually
docker build -t fintrack-api .
docker run -d --name test-api -p 8080:5000 --env NODE_ENV=production --env MONGODB_URI=your_uri money-manager-api
curl http://localhost:8080/health
docker stop test-api && docker rm test-api
```

### Docker Architecture

- **Development**: Docker Compose with local MongoDB
- **Production**: Single container + MongoDB Atlas
- **Frontend Desktop**: Deployed separately
- **Frontend Mobile Android**: Published on Google Play Store

## Security Features

- JWT authentication
- Password hashing with bcrypt
- Rate limiting
- CORS protection
- XSS protection
- MongoDB injection protection
- Helmet security headers

## Contributing

1. Clone the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request
