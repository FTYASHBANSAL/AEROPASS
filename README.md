# AeroPass — Cinema Ticket Booking Platform

AeroPass is a full-stack cinema ticket booking application developed to make movie discovery, show selection and seat reservation easier through a single, user-friendly web platform. It brings together a customer-facing movie portal and a role-protected administrator portal, supported by a MySQL database and a Node.js/Express backend.

The project demonstrates how a practical web application can combine responsive frontend development, server-side programming, relational database design, authentication, validation and automated testing. It is designed as an academic project and can be used as a foundation for understanding the workflow of a real-world online booking system.

---

## Student and academic details

| Field | Details |
|---|---|
| Student name | **Yash Bansal** |
| Roll number | **2501730230** |
| Section | **D** |
| Programme | **B.Tech** |
| Department / Branch | **Computer Science and Engineering (CSE)** |
| Specialisation | **Artificial Intelligence and Machine Learning (AI/ML)** |
| Project title | **AeroPass — Cinema Ticket Booking Platform** |
| Subject | **Database Management Systems (DBMS)** |

## Project overview

AeroPass provides a digital flow for customers to explore movies, find available screenings, select seats and manage their reservations. Administrators can manage key cinema information and monitor booking activity through a separate protected area.

The application is built with HTML5, CSS3, vanilla JavaScript, Node.js, Express and MySQL. The emphasis is on a clear user journey, reliable booking operations, maintainable code structure and practical implementation of core software engineering concepts.

## Key objectives

- Build a responsive and accessible web interface for browsing movies and making reservations.
- Provide separate customer and administrator experiences with appropriate access control.
- Store users, movies, theatres, screenings, bookings and reviews in a structured relational database.
- Prevent duplicate seat reservations when multiple users attempt to book at the same time.
- Apply secure password handling, session management, input validation and parameterized database queries.
- Demonstrate the complete application lifecycle, from setup and database initialization to testing and deployment preparation.
- Create a project that can be extended with additional features as requirements grow.

## Features

### Customer portal
- Responsive movie catalogue with search and genre filtering.
- User registration and sign-in with bcrypt password hashing and server-side sessions.
- Browse movies, theatres and available screenings.
- Interactive seat map with booked-seat status and a maximum of eight seats per booking.
- Transactional booking creation with per-show row locking to prevent concurrent double-booking.
- Unique booking references, booking history and cancellation with seat restoration.
- Movie reviews.

### Administrator portal
- Role-protected administrator dashboard at `/admin`.
- Summary metrics for movies, bookings, revenue and users.
- Add and archive movies and schedule screenings.
- View bookings, customers and theatres.
- Protected movie and theatre management API endpoints.

> **Academic demonstration note:** Payments are not processed by this project. A successful reservation is stored as a database booking and is not a real-money transaction.

## Benefits and practical value

### Benefits for customers
- **Convenience:** Movie and screening information can be explored from one place instead of relying on a manual booking process.
- **Time saving:** Search, genre filters and show listings help users find a suitable movie and time more quickly.
- **Clear seat selection:** The seat map communicates availability before a booking is submitted.
- **Booking transparency:** Unique references and booking history make reservations easier to track.
- **Self-service management:** Users can review their bookings and use the cancellation flow where permitted.

### Benefits for cinema administrators
- **Centralised management:** Movie, theatre, screening and booking information is organised through one application.
- **Faster administration:** A dedicated dashboard and management endpoints reduce the need for manual record handling.
- **Improved visibility:** Summary metrics provide a quick view of important booking activity.
- **Consistent records:** Database constraints and relationships help maintain reliable records.
- **Role-based access:** Administrative functions are separated from ordinary customer access.

