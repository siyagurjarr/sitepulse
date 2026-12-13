# SitePulse

SitePulse is a website uptime monitoring app. Add your websites, check whether they are up, and track response times and downtime incidents.

## Features
- Sign up and log in (JWT in an HTTP-only cookie, passwords hashed with bcrypt)
- Create and delete monitors with a check interval and expected status code
- Run a check on demand, or check all due monitors through an API
- Uptime percentages for the last 7, 30 and 365 days
- Response time chart with minimum, average and maximum
- Last 24 hours status bar and incident history

## Tech stack
Next.js (Pages Router), React, MongoDB with Mongoose, Tailwind CSS, Chart.js, Axios

## Project structure
```
components/   UI components (top bar, monitors, incidents)
lib/          MongoDB connection
models/       User, Monitor, Check, Incident
pages/        Screens and API routes (pages/api)
styles/       Global theme
```

## Getting started
You need Node.js and a MongoDB database (local or Atlas).

```bash
git clone https://github.com/YOUR-USERNAME/sitepulse.git
cd sitepulse
npm install
```

Create `.env.local` in the project root:

```
MONGODB_URI=mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net
JWT_SECRET=your-long-random-string
```

Then run `npm run dev` and open http://localhost:3000.

## Running checks
Monitors are not checked automatically. Send a POST request to `/api/monitors/check`, manually or from a cron service:

```bash
curl -X POST http://localhost:3000/api/monitors/check
```

On Windows PowerShell, use `curl.exe`.

## Known limitations
- The bulk check endpoint has no authentication
- Each failed check creates a new incident, even during the same outage

## Credit
Based on [uptime-monitoring-service](https://github.com/kshitizrohilla/uptime-monitoring-service) by kshitizrohilla.
