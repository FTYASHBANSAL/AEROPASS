# AeroPass — College Demonstration Guide

## Before the demonstration
1. Start MySQL Server.
2. Start AeroPass with npm start.
3. Open http://localhost:3000.
4. Keep a second browser/incognito window ready to demonstrate separate customer accounts.
5. Ensure the sample screenings are in the future. The seed script uses the database's current date.

## Suggested 8–10 minute presentation
1. **Introduction (45 seconds):** AeroPass is a full-stack movie discovery and cinema ticket reservation system.
2. **Technology (45 seconds):** Explain HTML/CSS/JavaScript, Express/Node.js and MySQL.
3. **Customer journey (2 minutes):** Browse catalogue, register, choose a film, choose theatre/show, select seats and confirm a demo booking.
4. **Data integrity (1 minute):** Show that a booked seat is unavailable after refresh or from another customer account.
5. **Booking lifecycle (1 minute):** Open booking history, show reference and amount, cancel the booking, and refresh the seat map.
6. **Admin portal (2 minutes):** Open http://localhost:3000/admin. Sign in as an administrator, show metrics, add a movie, create a screening and inspect bookings and users.
7. **DBMS explanation (1 minute):** Open the ER diagram and schema; explain primary/foreign keys, normalization, indexes, view and the booking transaction.
8. **Limitations (30 seconds):** State clearly that payment is simulated and no real money is collected.

## Create an administrator account
1. Register a normal account from the customer website.
2. Open MySQL Workbench and connect to the database configured in .env.
3. Run the following statement, replacing the email with the account you registered:
   ```sql
   USE aeropass;
   UPDATE users SET role='admin' WHERE email='your-admin-email@example.com';
   ```
4. Sign out and open /admin.
5. Sign in with the same account. The admin page should display dashboard metrics and management forms.

## Suggested customer demonstration
1. Register a customer using a test email.
2. Select a movie and one of the seeded showtimes.
3. Select two seats and confirm the booking.
4. Open My Bookings and note the booking reference.
5. Cancel the booking and revisit the seat map to show the seats are selectable again.

## Important demo note
The current project records booking confirmations in MySQL. It does not connect to a real payment gateway and does not collect real money. Do not describe demo booking totals as actual processed payments.
