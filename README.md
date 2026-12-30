# my-api

A small Express API with an automated CI/CD pipeline.

Live: https://my-api-qf2e.onrender.com/health

## Tools
- CI/CD: GitHub Actions
- Artifact: Docker image on GitHub Container Registry
- Deployment target: Render

## Pipeline steps
1. Push to main or a feature/* branch
2. Install dependencies and run unit and integration tests (stops if a test fails)
3. Build the Docker image
4. On main only: push the image and deploy to Render
5. Health check: confirm the live API reports the new commit ID

## Manual trigger
GitHub -> Actions -> CI/CD -> Run workflow -> select main -> Run workflow

## Run locally
    npm ci
    npm test
    npm start
