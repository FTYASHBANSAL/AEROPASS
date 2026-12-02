# AeroPass — Cinema Ticket Booking Platform

**Project reference:** [CinePass by MohitYadav-07](https://github.com/MohitYadav-07/CinePass) — referenced for project organization, feature coverage and DBMS documentation. AeroPass retains its own implementation, database schema, UI and branding.

AeroPass is a full-stack cinema booking application built with HTML, CSS, vanilla JavaScript, Node.js, Express and MySQL. Customers can discover films, explore upcoming screenings, select seats, reserve tickets, review booking history and cancel reservations. Administrators can manage the catalogue, screenings, theatres and customer records.

## Features

### Customer portal
- Responsive movie catalogue with search and genre filtering.
- Registration and sign-in with bcrypt password hashing and server-side sessions.
- Screening and theatre discovery.
- Seat map with live booked-seat status and a maximum of eight seats per booking.
- Transactional booking creation with per-show row locking to prevent concurrent double-booking.
- Unique booking references, booking history and cancellation with seat restoration.
- Movie reviews.

### Administrator portal
- Role-protected dashboard at \`/admin\`.
- Summary metrics for movies, bookings, revenue and users.
- Add and archive movies; schedule screenings.
- View bookings, customers and theatres.
- Additional protected movie and theatre management API endpoints.

> Payments are not processed by this academic demo. A successful reservation is a database booking, not a real-money transaction.

## Technology

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, vanilla JavaScript |
| Runtime / API | Node.js 18+, Express 4 |
| Database | MySQL 8+ with InnoDB |
| Data access | mysql2 promise pool and parameterized SQL |
| Authentication | bcryptjs and express-session |
| Tests | Node.js test runner and HTTP API smoke test |
| CI | GitHub Actions on Node.js 20 and 22 with MySQL 8.4 |

## Quick start

### 1. Requirements
Install Node.js 18 or later, npm and MySQL 8 or later.

### 2. Clone and install
\`\`\`bash
git clone https://github.com/FTYASHBANSAL/AEROPASS.git
cd AEROPASS
npm ci
\`\`\`

### 3. Configure environment
Copy \`.env.example\` to \`.env\` and set your database credentials and a long, random session secret.

\`\`\`env
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=aeropass
SESSION_SECRET=replace_with_a_long_random_secret
# Optional comma-separated browser origins for cross-origin deployments:
# CORS_ORIGINS=https://your-frontend.example
# Set when running behind a trusted reverse proxy:
# TRUST_PROXY=1
\`\`\`

Never commit \`.env\`. In production, \`SESSION_SECRET\` must be at least 32 characters. Set \`TRUST_PROXY\` when HTTPS terminates at a trusted reverse proxy so secure session cookies work correctly.

### 4. Create and seed the database
Run these SQL files in order using MySQL Workbench or the MySQL CLI:

\`\`\`bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
\`\`\`

### 5. Start the app
\`\`\`bash
npm start
\`\`\`

Open [http://localhost:3000](http://localhost:3000) for the customer portal and [http://localhost:3000/admin](http://localhost:3000/admin) for the administrator portal. Health status is available at [http://localhost:3000/api/health](http://localhost:3000/api/health).

### 6. Create an administrator
Register a normal account through the website, then promote that account using its own email in MySQL:

\`\`\`sql
USE aeropass;
UPDATE users SET role = 'admin' WHERE email = 'your-admin-email@example.com';
\`\`\`

There is no shared default administrator password.

## Tests

\`\`\`bash
npm test
\`\`\`

Run the API smoke test against an already-running app and configured database:

\`\`\`bash
npm run test:smoke
\`\`\`

The smoke test covers health, registration, movie and show discovery, seat booking, booking history, cancellation and seat restoration.

GitHub Actions runs the regression suite and a real MySQL-backed API smoke test on Node.js 20 and 22 for pushes and pull requests to \`main\`. You can also start a run manually from the Actions tab.

## Project structure

\`\`\`text
AEROPASS/
├── .github/workflows/ci.yml
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   └── queries.sql
├── docs/
│   ├── ADMIN-GUIDE.md
│   ├── API-REFERENCE.md
│   ├── DEMO-GUIDE.md
│   ├── ER-DIAGRAM.md
│   ├── FEATURE-MATRIX.md
│   ├── PROJECT-REPORT.md
│   └── SUBMISSION-CHECKLIST.md
├── public/
│   ├── css/
│   ├── js/
│   ├── admin.html
│   └── index.html
├── tests/
│   ├── api-smoke.js
│   ├── basic.test.js
│   └── ci-db-setup.js
├── .env.example
├── package.json
└── server.js
\`\`\`

## API overview

| Method | Endpoint | Purpose |
|---|---|---|
| GET | \`/api/health\` | Database health check |
| GET | \`/api/me\` | Current session |
| POST | \`/api/register\`, \`/api/login\`, \`/api/logout\` | Authentication |
| GET | \`/api/movies\` | Active movie catalogue |
| GET | \`/api/shows\` | Upcoming screenings |
| GET | \`/api/shows/:id/seats\` | Seat availability |
| POST | \`/api/bookings\` | Create a booking |
| GET | \`/api/bookings\` | Current user's booking history |
| POST | \`/api/bookings/:id/cancel\` | Cancel own booking |
| POST | \`/api/reviews\` | Add or update a review |
| GET | \`/api/movies/:id/reviews\` | Movie reviews |
| GET/POST | \`/api/admin/*\` | Protected administration operations |

See [API Reference](docs/API-REFERENCE.md), [Admin Guide](docs/ADMIN-GUIDE.md), [ER Diagram](docs/ER-DIAGRAM.md) and [Project Report](docs/PROJECT-REPORT.md) for further details.

## Database design

The schema contains six core tables: \`users\`, \`movies\`, \`theatres\`, \`shows\`, \`bookings\` and \`reviews\`. Foreign keys maintain relationships, unique constraints protect account and booking identifiers, and InnoDB provides transactional row locking. The \`v_booking_summary\` view supports reporting queries.

## License and attribution

AeroPass is maintained in this repository. The CinePass repository linked above is credited as a public project reference; no CinePass source files are vendored into AeroPass.
