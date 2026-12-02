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


# ✈️ AeroPass — Online Cinema Ticket Booking & Management System

**AeroPass** is a full-stack web-based cinema ticket booking and management platform developed to simplify the process of discovering movies, exploring cinema schedules, selecting seats, and booking movie tickets online. The project provides an integrated environment for customers and administrators, combining an interactive frontend, a Node.js and Express backend, and a MySQL relational database.

The platform allows customers to browse available movies, search and filter the catalogue, explore theatres and showtimes, select preferred seats, confirm reservations, and manage their booking history. It also provides a dedicated administrator dashboard through which authorized administrators can manage the movie catalogue, schedule screenings, monitor reservations, and view registered customers.

AeroPass is developed as an academic full-stack web development and Database Management System (DBMS) project. It demonstrates practical implementation of client-server architecture, RESTful APIs, relational database design, authentication, session management, SQL queries, and transactional data handling.

---

## 🌟 Project Highlights

- **Modern Movie Discovery:** Browse a collection of movies with descriptions, genres, languages, ratings, and poster images.
- **Smart Search and Filtering:** Search for movies and filter the catalogue by genre.
- **Secure User Authentication:** Customer registration and login with password hashing and session-based authentication.
- **Showtime Exploration:** Browse available cinema screenings and scheduled showtimes.
- **Interactive Seat Selection:** View seat availability and choose preferred seats before booking.
- **Online Ticket Reservation:** Reserve up to eight seats in a single booking, subject to availability.
- **Booking Confirmation:** Generate a unique booking reference and save reservation information in the database.
- **Booking History:** Access previously created reservations through the customer account.
- **Booking Cancellation:** Cancel eligible bookings and release the associated seats for future reservations.
- **Administrator Dashboard:** Manage movies, screenings, bookings, theatres, and registered users.
- **Database Integration:** Store and manage application data using MySQL.
- **Responsive Interface:** Access the application through desktop and mobile browsers.

---

## 🎬 Customer Features

### 1. Movie Discovery

The AeroPass customer portal provides a movie discovery interface where users can explore available films. Each movie listing can display information such as:

- Movie title
- Poster image
- Movie description and synopsis
- Genre
- Language
- Duration
- Rating

Users can search the available movie catalogue and filter movies according to genre, making it easier to find films of interest.

### 2. User Registration and Authentication

AeroPass provides an account system that allows customers to register and access their personal booking information.

The authentication module includes:

- New customer registration
- Existing customer login
- Password hashing using bcrypt
- Session-based authentication
- Protected customer booking operations
- User logout functionality

Passwords are stored as hashes rather than plain text.

### 3. Theatre and Showtime Selection

After discovering a movie, customers can explore its available screenings.

The screening information connects movies with theatres and scheduled showtimes. Customers can view relevant screening details before proceeding to seat selection.

### 4. Interactive Seat Selection

The seat-selection module allows customers to choose their preferred seats for a selected screening.

The system checks existing confirmed reservations to identify occupied seats. Customers can select up to eight seats in one booking.

The application uses server-side validation and database transactions to help prevent two customers from reserving the same seat.

### 5. Booking Confirmation

After selecting available seats, customers can submit their reservation.

The application records the booking information in the MySQL database, including:

- Customer information
- Selected movie screening
- Selected seat numbers
- Number of tickets
- Total booking amount
- Booking status
- Unique booking reference
- Booking date and time

The generated booking reference can be used to identify the reservation in the application.

**Payment note:** The current version records demonstration bookings and calculates ticket totals. It does not process real payments through UPI, cards, banks, or a payment gateway.

### 6. Booking History and Cancellation

Customers can access their booking history after signing in.

The booking management module allows users to:

- View previous reservations
- Check booking references
- Review selected seats
- View booking totals and status
- Cancel eligible confirmed reservations

When a booking is cancelled, its seats become available for other customers.

### 7. Movie Reviews

AeroPass includes backend support for movie reviews. Authenticated users can submit ratings and comments associated with movies, and the application can retrieve reviews for a selected movie.

---

## 🛠️ Administrator Features

AeroPass includes a dedicated administrator portal accessible through:

`http://localhost:3000/admin`

The administrator dashboard is designed to provide management functionality for the cinema booking platform.

### 1. Administrator Authentication

Only authenticated accounts with the administrator role can access protected administration APIs and dashboard functionality.

### 2. Dashboard Overview

