-- AeroPass DBMS query bank (MySQL 8+)
USE aeropass;

-- 1. Display all active films.
SELECT id,title,genre,language,rating FROM movies WHERE is_active=1 ORDER BY title;

-- 2. Search films by partial title or genre.
SELECT * FROM movies WHERE is_active=1 AND (title LIKE '%orbit%' OR genre LIKE '%sci%');

-- 3. List future screenings with theatre details.
SELECT m.title,t.name,t.city,s.show_date,s.show_time,s.ticket_price
FROM shows s JOIN movies m ON m.id=s.movie_id JOIN theatres t ON t.id=s.theatre_id
WHERE s.show_date>=CURDATE() ORDER BY s.show_date,s.show_time;

-- 4. Count screenings per movie.
SELECT m.title,COUNT(s.id) AS screening_count
FROM movies m LEFT JOIN shows s ON s.movie_id=m.id GROUP BY m.id,m.title;

-- 5. Count customers by role.
SELECT role,COUNT(*) AS account_count FROM users GROUP BY role;

-- 6. Customer booking history.
SELECT u.name,u.email,b.booking_code,b.status,b.total_amount,b.booked_at
FROM users u JOIN bookings b ON b.user_id=u.id
WHERE u.email='customer@example.com' ORDER BY b.booked_at DESC;

-- 7. Total confirmed bookings and demo revenue.
SELECT COUNT(*) AS confirmed_bookings,COALESCE(SUM(total_amount),0) AS demo_revenue
FROM bookings WHERE status='CONFIRMED';

-- 8. Most popular films by tickets reserved.
SELECT m.title,SUM(b.ticket_count) AS tickets_reserved
FROM bookings b JOIN shows s ON s.id=b.show_id JOIN movies m ON m.id=s.movie_id
WHERE b.status='CONFIRMED' GROUP BY m.id,m.title ORDER BY tickets_reserved DESC;

-- 9. Revenue by theatre (demo booking totals, not real payment settlement).
SELECT t.name,t.city,SUM(b.total_amount) AS demo_revenue
FROM bookings b JOIN shows s ON s.id=b.show_id JOIN theatres t ON t.id=s.theatre_id
WHERE b.status='CONFIRMED' GROUP BY t.id,t.name,t.city ORDER BY demo_revenue DESC;

-- 10. Average user review per film.
SELECT m.title,ROUND(AVG(r.rating),2) AS average_user_rating,COUNT(r.id) AS review_count
FROM movies m LEFT JOIN reviews r ON r.movie_id=m.id GROUP BY m.id,m.title;

-- 11. Customers who have never booked.
SELECT u.id,u.name,u.email FROM users u LEFT JOIN bookings b ON b.user_id=u.id
WHERE b.id IS NULL AND u.role='customer';

-- 12. Cancellation count by film.
SELECT m.title,COUNT(*) AS cancelled_bookings
FROM bookings b JOIN shows s ON s.id=b.show_id JOIN movies m ON m.id=s.movie_id
WHERE b.status='CANCELLED' GROUP BY m.id,m.title;

-- 13. Daily confirmed demo revenue.
SELECT DATE(booked_at) AS booking_day,SUM(total_amount) AS daily_demo_revenue
FROM bookings WHERE status='CONFIRMED' GROUP BY DATE(booked_at) ORDER BY booking_day DESC;

-- 14. Transaction example: lock the screening row before checking occupied seats.
START TRANSACTION;
SELECT id,total_seats FROM shows WHERE id=1 FOR UPDATE;
SELECT seat_numbers FROM bookings WHERE show_id=1 AND status='CONFIRMED' FOR UPDATE;
-- The application validates seats and writes the booking before COMMIT.
ROLLBACK;

-- 15. Integrity check: bookings with missing show references.
SELECT b.id,b.booking_code FROM bookings b
LEFT JOIN shows s ON s.id=b.show_id WHERE s.id IS NULL;

-- 16. Upcoming screening inventory summary.
SELECT s.id,m.title,t.name,s.show_date,s.show_time,s.total_seats,
       COALESCE(SUM(CASE WHEN b.status='CONFIRMED' THEN b.ticket_count ELSE 0 END),0) AS booked_tickets,
       s.total_seats-COALESCE(SUM(CASE WHEN b.status='CONFIRMED' THEN b.ticket_count ELSE 0 END),0) AS remaining_tickets
FROM shows s JOIN movies m ON m.id=s.movie_id JOIN theatres t ON t.id=s.theatre_id
LEFT JOIN bookings b ON b.show_id=s.id
WHERE s.show_date>=CURDATE()
GROUP BY s.id,m.title,t.name,s.show_date,s.show_time,s.total_seats
ORDER BY s.show_date,s.show_time;
