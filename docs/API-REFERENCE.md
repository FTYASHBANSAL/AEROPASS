# AeroPass REST API Reference

Base URL for local use: http://localhost:3000/api. JSON request bodies use Content-Type: application/json. Session-authenticated requests must preserve the session cookie returned by login/register.

## Authentication
- **POST /register** — body: { name, email, password }. Creates a customer and signs them in. Password must contain at least six characters in the current server implementation.
- **POST /login** — body: { email, password }. Starts a customer/admin session.
- **POST /logout** — destroys the current session.
- **GET /me** — returns the current session user or null.

## Catalogue and screenings
- **GET /movies** — list active movies.
- **GET /shows?movieId=1** — future screening schedule, optionally filtered by movie.
- **GET /shows/:id/seats** — seat inventory with a booked boolean.

## Bookings and reviews
- **POST /bookings** — signed-in customer body: { showId, seats }. Select one to eight seats.
- **GET /bookings** — current customer's reservation history.
- **POST /bookings/:id/cancel** — cancel a confirmed reservation owned by the current customer.
- **POST /reviews** — signed-in body: { movieId, rating, comment }.
- **GET /movies/:id/reviews** — list reviews for a movie.

## Admin endpoints
All admin endpoints require a signed-in user with role='admin'.
- **GET /admin/stats** — dashboard metrics.
- **POST /admin/movies** — add a movie.
- **GET /admin/movies** — list all movies for administration (planned endpoint; current server version may not expose it).
- **GET /admin/bookings** — recent booking summaries (planned endpoint; current server version may not expose it).

## Common status codes
- 200: request completed.
- 201: resource created.
- 400: invalid input or unavailable seat.
- 401: sign-in required or invalid credentials.
- 403: administrator permission required.
- 404: resource not found.
- 409: duplicate account email.
- 500: unexpected server/database error.

The API reference describes the current core routes. Check server.js before relying on any route marked planned.