The dashboard provides a summary of important application information, including:

- Number of active movies
- Confirmed bookings
- Demonstration booking revenue
- Registered customer accounts

### 3. Movie Catalogue Management

Administrators can:

- Add new movies
- Enter movie descriptions and details
- Specify genres and languages
- Add duration and ratings
- Provide poster image URLs
- Archive movies from the public catalogue

### 4. Screening Management

Administrators can create cinema screenings by specifying:

- Movie
- Theatre
- Screening date
- Screening time
- Screen name
- Ticket price
- Total seat capacity

### 5. Booking Management

The administrator dashboard provides access to recent booking records, including customer information, movie details, theatre, showtime, selected seats, booking amount, and reservation status.

### 6. Customer Management

Administrators can review registered customer accounts and their basic account information.

---

## 🧰 Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Frontend page structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Frontend interactions and API communication |
| Node.js | Backend runtime environment |
| Express.js | Web server and REST API development |
| MySQL | Relational database management |
| MySQL2 | Database connectivity |
| bcryptjs | Secure password hashing |
| express-session | Session-based authentication |
| dotenv | Environment variable configuration |
| Git and GitHub | Version control and source-code management |

---

## 🏗️ System Architecture

AeroPass follows a client-server architecture.

**Frontend Layer**

The frontend is developed using HTML, CSS, and JavaScript. It provides the customer interface, movie catalogue, seat-selection experience, booking pages, and administrator dashboard.

**Backend Layer**

The backend runs on Node.js and Express.js. It handles authentication, business logic, request validation, booking operations, administrative operations, and communication with the database.

**Database Layer**

MySQL stores the application's persistent information, including customer accounts, movie records, theatre details, screenings, bookings, and reviews.

**Application Flow**

1. The customer interacts with the frontend.
2. The frontend sends HTTP requests to the Express backend.
3. The backend validates the request and applies the relevant business rules.
4. The backend communicates with MySQL.
5. The database returns the required records or confirms a data modification.
6. The backend sends a response to the frontend.
7. The frontend updates the interface according to the response.

---

## 🗄️ Database Design

The AeroPass database is designed using relational database principles.

The main database entities include:

| Table | Description |
|---|---|
| `users` | Stores customer and administrator account information |
| `movies` | Stores movie catalogue information |
| `theatres` | Stores cinema and theatre details |
| `shows` | Stores movie screening schedules |
| `bookings` | Stores ticket reservations and booking information |
| `reviews` | Stores customer ratings and comments |

### DBMS Concepts Implemented

- Relational database modelling
- Primary key constraints
- Foreign key relationships
- Unique constraints
- Data validation constraints
- Database indexing
- Normalization-oriented table design
- SQL joins
- Aggregate functions
- Database transactions
- Referential integrity
- Booking data consistency

The project also includes a DBMS query collection for demonstrating database retrieval, filtering, joins, aggregation, and transaction-related concepts.

---

## 🔐 Security and Data Integrity

AeroPass incorporates several application-level security and data-integrity practices:

- Passwords are hashed using bcryptjs.
- Authentication is managed through sessions.
- Customer booking operations require authentication.
- Administrator operations require an administrator role.
- SQL statements use parameterized queries.
- Booking operations use database transactions.
- Seat availability is checked on the server.
- Database relationships help maintain referential integrity.
- Environment variables are used for sensitive configuration.

For production deployment, additional protections such as HTTPS, persistent session storage, CSRF protection, rate limiting, monitoring, and secure secret management should be configured.

---

## 📂 Project Structure

The repository is organized into frontend, backend, database, documentation, and testing areas.

