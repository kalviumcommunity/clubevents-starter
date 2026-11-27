# ClubEvents starter

A small club events app: an Express + Prisma API (`server/`) and a React client (`client/`).
Fill in the sections marked `TODO`. Search the project for `TODO` to find them all.

## Setup
You need Node.js 20+ and Docker. No other software is needed.

```bash
# 1. database: run this in its own terminal and leave it running
cd db
docker compose up

# 2. server (new terminal, from the project root)
cd server
npm install
cp .env.example .env
npm run db:setup          # creates the tables and 8 sample events
npm run dev               # http://localhost:3000

# 3. client (another new terminal, from the project root)
cd client
npm install
cp .env.example .env
npm run dev               # http://localhost:5173
```

When you are done, press Ctrl+C in the database terminal, then run `docker compose down`.

## Check your work
| Task | Command |
|---|---|
| 1 | `cd server && npm run test:1` |
| 2 | `cd server && npm run test:2` |
| 3 | `cd client && npm test` |
| 4 | `bash scripts/check-docker.sh` (from the project root) |
| 5 | `cd server && npm run test:5`, then deploy and add the live URL below |

The checks are the same ones used for marking.

## Live deployment
TODO Task 5: after you deploy the API, write its live URL here (replace the line below).

Live API URL: TODO
