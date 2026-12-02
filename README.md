# AeroPass — Movie Ticket Booking System

AeroPass is a full-stack cinema ticket booking college project. It is an original implementation inspired by the feature scope and client/server architecture of the public CinePass reference project.

## Features
- Responsive movie discovery page with search and genre filters
- Customer registration and login with hashed passwords and session authentication
- Movie showtimes by theatre, date and screen
- Live seat availability and selection (up to 8 seats per booking)
- Booking confirmation, booking reference and booking history
- Cancellation of confirmed bookings
- Movie reviews API
- Admin-protected statistics and movie creation APIs
- MySQL relational schema with seed data
- Server-side validation and parameterized SQL queries

## Technology
Node.js, Express, MySQL, mysql2, express-session, bcryptjs, HTML, CSS and vanilla JavaScript.

## Requirements
Node.js 18+, npm and MySQL 8+.

## Setup (Windows)
1. Install Node.js and MySQL Server.
2. Open this repository folder in VS Code.
3. Open a terminal in the project folder and run `npm install`.
4. Copy `.env.example` to `.env` and enter your local MySQL password and a long session secret.
5. In MySQL Workbench, open and run `database/schema.sql`, then run `database/seed.sql`.
6. Start the server with `npm start`.
7. Open `http://localhost:3000` in your browser.

## Database
The schema creates `users`, `movies`, `theatres`, `shows`, `bookings` and `reviews`. Seed data adds sample movies, theatres and showtimes. The first customer account is created through the registration screen. To test admin endpoints, change a user's `role` to `admin` in MySQL Workbench after registering.

## API overview
- `GET /api/health`, `GET /api/me`
- `POST /api/register`, `POST /api/login`, `POST /api/logout`
- `GET /api/movies`, `GET /api/shows?movieId=1`
- `GET /api/shows/:id/seats`
- `POST /api/bookings`, `GET /api/bookings`, `POST /api/bookings/:id/cancel`
- `POST /api/reviews`, `GET /api/movies/:id/reviews`
- `GET /api/admin/stats`, `POST /api/admin/movies` (admin session required)

## Demo payment note
The project records booking confirmations in MySQL. It does not connect to a real payment gateway and does not collect real money.

## Project structure
`server.js` contains the Express API; `database/` contains schema and seed SQL; `public/` contains the browser interface, styles and client logic; `.env.example` documents configuration.

## Academic use
AeroPass is intended as a learning and demonstration project. Update the sample data, screenshots and report to reflect your own testing before submission.