### Benefits from a technical and academic perspective
- Demonstrates frontend, backend and database integration in one working application.
- Provides practical experience with REST-style API design and HTTP request handling.
- Applies relational database concepts such as primary keys, foreign keys, constraints, views and transactions.
- Demonstrates concurrency handling for a real booking problem: two customers should not reserve the same seat.
- Introduces secure authentication practices, session handling and protected routes.
- Encourages modular development, documentation, testing and version control.
- Creates a foundation for future work involving cloud deployment, analytics, recommendation systems and intelligent search.

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, vanilla JavaScript |
| Runtime / API | Node.js 18+, Express 4 |
| Database | MySQL 8+ with InnoDB |
| Data access | mysql2 promise pool and parameterized SQL |
| Authentication | bcryptjs and express-session |
| Tests | Node.js test runner and HTTP API smoke test |
| CI | GitHub Actions on Node.js 20 and 22 with MySQL 8.4 |
| Version control | Git and GitHub |

## How the system works

1. A visitor opens the customer portal and browses the available movie catalogue.
2. The user registers or signs in to access booking functionality.
3. The user chooses a movie, theatre and available screening.
4. The application retrieves the seat status for the selected show and displays the seat map.
5. The user selects seats and submits the reservation.
6. The backend validates the request and performs the booking within a database transaction. Row locking helps prevent another request from reserving the same seats concurrently.
7. The booking is saved and a unique booking reference is returned.
8. The customer can view booking history and use the cancellation feature.
9. An authorised administrator can manage catalogue and screening information through the protected admin area.

## Security and reliability considerations

- Passwords are hashed using bcryptjs rather than stored as plain text.
- Server-side sessions are used to maintain authenticated user state.
- Administrator routes and operations require the appropriate role.
- Database access uses parameterized SQL queries to reduce SQL injection risk.
- Booking creation uses database transactions and row locking to protect seat availability.
- Relational constraints help preserve data integrity.
- Environment variables keep deployment-specific credentials out of source code.
- Automated tests and a database-backed smoke test help detect regressions.

For a production deployment, configure HTTPS, a strong session secret, secure cookie settings, database least-privilege access, backups, monitoring and a production-ready session store.

## Quick start

### 1. Requirements

Install Node.js 18 or later, npm and MySQL 8 or later.

### 2. Clone and install

```bash
git clone https://github.com/FTYASHBANSAL/AEROPASS.git
cd AEROPASS
npm install
```

### 3. Configure environment

Copy `.env.example` to `.env` and set your database credentials and a long, random session secret.

```env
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
```

Never commit `.env`. In production, `SESSION_SECRET` must be at least 32 characters. Set `TRUST_PROXY` when HTTPS terminates at a trusted reverse proxy so secure session cookies work correctly.

### 4. Create and seed the database

Run these SQL files in order using MySQL Workbench or the MySQL CLI:

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

