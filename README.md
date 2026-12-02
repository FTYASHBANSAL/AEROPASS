# AeroPass — Cinema Ticket Booking Platform

AeroPass is a full-stack web application for discovering films, checking cinema screenings, selecting seats and managing ticket reservations. It is designed as a college-level full-stack and DBMS project and demonstrates the connection between a responsive user interface, a Node.js REST API and a MySQL relational database.

## Student details
- **Name:** Yash Bansal
- **Roll No.:** 2501730230
- **Course:** B.Tech CSE (AI/ML)
- **Section:** D

**Academic reference:** AeroPass is an original implementation inspired by the feature scope and architectural ideas of the public [CinePass reference project](https://github.com/MohitYadav-07/CinePass). The AeroPass source, database schema, user interface and documentation are maintained independently in this repository.

**Payment notice:** Payment is simulated for demonstration. AeroPass records a booking confirmation in MySQL; it does not charge cards, process UPI, contact a bank or issue a real refund.

## Project description
AeroPass is intended to simplify the movie-ticket booking journey. A visitor can discover currently listed films, search by title or genre, create an account, browse upcoming screening times and theatres, inspect the seat map and reserve up to eight seats. The system creates a unique booking reference and stores the reservation against the signed-in customer. A customer can later open their booking history and cancel a confirmed reservation. The seat map derives availability from confirmed reservations, so cancelled seats become selectable again.

The application also includes a protected administration area. An administrator can review high-level system statistics, add movies to the catalogue, archive movies from the public listing, schedule screenings and inspect customer bookings and registered accounts. The MySQL schema is designed around separate user, movie, theatre, show, booking and review entities, with primary keys, foreign keys, unique constraints, checks and indexes.

## Main features
### Customer portal
- Responsive movie discovery page with movie posters, synopsis, genre, language, duration and rating.
- Search and genre filtering.
- Customer registration and login with bcrypt password hashing and session authentication.
- Screening discovery by movie, date, theatre and screen.
- Interactive seat selection with booked-seat visibility and an eight-seat booking limit.
- Server-side validation and transactional booking creation.
- Booking reference, confirmation details and personal booking history.
- Booking cancellation; cancelled reservations release their seats.
- Movie reviews API.

### Administrator portal
- Protected admin dashboard at /admin.
- Metrics for active movies, confirmed bookings, demo revenue and registered users.
- Add and archive movie catalogue entries.
- Create screenings by movie, theatre, date, time, screen, ticket price and capacity.
- Review recent bookings and registered accounts.
- Admin APIs enforce the administrator role. Movie editing and theatre creation are available through the protected API, but do not currently have dashboard forms.

### DBMS concepts
- Relational schema and ER relationships.
- Primary keys, foreign keys, unique constraints and CHECK constraints.
- Normalization-oriented design up to 3NF.
- Parameterized SQL and connection pooling.
- ACID transaction and row-locking strategy for seat booking.
- Joins, aggregate queries, indexes and a booking-summary view.

## Technology stack
| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Responsive layouts and styling |
| Vanilla JavaScript | Browser interactions and API calls |
| Node.js 18+ | Server runtime |
| Express.js | REST API and static hosting |
| MySQL 8+ | Relational database |
| mysql2 | Promise-based database driver |
| bcryptjs | Password hashing |
| express-session | Session authentication |
| dotenv | Environment configuration |

## Requirements
- Node.js 18 or later and npm
- MySQL Server 8.0 or later
- MySQL Workbench (recommended)
- Visual Studio Code (recommended)

## Setup — Windows
1. Clone or download this repository.
   ```powershell
   git clone https://github.com/FTYASHBANSAL/AEROPASS.git
   cd AEROPASS
   ```
2. Open MySQL Workbench and connect to your local MySQL server.
3. Execute database/schema.sql, then execute database/seed.sql.
4. Copy the environment template:
   ```powershell
   Copy-Item .env.example .env
   ```
5. Edit .env and enter your MySQL password. Replace SESSION_SECRET with a long random value. Never commit .env.
6. Install dependencies and start the application:
   ```powershell
   npm install
   npm start
   ```
7. Open http://localhost:3000. The admin portal is http://localhost:3000/admin. See [Admin Guide](docs/ADMIN-GUIDE.md) for the exact dashboard workflow and the API-only operations.
8. Check http://localhost:3000/api/health for the database health response.

## Create an administrator account
The repository does not include a universal admin password. Register a normal account on the customer website, then run this in MySQL Workbench with your own registered email:
```sql
USE aeropass;
UPDATE users SET role='admin' WHERE email='your-admin-email@example.com';
```
Sign in at /admin using that account.

## Database tables
| Table | Description |
|---|---|
| users | Customer and administrator accounts |
| movies | Film catalogue |
| theatres | Cinema locations |
| shows | Scheduled screenings |
| bookings | Seat reservations and booking totals |
| reviews | Customer ratings and comments |

## Project documentation
- [Detailed project report](docs/PROJECT-REPORT.md)
- [ER diagram](docs/ER-DIAGRAM.md)
- [API reference](docs/API-REFERENCE.md)
- [Administrator guide](docs/ADMIN-GUIDE.md)
- [College demo guide](docs/DEMO-GUIDE.md)
- [DBMS query bank](database/queries.sql)

## API overview
- GET /api/health, GET /api/me
- POST /api/register, POST /api/login, POST /api/logout
- GET /api/movies, GET /api/shows, GET /api/shows/:id/seats
- POST /api/bookings, GET /api/bookings, POST /api/bookings/:id/cancel
- POST /api/reviews, GET /api/movies/:id/reviews
- GET /api/admin/stats, GET/POST/PUT/DELETE /api/admin/movies
- GET/POST /api/admin/shows, GET /api/admin/bookings, GET /api/admin/users, GET/POST /api/admin/theatres

## Testing
Start the application and database, then open /api/health. Follow the end-to-end manual test plan in the project report. The booking flow should be checked with two customer accounts to demonstrate that a confirmed seat cannot be booked twice.

## Limitations
- **No live payment gateway:** the app does not collect real money.
- **Local database required:** GitHub Pages cannot host the Express/MySQL backend.
- **Development session store:** Express's default in-memory session store is used; a production deployment needs a persistent store, HTTPS, CSRF protection, rate limiting, logging and monitoring.
- **Before academic submission:** run the app on your own computer, execute the test plan and capture genuine screenshots of the working pages.

## Reference
Feature scope was informed by [MohitYadav-07/CinePass](https://github.com/MohitYadav-07/CinePass). AeroPass is independently implemented for academic learning and demonstration.
