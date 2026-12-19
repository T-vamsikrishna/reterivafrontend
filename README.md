# Retrievia

## Local development

1. Configure `backend/.env` with `MONGO_URI` and a strong `JWT_SECRET`.
2. In one terminal, run the backend from `backend/`:

   ```sh
   npm install
   npm run dev
   ```

3. In another terminal, run the frontend from `frontend/`:

   ```sh
   npm install
   npm run dev
   ```

The frontend uses `http://localhost:5000/api` in Vite development mode by default.
The backend allows the Vite origins `http://localhost:5173` and
`http://127.0.0.1:5173`.

## Render deployment

Deploy the backend as a Render Web Service:

- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Set `MONGO_URI` and a strong, unique `JWT_SECRET`.
- Set `FRONTEND_ORIGINS` to the deployed frontend origin, for example
  `https://<your-frontend-service>.onrender.com`. For multiple frontend origins,
  separate them with commas.
- Configure all three Cloudinary variables if uploaded images need persistent
  storage. Render's local filesystem is not persistent across deployments.

Deploy the frontend as a Render Static Site:

- Root directory: `frontend`
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Set `VITE_API_BASE` to the backend URL followed by `/api`, for example
  `https://<your-backend-service>.onrender.com/api`.

`VITE_API_BASE` is embedded into the frontend at build time. Set it in the
frontend service's environment before deploying; production builds intentionally
fail at runtime if it is missing rather than sending API requests to a visitor's
own `localhost`.

Never commit `.env` files or put secrets in frontend environment variables.