### 5. Start the app

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) for the customer portal and [http://localhost:3000/admin](http://localhost:3000/admin) for the administrator portal. Health status is available at [http://localhost:3000/api/health](http://localhost:3000/api/health).

### 6. Create an administrator

Register a normal account through the website, then promote that account using its own email in MySQL:

```sql
USE aeropass;
UPDATE users SET role = 'admin' WHERE email = 'your-admin-email@example.com';
```

There is no shared default administrator password.

## Tests and quality checks

Run the automated test suite:

```bash
npm test
```

Run the API smoke test against an already-running app and configured database:

```bash
npm run test:smoke
```

The smoke test covers health, registration, movie and show discovery, seat booking, booking history, cancellation and seat restoration.

GitHub Actions runs the regression suite and a real MySQL-backed API smoke test on Node.js 20 and 22 for pushes and pull requests to `main`. You can also start a run manually from the Actions tab.

## Project report

The AeroPass academic project report documents the purpose, scope and implementation of the system. It includes the abstract and problem statement, project objectives, technology stack, three-layer system architecture, customer and administrator modules, relational database design, entity relationships, normalization and integrity rules, transactional seat booking, security considerations, a manual testing plan, current limitations, future enhancements and the conclusion.

The report is prepared for **Yash Bansal (Roll No. 2501730230), B.Tech CSE (AI/ML), Section D**, for the subject **Database Management Systems (DBMS)** at **KR Mangalam University**. The report also clearly identifies payment processing as a demonstration-only step and distinguishes the current implementation from proposed future improvements.

See the [Project Report (Markdown)](docs/PROJECT-REPORT.md) in this repository for the detailed written report.

## Project structure

```text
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
```

## API overview

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Database health check |
| GET | `/api/me` | Current session |
| POST | `/api/register`, `/api/login`, `/api/logout` | Authentication |
| GET | `/api/movies` | Active movie catalogue |
| GET | `/api/shows` | Upcoming screenings |
| GET | `/api/shows/:id/seats` | Seat availability |
| POST | `/api/bookings` | Create a booking |
| GET | `/api/bookings` | Current user's booking history |
| POST | `/api/bookings/:id/cancel` | Cancel own booking |
| POST | `/api/reviews` | Add or update a review |
| GET | `/api/movies/:id/reviews` | Movie reviews |
| GET/POST | `/api/admin/*` | Protected administration operations |

See [API Reference](docs/API-REFERENCE.md), [Admin Guide](docs/ADMIN-GUIDE.md), [ER Diagram](docs/ER-DIAGRAM.md) and [Project Report](docs/PROJECT-REPORT.md) for further details.

## Database design

The schema contains six core tables: `users`, `movies`, `theatres`, `shows`, `bookings` and `reviews`. Foreign keys maintain relationships, unique constraints protect account and booking identifiers, and InnoDB provides transactional row locking. The `v_booking_summary` view supports reporting queries.

## Future scope and possible enhancements

The current project establishes the core booking workflow. The following ideas describe potential future improvements and are not represented as completed features:

- Integrate a trusted payment gateway with secure payment status handling and receipts.
- Add email or SMS notifications for booking confirmations, cancellations and show reminders.
- Introduce movie recommendations using user ratings, genre preferences and viewing patterns.
- Explore AI/ML-based recommendation or demand-forecasting modules as an optional extension.
- Add theatre-specific seat layouts, pricing categories and accessibility information.
- Provide richer analytics, date-range reports and exportable administrative summaries.
- Add a deployment pipeline, cloud hosting, centralised logs, monitoring and automated backups.
- Expand automated testing with accessibility, performance and security checks.

## Learning outcomes

Through the design and development of AeroPass, the project demonstrates practical application of:

- **Web development:** Structuring pages with HTML, styling responsive layouts with CSS and adding client-side behaviour with JavaScript.
- **Backend development:** Building server routes, handling requests and responses, and organising application logic with Node.js and Express.
- **Database management:** Designing relational tables, writing SQL queries and maintaining data consistency.
- **Software security:** Applying password hashing, sessions, role checks and parameterized queries.
- **Problem solving:** Addressing concurrent seat reservations and common booking workflow edge cases.
- **Software engineering:** Maintaining documentation, using GitHub, writing tests and organising a project for future development.

## Project completion declaration

This is to declare that the **AeroPass — Cinema Ticket Booking Platform** academic project has been completed and prepared for submission by **Yash Bansal (Roll No. 2501730230)**, **B.Tech — Computer Science and Engineering (Artificial Intelligence and Machine Learning), Section D**, for the subject **Database Management Systems (DBMS)**. The project repository includes the application source code, database resources, supporting documentation and project report as part of the academic submission.

**Project status:** Completed and submitted by Yash Bansal.

## Academic project summary

AeroPass is an academic full-stack web application that demonstrates how a cinema reservation workflow can be digitised using modern web technologies and a relational database. It combines a customer booking experience with administrative tools and focuses on usability, data integrity, security fundamentals and maintainable implementation.

**Developed by:** Yash Bansal  
**Roll number:** 2501730230  
**Section:** D  
**Programme:** B.Tech — Computer Science and Engineering (Artificial Intelligence and Machine Learning)

---

