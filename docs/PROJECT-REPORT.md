# AeroPass — Project Report

## 1. Abstract
AeroPass is a web-based cinema discovery and ticket reservation system developed as an academic full-stack and Database Management Systems project. It brings movie discovery, screening schedules, seat selection, customer accounts, reservation management and administrative catalogue operations into one responsive interface. The presentation layer uses HTML, CSS and browser JavaScript; the application layer uses Node.js and Express; and MySQL stores persistent relational data.

The academic objective is to demonstrate how a real-world booking workflow can be represented through entities, relationships, constraints, indexes, parameterized SQL, authentication and database transactions. A customer can browse active movies, register or sign in, inspect upcoming screenings, select available seats, confirm a demo reservation, and later view or cancel that reservation. Administrators can manage the movie catalogue, create screenings and inspect customer and booking information.

AeroPass is an original implementation informed by the feature scope of the public CinePass reference. Payment is simulated for demonstration: the system creates an internal demo payment record and does not connect to a bank, card network, UPI provider or live payment gateway.

## 2. Problem Statement
Traditional offline ticket booking can require customers to visit a cinema counter, wait for availability information and manually coordinate seat selection. A cinema operator also needs a consistent way to maintain a movie catalogue, screening schedule, customer reservations and basic operational reports. AeroPass models these activities in one web application backed by a relational database.

## 3. Objectives
- Build a responsive browser-based movie discovery and booking interface.
- Provide customer registration and login with password hashing and session authentication.
- Store movies, theatres, screenings, users, bookings and reviews in MySQL.
- Present screening information and seat availability to customers.
- Prevent duplicate seat reservations through server-side validation and transaction locking.
- Calculate ticket subtotal and final demo booking total.
- Allow customers to view and cancel their own reservations.
- Provide an authenticated administrative console for catalogue and screening management.
- Demonstrate relational design, keys, constraints, joins, aggregate queries, views and transaction concepts.
- Document setup, APIs, testing and limitations so an evaluator can reproduce the demonstration.

## 4. Scope
### Included
Movie catalogue and search, customer accounts, showtime discovery, theatre details, seat map, booking reference, booking history, cancellation, reviews API, admin dashboard, movie creation, show scheduling and SQL query bank.

### Not included
Live payment settlement, payment-provider refunds, SMS/email ticket delivery, production-grade distributed seat holds, third-party cinema inventory synchronization, a native mobile application and cloud deployment credentials. These require external providers, secrets and operational infrastructure beyond a local academic demonstration.

## 5. Technology Stack
| Layer | Technology | Responsibility |
|---|---|---|
| Front end | HTML5 | Semantic pages and forms |
| Styling | CSS3 | Responsive layout and components |
| Browser logic | Vanilla JavaScript | API requests and interactions |
| Runtime | Node.js 18+ | Server-side JavaScript |
| Web framework | Express 4 | HTTP routing and middleware |
| Database driver | mysql2/promise | SQL and connection pooling |
| Database | MySQL 8+ | Persistent relational data |
| Authentication | bcryptjs + express-session | Password hashing and sessions |
| Configuration | dotenv | Environment variables |

## 6. System Architecture
The system follows a three-layer architecture:
1. **Presentation layer:** pages and scripts in public/ collect user input, render the catalogue and booking information, and call the JSON API.
2. **Application layer:** server.js validates requests, enforces customer/admin access, runs booking workflows, handles sessions and coordinates database operations.
3. **Data layer:** MySQL tables enforce entity relationships and data integrity. A connection pool is configured centrally.

The browser never receives database credentials. SQL values are passed through prepared statements rather than concatenated into executable SQL.

## 7. Functional Modules
### 7.1 Customer account module
A customer registers with a name, email and password. The password is hashed using bcrypt before storage. Login compares the supplied password against the stored hash. The application uses an HTTP-only session cookie. Customer endpoints only return the current user's bookings.

### 7.2 Movie catalogue module
The catalogue stores title, synopsis, genre, language, duration, rating, poster URL, release date and active status. The public API supports listing and optional search/genre filters. An archived movie can be hidden from the customer catalogue without deleting historical booking relationships.

### 7.3 Theatre and screening module
A theatre has a name, city and address. A screening connects one movie to one theatre with a date, time, screen label, ticket price and seat capacity. A movie can have many screenings and a theatre can host many screenings.

