# Landing Page + Admin Panel (Full-Stack)

A full-stack application that powers a responsive landing page and an admin panel. The landing page fetches projects and clients from the backend, and captures contact submissions + newsletter subscribers. Admin users can create projects/clients and review leads.

## Tech Stack
- **Frontend:** React + Vite + TailwindCSS
- **Backend:** Node.js + Express
- **Database:** MongoDB Atlas (Mongoose)
- **Image Uploads:** Local uploads via `multer` (Cloudinary supported via env vars)

## Folder Structure
```
/frontend
/backend
```

## Getting Started (Local)

### 1) Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Optional seed data:
```bash
npm run seed
```

### 2) Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The frontend expects the backend to run at `http://localhost:5000` by default.

## Environment Variables

### Backend (`/backend/.env`)
```
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/landing_admin
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

### Frontend (`/frontend/.env`)
```
VITE_API_BASE_URL=http://localhost:5000
```

## API Endpoints
- **GET** `/api/projects`
- **POST** `/api/projects` (multipart image + name + description)
- **GET** `/api/clients`
- **POST** `/api/clients` (multipart image + name + designation + description)
- **POST** `/api/contacts` (json: fullName,email,mobile,city)
- **GET** `/api/contacts`
- **POST** `/api/subscribers` (json: email)
- **GET** `/api/subscribers`
- **GET** `/api/health`

## Deployment

### Backend (Render/Railway)
1. Create a new Node.js service and set the root to `/backend`.
2. Add environment variables from `.env.example`.
3. Set the start command to `npm start`.
4. Ensure MongoDB Atlas IP allow-list includes your service.

### Frontend (Vercel/Netlify)
1. Create a new frontend project and set root to `/frontend`.
2. Build command: `npm run build`.
3. Output directory: `dist`.
4. Add `VITE_API_BASE_URL` to point to the deployed backend.

## Notes
- If Cloudinary keys are provided, images are uploaded to Cloudinary automatically.
- If Cloudinary is not configured, images are stored locally in `/backend/uploads` and served statically.
