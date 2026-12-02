# AeroPass Submission Checklist

## Repository preparation
- [ ] Confirm the GitHub repository is public or accessible to the evaluator.
- [ ] Check that README.md opens and its documentation links work.
- [ ] Confirm .env is not committed. Only .env.example belongs in Git.
- [ ] Keep the CinePass reference attribution in the README.
- [ ] Review the latest commit history and ensure the intended main branch is selected.

## Local setup
- [ ] Install Node.js 18+ and MySQL 8+.
- [ ] Create the aeropass database by running database/schema.sql.
- [ ] Insert sample records by running database/seed.sql.
- [ ] Copy .env.example to .env and enter the local database password.
- [ ] Run npm install.
- [ ] Run npm start.
- [ ] Confirm http://localhost:3000/api/health returns a successful response.
- [ ] Confirm http://localhost:3000 displays the movie catalogue.

## Functional checks
- [ ] Register a customer account.
- [ ] Sign in and sign out.
- [ ] Select a movie, screening and seats.
- [ ] Confirm a booking and verify the booking reference.
- [ ] Verify that confirmed seats are unavailable.
- [ ] Cancel the booking and verify the seats are available again.
- [ ] Submit a review.
- [ ] Promote a separate account to admin in MySQL.
- [ ] Open /admin and sign in.
- [ ] Add a movie, create a screening and inspect booking/user tables.

## Academic evidence
- [ ] Capture a screenshot of the customer home page.
- [ ] Capture a screenshot of the seat-selection interface.
- [ ] Capture a screenshot of a confirmed booking.
- [ ] Capture a screenshot of the admin dashboard.
- [ ] Capture a screenshot of the MySQL schema/tables.
- [ ] Include the ER diagram and project report.
- [ ] Be ready to explain primary keys, foreign keys, 3NF, joins and transactions.
- [ ] State honestly that payment is simulated and deployment has not been configured.

## Final reminder
Do not submit screenshots of pages you have not run. Run the project on your own machine and capture genuine evidence from the working application.