### 7.4 Seat selection and booking module
The seat map is generated from the configured screening capacity. Seats belonging to confirmed reservations are marked unavailable. When a booking is submitted, the server starts a database transaction and locks the screening row. It re-reads confirmed reservations, validates every selected seat, calculates the amount and inserts the booking. The transaction commits only after all writes succeed; failures trigger rollback. This is the principal ACID demonstration.

### 7.5 Booking history and cancellation
Customers can view their reservation reference, film, theatre, date, time, seats, amount and status. Cancellation is restricted to the booking owner and a confirmed reservation. A cancelled reservation no longer occupies its seats because seat availability is calculated from confirmed bookings.

### 7.6 Reviews
Signed-in users can submit a movie rating and optional comment. The database enforces a rating range and a unique user/movie review relationship.

### 7.7 Administration module
The protected admin dashboard provides statistics, movie creation and archiving, screening creation, and booking/customer tables. Protected API endpoints also support movie updates and theatre creation; these two API operations do not currently have dedicated dashboard forms. The academic demo can promote a registered account to administrator by changing its role in MySQL Workbench. No universal admin password is shipped in the repository.

## 8. Database Design
The principal entities are Users, Movies, Theatres, Shows, Bookings and Reviews.
- **Users:** account identity, unique email, password hash and role.
- **Movies:** film catalogue metadata and active state.
- **Theatres:** cinema location details.
- **Shows:** a scheduled screening connecting one movie and one theatre.
- **Bookings:** customer reservation, selected seats, amount and status.
- **Reviews:** customer feedback for a movie.

### Relationship summary
- Movies 1 — N Shows.
- Theatres 1 — N Shows.
- Users 1 — N Bookings.
- Shows 1 — N Bookings.
- Users 1 — N Reviews.
- Movies 1 — N Reviews.

### Normalization
- **1NF:** each column stores a single value; repeating groups are not used.
- **2NF:** entity tables use single-column primary keys, so non-key attributes depend on the complete key.
- **3NF:** customer, movie, theatre and screening descriptions are stored in their own entities rather than repeatedly copied into booking rows. Booking rows contain transaction-specific facts such as selected seats and booking amount.

### Integrity rules
Primary keys uniquely identify rows. Foreign keys protect relationships. Unique constraints protect customer email, booking reference and one review per user/movie. CHECK constraints restrict ratings, durations, ticket counts and monetary values. Indexes support common searches by movie/date, customer booking history and booking status.

## 9. Security and Validation
- Passwords are stored as bcrypt hashes, never as plain text.
- Session cookies are HTTP-only.
- Customer booking routes require authentication.
- Admin APIs require a signed-in account with the admin role.
- SQL queries use placeholders for user-provided values.
- Booking amounts are calculated on the server.
- Seat selections are revalidated inside a transaction.
- Input sizes and numeric ranges are checked before writes.

For a public production deployment, add a persistent session store, HTTPS, CSRF protection, rate limiting, structured logging, secret rotation, strict CORS origins, backups, monitoring and a security review.

## 10. Test Plan
1. Confirm the health endpoint returns success and reports database='connected'; it executes SELECT 1 against MySQL.
2. Register a new customer with a valid email and password.
3. Attempt duplicate registration and confirm a conflict response.
4. Sign out and sign back in.
5. Browse movies and filter by title or genre.
6. Open a movie's screenings and inspect its seat map.
7. Book one seat, then confirm it appears occupied.
8. Attempt to book that occupied seat again and confirm rejection.
9. Open booking history and verify the booking reference and amount.
10. Cancel a confirmed booking and verify its seats become available again.
11. Submit a review.
12. Promote a separate account to admin and verify protected endpoint access.
13. Create a movie through the admin API.

## 11. Installation and Execution
See the root README for exact Windows PowerShell and MySQL Workbench steps. The local application requires Node.js 18+, npm and MySQL 8+. Import the database schema and sample data before starting the Express server.

## 12. Limitations and Future Enhancements
The current payment record is a demo-only audit entry. A real gateway would require provider credentials, signature verification, webhook handling, idempotency and refund workflows. Other future work includes QR ticket rendering, email notifications, expiring seat holds, pagination, richer analytics, accessibility testing, automated integration tests and cloud deployment.

## 13. Conclusion
AeroPass demonstrates an end-to-end reservation workflow and the relationship between front-end interactions, server-side business rules and relational database integrity. It provides an academic base for demonstrating authentication, CRUD operations, joins, constraints, indexes, transactions and reporting. The system is intended to be run and evaluated locally with the documented sample data.
