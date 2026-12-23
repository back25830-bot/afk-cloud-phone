# AFK Cloud Phone

This is the Vercel-ready React + Vite dashboard migrated from the AppDeploy project.

## Deploy to Vercel

1. Extract this ZIP on your computer.
2. Upload the folder to a new GitHub repository.
3. In Vercel, choose **Add New → Project** and import that GitHub repository.
4. Keep the detected framework as **Vite**.
5. Build command: `npm run build`
6. Output directory: `dist`
7. Click **Deploy**.

No environment variables are required for this dashboard.

## Run locally

```bash
npm install
npm run dev
```

## Important limitation

This is the dashboard UI only. It currently does not stream or control an Android phone. A separate Android companion service and a secure API are still required. The pairing fields only save a local page state; they do not establish a connection.
