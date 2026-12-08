# Azure React Workshop Demo

A beginner-friendly React + Vite application designed for a Microsoft Azure Static Web Apps workshop.

## Run locally

Requirements: Node.js (LTS) and npm.

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Vite creates the production website in the `dist` folder.

## Deploy to Azure Static Web Apps

1. Push this project to a GitHub repository.
2. In the Azure Portal, create a **Static Web App**.
3. Choose **GitHub** as the deployment source and select this repository and branch.
4. Configure the build:
   - Build preset: **React** (or Custom)
   - App location: `/`
   - API location: leave blank
   - Output location: `dist`
5. Create the resource and wait for the GitHub Actions workflow to finish.
6. Open the URL shown in the Static Web App's Overview page.

## Demonstrate continuous deployment

Edit the heading in `src/App.jsx`, commit and push the change. Azure's GitHub Actions workflow will build and deploy the updated site.

## Notes

- `node_modules` is intentionally not included. Run `npm install` after extracting the ZIP.
- This is a frontend-only demo; it does not require an API or database.
- Do not commit secrets, access keys, or deployment tokens to GitHub.
