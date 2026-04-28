# Personal Portfolio Website

A production-ready personal portfolio with a dynamic public website, a Node.js/Express API, PostgreSQL storage, and a protected React admin dashboard.

## Project Structure

- `frontend/` - React 18 + Vite public portfolio site
- `backend/` - Express REST API with PostgreSQL, JWT, bcrypt, Multer, Nodemailer, and security middleware
- `database/` - Schema, seed data, and migration script
- `admin/` - React 18 + Vite admin dashboard mounted at `/admin`

## Prerequisites

- Node.js 18 or newer
- PostgreSQL 14 or newer
- npm 9 or newer

## Setup

1. Copy the example environment files:

   - `backend/.env.example` to `backend/.env`
   - `frontend/.env.example` to `frontend/.env`
   - `admin/.env.example` to `admin/.env`

2. Update `backend/.env` with your PostgreSQL and SMTP credentials.

3. Install dependencies from the root folder:

   ```bash
   npm install
   npm --prefix backend install
   npm --prefix frontend install
   npm --prefix admin install
   ```

4. Run the database migration and seed scripts:

   ```bash
   npm run db:migrate
   npm run db:seed
   ```

5. Start the full stack:

   ```bash
   npm run dev
   ```

## Environment Variables

### Backend

- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret used to sign admin tokens
- `PORT` - Backend port, default `5000`
- `SMTP_HOST` - SMTP server host
- `SMTP_PORT` - SMTP server port
- `SMTP_USER` - SMTP account username
- `SMTP_PASS` - SMTP account password
- `CONTACT_RECEIVER` - Inbox email for contact submissions
- `CLIENT_URL` - Public portfolio origin
- `ADMIN_URL` - Admin dashboard origin

### Frontend

- `VITE_API_URL` - Public API base URL

### Admin

- `VITE_API_URL` - API base URL for the dashboard

## Default Admin Credentials

- Email: `admin@portfolio.dev`
- Password: `Admin123!`

## API Reference

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Admin login, returns JWT |
| POST | `/api/auth/logout` | End session |
| GET | `/api/auth/me` | Current admin profile |
| GET | `/api/profile` | Public owner profile |
| PUT | `/api/profile` | Update profile |
| POST | `/api/profile/photo` | Upload profile photo |
| GET | `/api/projects` | Public projects |
| GET | `/api/projects/:id` | Single project |
| POST | `/api/projects` | Create project |
| PUT | `/api/projects/:id` | Update project |
| DELETE | `/api/projects/:id` | Delete project |
| POST | `/api/projects/:id/image` | Upload project image |
| GET | `/api/skills` | Public skills |
| POST | `/api/skills` | Create skill |
| PUT | `/api/skills/:id` | Update skill |
| DELETE | `/api/skills/:id` | Delete skill |
| GET | `/api/experience` | Public timeline |
| POST | `/api/experience` | Create timeline entry |
| PUT | `/api/experience/:id` | Update timeline entry |
| DELETE | `/api/experience/:id` | Delete timeline entry |
| GET | `/api/testimonials` | Public testimonials |
| POST | `/api/testimonials` | Create testimonial |
| PUT | `/api/testimonials/:id` | Update testimonial |
| DELETE | `/api/testimonials/:id` | Delete testimonial |
| POST | `/api/contact` | Submit contact form |
| GET | `/api/contact/messages` | View inbox messages |
| DELETE | `/api/contact/messages/:id` | Delete inbox message |
| GET | `/api/settings` | Site settings |
| PUT | `/api/settings` | Update site settings |
| POST | `/api/media` | Upload media |
| GET | `/api/media` | List uploads |
| DELETE | `/api/media/:id` | Delete upload |

## Deployment Notes

- Deploy the frontend to Vercel.
- Deploy the backend to Railway or Render.
- Use PostgreSQL on Railway, Render, Supabase, or a managed database provider.
- Set the frontend `VITE_API_URL` to the deployed backend URL.
- Update `CLIENT_URL` and `ADMIN_URL` in the backend environment to the production origins.
- If you deploy the admin dashboard under `/admin`, keep the router basename aligned with that path.

## Docker

Use Docker Compose for local development:

```bash
docker compose up --build
```

The compose file includes PostgreSQL, the backend API, the frontend site, and pgAdmin.