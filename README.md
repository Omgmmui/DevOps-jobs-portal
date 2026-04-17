# DevOps Jobs Portal - India Focused

A full-stack job portal application for DevOps professionals in India.

## Tech Stack

- **Frontend**: React + Tailwind CSS + Vite
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **DevOps**: Docker, Kubernetes, GitHub Actions, AWS

## Quick Start

### Local Development

```bash
# Install dependencies
cd server && npm install
cd ../client && npm install

# Run backend
npm run dev

# Run frontend (new terminal)
cd ../client && npm run dev
```

### Docker

```bash
docker-compose up -d
```

## Features

- User authentication (Job Seeker / Recruiter / Admin roles)
- Job posting and browsing
- Job applications
- Recruiter dashboard
- Admin panel
- Payment integration (Razorpay/Stripe)
- Featured jobs
- Docker & Kubernetes deployment
- CI/CD pipeline

## Deployment

### AWS EKS

```bash
# Create cluster
terraform init
terraform apply

# Deploy
kubectl apply -f k8s/
```

### GitHub Actions

- Automatically builds and deploys on push to main
- Stores images in GitHub Container Registry

## Environment Variables

### Server (.env)

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/devops-jobs
JWT_SECRET=your-secret-key
```

### GitHub Secrets

- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION`
- `EKS_CLUSTER_NAME`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login |
| GET | `/api/jobs` | List jobs |
| POST | `/api/jobs` | Post job (recruiter) |
| POST | `/api/applications/:jobId` | Apply |
| GET | `/api/admin/stats` | Admin stats |

## License

MIT