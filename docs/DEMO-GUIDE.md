# AeroPass — College Demonstration Guide

## Before the demonstration
1. Start MySQL Server.
2. Start AeroPass with npm start.
3. Open http://localhost:3000.
4. Keep a second browser/incognito window ready to demonstrate separate customer accounts.
5. Ensure the sample screenings are in the future. The seed script uses the current database date.

## Suggested 7–10 minute presentation
1. **Introduction (45 seconds):** Explain that AeroPass is a full-stack movie discovery and cinema ticket reservation system.
2. **Technology (45 seconds):** Show HTML/CSS/JavaScript, Express/Node.js and MySQL.
3. **Customer journey (2 minutes):** Browse catalogue, register, choose a film, choose theatre/show, select seats and confirm a demo booking.
4. **Data integrity (1 minute):** Show that a booked seat is unavailable after refresh or from another customer account.
5. **Booking lifecycle (1 minute):** Open booking history, show reference and amount, cancel the booking, and refresh the seat map.
6. **Administration (2 minutes):** Explain admin-protected metrics and catalogue APIs. The current repository's public UI is the customer portal; admin endpoints can be demonstrated using an API client after account promotion.
7. **DBMS explanation (1 minute):** Open the ER diagram and schema; explain primary/foreign keys and the booking transaction.
8. **Limitations (30 seconds):** Clearly state that payment is simulated and no real money is collected.

## Admin account setup
1. Register a normal account from the customer website.
2. Open MySQL Workbench and connect to the database configured in .env.
3. Run the following statement, replacing the email with the account you registered:
   ```sql
   USE aeropass;
   UPDATE users SET role='admin' WHERE email='your-admin-email@example.com';
   ```
4. Sign out and sign back in. Admin APIs will now recognize the account.

Do not publish a real password, database credential or session secret in screenshots or GitHub.

## Important demo note
The current project records booking confirmations in MySQL. It does not connect to a real payment gateway and does not collect real money.
