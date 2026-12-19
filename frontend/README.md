# CountWise Kwara Frontend

This is the frontend for CountWise Kwara, built with React, TypeScript, and Vite.

## Configuration Notes

- The application is deployed on Vercel
- Vercel is configured to use the `frontend` directory as the root directory
- The `vercel.json` file in this directory configures the static build and SPA routing
- Environment variables are set in Vercel dashboard

## Fix for 404 Error

Previously, the site was showing a 404 error because:
1. The vercel.json was using `@vercel/node` instead of `@vercel/static-build`
2. The routing configuration wasn't properly handling SPA routes

The updated configuration now:
1. Uses `@vercel/static-build` for building static assets
2. Properly routes all non-asset requests to index.html for SPA functionality
3. Sets cache headers for assets