```text
AEROPASS/
│
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   └── queries.sql
│
├── docs/
│   ├── PROJECT-REPORT.md
│   ├── ER-DIAGRAM.md
│   ├── API-REFERENCE.md
│   ├── DEMO-GUIDE.md
│   ├── FEATURE-MATRIX.md
│   └── SUBMISSION-CHECKLIST.md
│
├── public/
│   ├── css/
│   │   ├── style.css
│   │   └── admin.css
│   │
│   ├── js/
│   │   ├── app.js
│   │   └── admin.js
│   │
│   ├── index.html
│   └── admin.html
│
├── tests/
│   ├── basic.test.js
│   └── api-smoke.js
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following software before running AeroPass:

- Node.js 18 or later
- npm
- MySQL Server 8 or later
- MySQL Workbench (recommended)
- Visual Studio Code (recommended)

### Step 1: Clone the Repository

```bash
git clone https://github.com/FTYASHBANSAL/AEROPASS.git
cd AEROPASS
```

### Step 2: Configure the Database

Open MySQL Workbench and connect to your MySQL server.

Execute the following SQL files in order:

1. `database/schema.sql`
2. `database/seed.sql`

These files create the AeroPass database structure and insert sample records.

### Step 3: Configure Environment Variables

Create a local `.env` file by copying `.env.example`.

```bash
cp .env.example .env
```

On Windows PowerShell, you can use:

```powershell
Copy-Item .env.example .env
```

Update the database credentials and session secret in the `.env` file.

### Step 4: Install Dependencies

```bash
npm install
```

### Step 5: Start the Application

```bash
npm start
```

### Step 6: Open AeroPass

Customer Portal:

`http://localhost:3000`

Administrator Portal:

`http://localhost:3000/admin`

Database Health Check:

`http://localhost:3000/api/health`

### Step 7: Create an Administrator Account

First, register a normal account through the customer portal.

Then execute the following query in MySQL Workbench, replacing the email with your registered account's email:

```sql
USE aeropass;

UPDATE users
SET role = 'admin'
WHERE email = 'your-admin-email@example.com';
```

Sign in to the administrator portal using that account.

---

## 🧪 Testing

The repository includes automated project checks and a basic API smoke test.

Run the automated tests:

```bash
npm test
```

Start the application and database first, then run:

```bash
npm run test:smoke
```

The smoke test checks whether the application health endpoint responds successfully.

Recommended manual testing includes:

- Customer registration and login
- Movie search and genre filtering
- Showtime selection
- Seat selection and availability
- Booking confirmation
- Booking history
- Booking cancellation
- Administrator authentication
- Movie creation and archiving
- Screening creation
- Administrator booking and customer views

---

## 📚 Project Documentation

Additional project documentation is available in the `docs/` directory.

- **Project Report:** Detailed academic explanation of the project, objectives, modules, architecture, and conclusion.
- **ER Diagram:** Database entities and their relationships.
- **API Reference:** Backend endpoints, request formats, and access requirements.
- **Demo Guide:** Suggested project demonstration sequence.
- **Feature Matrix:** Implemented capabilities and future enhancements.
- **Submission Checklist:** Preparation and verification steps before academic submission.
- **DBMS Query Bank:** SQL exercises and examples.

---

## 🚀 Future Enhancements

AeroPass can be extended with additional capabilities in future versions:

- Integration with a real payment gateway such as Razorpay.
- QR-code-based digital tickets and ticket validation.
- Coupon and promotional discount management.
- Customer watchlists and favourite movies.
- Email and SMS booking notifications.
- Movie trailers and detailed movie information pages.
- Advanced analytics and reporting for administrators.
- Improved theatre and seat-layout management.
- Persistent session storage and production-grade security.
- Cloud deployment with a managed MySQL database.
- Automated end-to-end browser testing.

These are proposed enhancements and should not be considered implemented in the current version.

---

## 🎓 Academic Project Information

**Project Name:** AeroPass — Online Cinema Ticket Booking and Management System

**Project Category:** Full-Stack Web Development / Database Management System

**Project Type:** Academic Web Application

**Frontend:** HTML, CSS, JavaScript

**Backend:** Node.js, Express.js

**Database:** MySQL

**Source Code:** [FTYASHBANSAL/AEROPASS](https://github.com/FTYASHBANSAL/AEROPASS)

**Reference Project:** [MohitYadav-07/CinePass](https://github.com/MohitYadav-07/CinePass)

---

## 👨‍💻 Conclusion

AeroPass demonstrates how a modern web-based cinema reservation system can be developed by integrating frontend technologies, backend application logic, and a relational database.

The project brings together movie discovery, customer authentication, screening management, interactive seat selection, ticket reservation, booking history, cancellation, and administrator operations in one application.

From an academic perspective, AeroPass provides practical exposure to full-stack development and database management concepts, including REST API design, authentication, relational modelling, SQL operations, transaction handling, and data integrity.

The project establishes a foundation that can be expanded into a more advanced cinema management platform through real payment processing, QR-based ticketing, notifications, analytics, and cloud deployment.

**AeroPass — Discover Movies. Choose Your Seats. Book Your Experience.** ✈️🎬



