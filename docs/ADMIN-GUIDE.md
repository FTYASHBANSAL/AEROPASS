# AeroPass — Administrator Guide

This guide documents the administrator features that are actually present in the current AeroPass build. The dashboard is available at `http://localhost:3000/admin` after the application and MySQL database have been started.

## 1. Administrator access

AeroPass does not ship with a shared default administrator password.

1. Open the customer website and register an account using an email you control.
2. Open MySQL Workbench and connect to the database configured in your local `.env` file.
3. Promote that account by running the following SQL, replacing the example email:

   ```sql
   USE aeropass;
   UPDATE users
   SET role = 'admin'
   WHERE email = 'your-admin-email@example.com';
   ```

4. Sign out of the customer website if you are signed in.
5. Open `http://localhost:3000/admin` and sign in using the same email and password.

The server checks the account role on protected admin endpoints. A normal customer account cannot use admin APIs.

## 2. Dashboard overview

After successful administrator sign-in, the dashboard loads the following information:

- **Active movies:** number of movie catalogue entries currently visible to customers.
- **Confirmed bookings:** number of bookings whose status is `CONFIRMED`.
- **Demo revenue:** sum of confirmed booking totals. This is a demonstration figure, not money collected by a payment provider.
- **Registered users:** total number of user accounts.

Use **Refresh** to reload dashboard information from the API.

## 3. Movie catalogue management

### Add a movie

Use the **Add a movie** form and enter a title. Genre, language, duration, rating, release date, poster URL and synopsis can also be supplied. Submit **Add movie** to create the catalogue entry. The new movie is available in the active catalogue and in the screening form's movie selector.

### Archive a movie

The movie list shows each movie's active or archived state. Select **Archive** and confirm the prompt to hide an active movie from the public catalogue. Archiving changes its active flag; it does not delete the movie row or its historical relationships.

The dashboard currently provides add and archive controls. Editing an existing movie is available through the protected API only; there is no edit form in this dashboard.

## 4. Screening schedule

Use the **Create a show** form to select an active movie and an existing theatre. Enter the date, time, screen name, ticket price and seat capacity, then submit **Create screening**. The dashboard lists recent screening records below the form.

The current dashboard uses theatres already stored in the database. Creating a theatre is supported by a protected API endpoint, but there is no theatre-creation form on the dashboard.

## 5. Booking oversight

The **Recent bookings** table displays booking reference, customer, movie, screening date and time, seat numbers, total amount and status. It is a read-only overview; customer cancellation is handled through the customer booking flow.

## 6. Registered accounts

The **Registered accounts** table displays account name, email, role and creation date. Password hashes and password values are not displayed.

## 7. Protected administrator API

All routes below require a signed-in account whose database role is `admin`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/admin/stats` | Dashboard metrics |
| GET | `/api/admin/movies` | List catalogue entries, including archived entries |
| POST | `/api/admin/movies` | Add a movie |
| PUT | `/api/admin/movies/:id` | Update movie details; API only |
| DELETE | `/api/admin/movies/:id` | Archive a movie |
| GET | `/api/admin/shows` | List screenings |
| POST | `/api/admin/shows` | Create a screening |
| GET | `/api/admin/bookings` | List recent bookings |
| GET | `/api/admin/users` | List registered accounts |
| GET | `/api/admin/theatres` | List theatre locations |
| POST | `/api/admin/theatres` | Create a theatre; API only |

Unauthenticated requests are rejected. Requests from signed-in non-admin accounts are rejected with an administrator-permission error.

## 8. Database and health checks

The dashboard requires the MySQL schema and seed data to be imported. The health endpoint runs a database query rather than merely checking whether Express is running:

```text
GET http://localhost:3000/api/health
```

A successful response includes `"database": "connected"`. If MySQL is unavailable, the endpoint returns an error response.

## 9. Demonstration checklist

1. Sign in with the administrator account.
2. Confirm the dashboard metrics load.
3. Add a demo movie and confirm it appears in the movie list.
4. Create a screening for that movie using an existing theatre.
5. Open the customer website and confirm the movie and screening are visible.
6. Complete a demo booking as a customer.
7. Return to the admin dashboard and refresh the booking table.
8. Confirm the booking appears with its reference, seats, total and status.
9. Archive the demo movie and confirm it is no longer offered in the public catalogue.

## 10. Current boundaries

- The booking amount is simulated; no card, UPI or bank payment is processed.
- The dashboard does not currently include movie-edit or theatre-create forms; those operations are API-only.
- The bookings and users tables are for viewing; they do not provide account deletion or booking editing.
- The application is intended for local academic demonstration, not production operation.
