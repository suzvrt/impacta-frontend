# Frontend Deployment Guide (Vercel)

## CORS Issue Resolution

✅ **CORS Error Fixed**: The backend has been updated to allow requests from your Vercel frontend domain (`https://ehdivino-frontend.vercel.app`).

## Environment Variables Configuration

This project uses the `VITE_API_URL` environment variable to configure the API endpoint.

### For Development
The `.env` file is already configured with:
```
VITE_API_URL=http://localhost:3000
```

### For Production (Vercel)

1. **In Vercel Dashboard:**
   - Go to your project settings
   - Navigate to "Environment Variables"
   - Add the following variable:
     - **Name:** `VITE_API_URL`
     - **Value:** Your Fly.io backend URL (e.g., `https://your-app-name.fly.dev`)
   - Make sure to set it for all environments (Production, Preview, Development)

2. **Example Production Value:**
   ```
   VITE_API_URL=https://your-backend-app.fly.dev
   ```

### Notes

- All API services now use the centralized `API_CONFIG.baseURL` which respects the `VITE_API_URL` environment variable
- The environment variable must start with `VITE_` to be available in the frontend build
- After setting environment variables in Vercel, trigger a new deployment for changes to take effect

### Legacy Environment Variables (Optional)

The following variables are still supported but `VITE_API_URL` takes precedence:
- `VITE_BACKEND_HOST` (default: localhost)
- `VITE_BACKEND_PORT` (default: 3000)

If `VITE_API_URL` is not set, the API URL will be constructed as `http://${VITE_BACKEND_HOST}:${VITE_BACKEND_PORT}`. 