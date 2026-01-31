# SaaS Starter (React + Firebase + Google Cloud)

## Project overview
This starter provides a modern SaaS scaffold with React + Vite + MUI, Firebase Authentication and Firestore, and backend services deployed to Google Cloud Run. It includes a sample Cloud Function, a Cloud Run API service, and a GitHub Actions pipeline for build and deploy.

## Directory structure
- `src/` React application source
- `services/api/` Cloud Run API service (Express + TypeScript)
- `services/web/` Docker config for serving the Vite build on Cloud Run
- `functions/` Firebase Cloud Functions (sample HTTP function)
- `infra/` Cloud Run service YAML manifests

## Setup instructions
### 1) Create the Vite project
```bash
npm create vite@latest saas-starter -- --template react-ts
cd saas-starter
```

### 2) Install dependencies
```bash
npm install
```

### 3) Firebase CLI setup
```bash
npm install -g firebase-tools
firebase login
firebase use --add
firebase init firestore functions
```

### 4) Enable Firebase Authentication providers
- Go to Firebase Console → Authentication → Sign-in method
- Enable Email/Password and Google

### 5) Configure Firestore
- Firebase Console → Firestore Database → Create database (production mode)
- Deploy rules:
```bash
firebase deploy --only firestore:rules
```

### 6) Google Cloud SDK setup
```bash
gcloud init
gcloud auth login
```

### 7) Create Google Cloud project resources
```bash
gcloud config set project YOUR_PROJECT_ID

gcloud services enable \
  run.googleapis.com \
  artifactregistry.googleapis.com \
  cloudbuild.googleapis.com

# Create Artifact Registry repo
export REGION=us-central1
export REPOSITORY=saas-starter

gcloud artifacts repositories create $REPOSITORY \
  --repository-format=docker \
  --location=$REGION \
  --description="SaaS starter images"
```

### 8) Configure environment variables
Create a local `.env` using `.env.example` and Firebase web app credentials:
```bash
cp .env.example .env
```

Fill in the Firebase values from Firebase Console → Project settings → Your apps → Web app config.

## Development commands
```bash
npm run dev
```

### Cloud Functions (local)
```bash
cd functions
npm install
npm run build
firebase emulators:start --only functions
```

### Cloud Run API (local)
```bash
cd services/api
npm install
npm run build
npm run start
```

## Deployment commands
### Build and deploy Cloud Run API
```bash
export REGION=us-central1
export PROJECT_ID=YOUR_PROJECT_ID
export REPOSITORY=saas-starter
export API_IMAGE=$REGION-docker.pkg.dev/$PROJECT_ID/$REPOSITORY/saas-starter-api:latest

cd services/api
npm install
npm run build
cd ../../

docker build -t $API_IMAGE -f services/api/Dockerfile services/api

docker push $API_IMAGE

gcloud run deploy saas-starter-api \
  --image $API_IMAGE \
  --region $REGION \
  --platform managed \
  --allow-unauthenticated \
  --set-env-vars ALLOWED_ORIGIN=https://YOUR_WEB_DOMAIN
```

### Build and deploy Cloud Run web app
```bash
export REGION=us-central1
export PROJECT_ID=YOUR_PROJECT_ID
export REPOSITORY=saas-starter
export WEB_IMAGE=$REGION-docker.pkg.dev/$PROJECT_ID/$REPOSITORY/saas-starter-web:latest

# Build image with Firebase + API config baked in

docker build \
  --build-arg VITE_API_BASE_URL=https://YOUR_API_DOMAIN \
  --build-arg VITE_FIREBASE_API_KEY=YOUR_KEY \
  --build-arg VITE_FIREBASE_AUTH_DOMAIN=YOUR_DOMAIN \
  --build-arg VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID \
  --build-arg VITE_FIREBASE_STORAGE_BUCKET=YOUR_BUCKET \
  --build-arg VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID \
  --build-arg VITE_FIREBASE_APP_ID=YOUR_APP_ID \
  --build-arg VITE_FIREBASE_MEASUREMENT_ID=YOUR_MEASUREMENT_ID \
  -t $WEB_IMAGE -f services/web/Dockerfile .

docker push $WEB_IMAGE

gcloud run deploy saas-starter-web \
  --image $WEB_IMAGE \
  --region $REGION \
  --platform managed \
  --allow-unauthenticated
```

## Environment variables and secrets
```bash
# Example: set ALLOWED_ORIGIN for CORS on the API service
gcloud run services update saas-starter-api \
  --region $REGION \
  --set-env-vars ALLOWED_ORIGIN=https://YOUR_WEB_DOMAIN

# Example: create a secret and bind it to Cloud Run
printf "super-secret" | gcloud secrets create API_SECRET --data-file=-
gcloud secrets add-iam-policy-binding API_SECRET \
  --member=serviceAccount:YOUR_SERVICE_ACCOUNT \
  --role=roles/secretmanager.secretAccessor
gcloud run services update saas-starter-api \
  --region $REGION \
  --set-secrets API_SECRET=API_SECRET:latest
```

### Deploy Firebase Cloud Function
```bash
cd functions
npm install
npm run build
firebase deploy --only functions
```

## CI/CD (GitHub Actions)
The workflow in `.github/workflows/deploy.yml` builds and deploys the web and API services to Cloud Run on every push to `main` or manual trigger. It uses Workload Identity Federation (OIDC) for auth.

### Required GitHub Secrets
- `GCP_PROJECT_ID`
- `GCP_REGION`
- `GAR_REPOSITORY`
- `GCP_WIF_PROVIDER`
- `GCP_WIF_SERVICE_ACCOUNT`
- `VITE_API_BASE_URL`
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_FIREBASE_MEASUREMENT_ID`
- `API_ALLOWED_ORIGIN`

## Linking Firebase config with the frontend
1. In Firebase Console, create a Web App and copy the config values.
2. Put those values in `.env` for local dev.
3. For Cloud Run, pass them as Docker build args (local) or as GitHub Secrets (CI/CD).

## Local testing
- Run the API service: `services/api` on `http://localhost:8080/health`
- Run the web app: `http://localhost:5173`
- Verify Firestore operations on the Dashboard page once authenticated.

## Cloud testing
- Cloud Run API: `https://YOUR_API_DOMAIN/health`
- Cloud Run web app: `https://YOUR_WEB_DOMAIN`
- Cloud Function: `https://REGION-YOUR_PROJECT_ID.cloudfunctions.net/helloFunction`
