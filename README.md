# SitePulse

Website uptime monitoring built with Next.js, MongoDB, Tailwind CSS and Chart.js.

## Run locally
1. `npm install`
2. Create `.env.local`:
   ```
   MONGODB_URI=mongodb://localhost:27017
   JWT_SECRET=replace-with-a-long-random-string
   ```
   Do not add a database name or trailing slash to the URI.
3. `npm run dev`, then open http://localhost:3000 and sign up.

## Scheduled checks
Monitors are checked when something sends `POST /api/monitors/check`.
Use a cron service after deploying, or locally run:
`curl -X POST http://localhost:3000/api/monitors/check`

## Credit
Based on https://github.com/kshitizrohilla/uptime-monitoring-service
