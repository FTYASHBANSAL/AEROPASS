# AeroPass REST API Reference

Base URL for local use: http://localhost:3000/api. JSON request bodies use Content-Type: application/json. Session-authenticated requests must preserve the session cookie returned by login or registration.

## Health and authentication
- **GET /health** — executes `SELECT 1` against MySQL. Returns `{ "ok": true, "app": "AeroPass", "database": "connected" }` when both server and database are available; returns HTTP 500 if the database check fails.
- **GET /me** — returns the current session user or null.
- **POST /register** — body: { name, email, password }. Creates a customer and signs them in. Password must contain at least six characters.
- **POST /login** — body: { email, password }. Starts a customer or administrator session.
- **POST /logout** — destroys the current session.

## Movie catalogue and screenings
- **GET /movies** — list active movies. The current front end filters title and genre locally.
- **GET /shows?movieId=1** — list upcoming screenings, optionally filtered by movie.
- **GET /shows/:id/seats** — seat inventory with a booked boolean.

## Customer reservations
- **POST /bookings** — signed-in customer body: { showId, seats }. Select one to eight seats, for example { "showId": 1, "seats": ["A1", "A2"] }.
- **GET /bookings** — current customer's reservation history.
- **POST /bookings/:id/cancel** — cancel a confirmed reservation owned by the current customer.
- **POST /reviews** — signed-in body: { movieId, rating, comment }.
- **GET /movies/:id/reviews** — list reviews for a movie.

## Administrator console
The admin portal is available at http://localhost:3000/admin. All admin APIs require a signed-in account with role='admin'.
- **GET /admin/stats** — dashboard metrics.
- **GET /admin/movies** — list all catalogue rows.
- **POST /admin/movies** — create a movie.
- **PUT /admin/movies/:id** — update movie details through the protected API. There is no edit form in the current admin dashboard.
- **DELETE /admin/movies/:id** — archive a movie by setting is_active to false.
- **GET /admin/shows** — list screenings.
- **POST /admin/shows** — create a screening.
- **GET /admin/bookings** — inspect recent bookings with customer, movie, theatre and seat details.
- **GET /admin/users** — inspect registered accounts.
- **GET /admin/theatres** — list theatre locations.
- **POST /admin/theatres** — add a theatre location through the protected API. There is no theatre-creation form in the current admin dashboard.

## Example requests
Create a screening:
```json
{
  "movie_id": 1,
  "theatre_id": 1,
  "show_date": "2027-01-15",
  "show_time": "19:30",
  "screen_name": "Screen 1",
  "ticket_price": 220,
  "total_seats": 60
}
```

Create a movie:
```json
{
  "title": "AeroPass Demo Film",
  "description": "A sample synopsis for a screening catalogue.",
  "genre": "Drama",
  "language": "Hindi",
  "duration_minutes": 125,
  "rating": 8.1,
  "poster_url": "https://example.com/poster.jpg"
}
```

## Access and status codes
- 200: request completed.
- 201: resource created.
- 400: invalid input or unavailable seat.
- 401: sign-in required or invalid credentials.
- 403: administrator permission required.
- 404: resource not found.
- 409: duplicate account email.
- 500: unexpected server/database error.

## Payment note
AeroPass currently records bookings in MySQL but does not integrate a real payment gateway. The displayed total is a demonstration amount; no real payment is collected.
