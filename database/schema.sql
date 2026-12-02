CREATE DATABASE IF NOT EXISTS aeropass CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE aeropass;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('customer','admin') DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS movies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  description TEXT,
  genre VARCHAR(80),
  language VARCHAR(50) DEFAULT 'Hindi',
  duration_minutes INT DEFAULT 120,
  rating DECIMAL(2,1) DEFAULT 8.0,
  poster_url TEXT,
  release_date DATE,
  is_active BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS theatres (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(140) NOT NULL,
  city VARCHAR(100) NOT NULL,
  address VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS shows (
  id INT AUTO_INCREMENT PRIMARY KEY,
  movie_id INT NOT NULL,
  theatre_id INT NOT NULL,
  show_date DATE NOT NULL,
  show_time TIME NOT NULL,
  screen_name VARCHAR(40) DEFAULT 'Screen 1',
  ticket_price DECIMAL(10,2) NOT NULL DEFAULT 180,
  total_seats INT NOT NULL DEFAULT 60,
  FOREIGN KEY(movie_id) REFERENCES movies(id),
  FOREIGN KEY(theatre_id) REFERENCES theatres(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  booking_code VARCHAR(24) NOT NULL UNIQUE,
  user_id INT NOT NULL,
  show_id INT NOT NULL,
  seat_numbers VARCHAR(255) NOT NULL,
  ticket_count INT NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  status ENUM('CONFIRMED','CANCELLED') DEFAULT 'CONFIRMED',
  booked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(user_id) REFERENCES users(id),
  FOREIGN KEY(show_id) REFERENCES shows(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  movie_id INT NOT NULL,
  rating TINYINT NOT NULL,
  comment VARCHAR(1000),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY one_review_per_user_movie(user_id,movie_id),
  FOREIGN KEY(user_id) REFERENCES users(id),
  FOREIGN KEY(movie_id) REFERENCES movies(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Reporting view used by the administration and DBMS reporting exercises.
CREATE OR REPLACE VIEW v_booking_summary AS
SELECT b.id,b.booking_code,b.status,b.ticket_count,b.seat_numbers,
       b.total_amount,b.booked_at,u.name AS customer_name,u.email,
       m.title AS movie_title,s.show_date,s.show_time,
       t.name AS theatre_name,t.city
FROM bookings b
JOIN users u ON u.id=b.user_id
JOIN shows s ON s.id=b.show_id
JOIN movies m ON m.id=s.movie_id
JOIN theatres t ON t.id=s.theatre_id;
