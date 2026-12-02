# AeroPass — ER Diagram

The following Mermaid ER diagram can be viewed in GitHub's Markdown preview.

```mermaid
erDiagram
  USERS ||--o{ BOOKINGS : places
  SHOWS ||--o{ BOOKINGS : receives
  MOVIES ||--o{ SHOWS : screens
  THEATRES ||--o{ SHOWS : hosts
  USERS ||--o{ REVIEWS : writes
  MOVIES ||--o{ REVIEWS : receives

  USERS {
    int id PK
    varchar name
    varchar email UK
    varchar password_hash
    enum role
  }
  MOVIES {
    int id PK
    varchar title
    varchar genre
    varchar language
    int duration_minutes
    decimal rating
    boolean is_active
  }
  THEATRES {
    int id PK
    varchar name
    varchar city
    varchar address
  }
  SHOWS {
    int id PK
    int movie_id FK
    int theatre_id FK
    date show_date
    time show_time
    decimal ticket_price
    int total_seats
  }
  BOOKINGS {
    int id PK
    varchar booking_code UK
    int user_id FK
    int show_id FK
    varchar seat_numbers
    int ticket_count
    decimal total_amount
    enum status
  }
  REVIEWS {
    int id PK
    int user_id FK
    int movie_id FK
    int rating
    varchar comment
  }
```

## Cardinality
- One movie can have many shows; every show belongs to one movie.
- One theatre can host many shows; every show belongs to one theatre.
- One user can make many bookings; every booking belongs to one user.
- One show can receive many bookings; every booking belongs to one show.
- Reviews connect one user to one movie, with a unique constraint on the user/movie pair.
