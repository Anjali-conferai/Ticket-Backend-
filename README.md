# Ticket System - Strapi Backend

This is the backend/CMS for the Ticket System built with Strapi.

## Features

- **Ticket Content Type** with:
  - Title (string, required)
  - Description (text, required)
  - Priority (enum: Low, Medium, High)
  - Status (enum: Open, In Progress, Resolved)
  - Auto-generated timestamps (createdAt, updatedAt)

- **Public API Access** - Tickets can be created and viewed without authentication
- **PostgreSQL Database** - Production-ready relational database
- **CORS Configured** - Allows requests from frontend

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run develop
```

3. Access the admin panel at `http://localhost:1337/admin`

4. Create your first admin user when prompted

## API Endpoints

Base URL (local): `http://localhost:1337/api`

- `GET /tickets` - Get all tickets
- `GET /tickets/:id` - Get a single ticket
- `POST /tickets` - Create a new ticket

### Example: Create a Ticket

```bash
curl -X POST http://localhost:1337/api/tickets \
  -H "Content-Type: application/json" \
  -d '{
    "data": {
      "title": "Test Ticket",
      "description": "This is a test ticket",
      "priority": "Medium",
      "status": "Open"
    }
  }'
```

## Railway Deployment

### Prerequisites
- Railway account (https://railway.app)
- GitHub repository with this code

### Steps

1. **Create a new Railway project**
   - Go to https://railway.app
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Select this repository

2. **Add PostgreSQL Database**
   - In your Railway project, click "New"
   - Select "Database" → "PostgreSQL"
   - Railway will automatically create a `DATABASE_URL` variable

3. **Configure Environment Variables**
   
   Add these variables in Railway dashboard:
   
   ```
   NODE_ENV=production
   HOST=0.0.0.0
   PORT=1337
   
   # Generate secure random strings for these:
   APP_KEYS=<generate-random-string-1>,<generate-random-string-2>
   API_TOKEN_SALT=<generate-random-string>
   ADMIN_JWT_SECRET=<generate-random-string>
   TRANSFER_TOKEN_SALT=<generate-random-string>
   JWT_SECRET=<generate-random-string>
   
   # Database (automatically set by Railway PostgreSQL)
   DATABASE_CLIENT=postgres
   DATABASE_URL=${{Postgres.DATABASE_URL}}
   DATABASE_SSL=false
   
   # Frontend URL (add after deploying frontend to Vercel)
   FRONTEND_URL=https://your-app.vercel.app
   ```

4. **Deploy**
   - Railway will automatically build and deploy
   - Your API will be available at `https://your-app.up.railway.app`

5. **Create Admin User**
   - Visit `https://your-app.up.railway.app/admin`
   - Create your first admin user
   - Login to the admin panel

6. **Verify API**
   - Test: `https://your-app.up.railway.app/api/tickets`

### Generate Secure Keys

Use this command to generate secure random strings:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## Managing Tickets

1. Login to Strapi admin panel
2. Go to "Content Manager" → "Ticket"
3. You can:
   - View all tickets
   - Update ticket status and priority
   - Delete tickets
   - See ticket details

## Database Schema

```
tickets
├── id (auto)
├── title (string, required)
├── description (text, required)
├── priority (enum: Low, Medium, High)
├── status (enum: Open, In Progress, Resolved)
├── createdAt (auto)
└── updatedAt (auto)
```

## Troubleshooting

### CORS Issues
- Make sure `FRONTEND_URL` environment variable is set to your Vercel URL
- Check that the frontend URL is added to the CORS config in `config/middlewares.ts`

### Database Connection Issues
- Verify `DATABASE_URL` is set correctly
- Check Railway PostgreSQL service is running
- Ensure `DATABASE_CLIENT=postgres` is set

### API Returns 403 Forbidden
- Check that public permissions are set for ticket endpoints
- The bootstrap function should automatically set these on startup
- Verify in Strapi admin: Settings → Users & Permissions → Public → Ticket

## Tech Stack

- **Strapi v5** - Headless CMS
- **PostgreSQL** - Database
- **TypeScript** - Type safety
- **Railway** - Hosting platform
