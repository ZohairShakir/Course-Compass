# Course Compass - MERN Stack Developer Internship Assessment

A professional, production-ready course management and recommendation platform built with the MERN stack, Redis caching, and Gemini AI mock integration.

## 🚀 Features

### Backend
- **Robust Authentication**: JWT-based authentication with bcrypt password hashing.
- **Efficient Caching**: Redis integration for high-performance data retrieval.
- **CSV Data Processing**: Batch upload courses via CSV with automated parsing.
- **AI-Powered Recommendations**: Mock Gemini AI integration for personalized course suggestions.
- **Clean Architecture**: Organized folder structure following production best practices.

### Frontend (Next.js 15)
- **State Management**: React Context API for authentication and course data.
- **Client-Side Caching**: LocalStorage integration for persistent course listings.
- **Secure Dashboard**: Protected routes for admin operations.
- **Responsive Design**: Built with Tailwind CSS and shadcn/ui.

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Node.js, Express.js, MongoDB (Mongoose)
- **Caching**: Redis
- **Auth**: JWT, bcryptjs
- **DevOps**: Docker, Docker Compose

## 📦 Getting Started

### Prerequisites
- Node.js (v18+)
- Docker and Docker Compose

### Local Development (Manual)

1. **Backend Setup**:
   ```bash
   cd backend
   npm install
   # Create .env file based on .env.example
   npm run dev
   ```

2. **Frontend Setup**:
   ```bash
   npm install
   npm run dev
   ```

### Using Docker (Recommended)

```bash
cd backend
docker-compose up --build
```
This will spin up the Node.js server, MongoDB, and Redis.

## 📁 Project Structure

```text
backend/
├── config/             # DB and Redis configurations
├── controllers/        # Business logic
├── middleware/         # Auth and validation middlewares
├── models/             # Mongoose schemas
├── routes/             # API endpoints
├── uploads/            # Temporary CSV storage
├── utils/              # Helper functions (CSV parser)
├── server.js           # Entry point
└── Dockerfile          # Containerization
```

## 🚀 DevOps & Deployment Strategy

### CI/CD Pipeline Sketch
- **Build Stage**: Linting, type checking, and Docker image creation.
- **Test Stage**: Unit tests for controllers and integration tests for APIs.
- **Deploy Stage**: Automated deployment to staging/production on merge to `main`.

### GitHub Actions Workflow
```yaml
name: CI/CD Pipeline
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Build Docker Image
        run: docker build ./backend -t course-backend:${{ github.sha }}
```

### Production Deployment
- **Linux Strategy**: Deploy on Ubuntu using **PM2** for process management.
- **Reverse Proxy**: **Nginx** configured to handle SSL and proxy requests to the Node.js backend.
- **Environment Management**: Strict use of `.env` files and secret managers.

### Kafka Usage Examples
- **Logging/Events**: Stream system logs to a central ELK stack via Kafka.
- **Async Processing**: Offload complex recommendation calculations to a Kafka-driven worker service.

## 🧠 State Management & Caching

### State Management
We use the **React Context API** to avoid prop-drilling and maintain a clean global state for authentication and course data. This ensures a "single source of truth" across the application.

### Caching Strategy
1. **Server-Side**: Redis caches frequently accessed course lists and search results with a 1-hour TTL.
2. **Client-Side**: `localStorage` stores the initial course list to provide instant UI rendering on subsequent visits.

---
Built for the MERN Stack Developer Intern Assessment.
