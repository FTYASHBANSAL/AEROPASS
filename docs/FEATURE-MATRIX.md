# AeroPass Feature Matrix

This checklist distinguishes the features present in the current AeroPass repository from capabilities that are intentionally outside the current academic build.

| Feature | Status | Notes |
|---|---|---|
| Responsive movie catalogue | Implemented | Public landing page and movie cards |
| Search and genre filter | Implemented | Browser-side filtering |
| Customer registration/login | Implemented | bcrypt password hashes and sessions |
| Movie showtime listing | Implemented | MySQL-backed screening records |
| Theatre and screen details | Implemented | Theatre joins in show API |
| Seat map and occupied seats | Implemented | Occupancy derived from confirmed bookings |
| Booking reference | Implemented | Unique AeroPass booking code |
| Booking history | Implemented | Restricted to signed-in customer |
| Booking cancellation | Implemented | Cancelled booking no longer blocks seats |
| Admin login protection | Implemented | Existing user must have admin role |
| Admin dashboard | Implemented | /admin page |
| Movie create/archive | Implemented | Admin APIs and dashboard |
| Screening creation | Implemented | Admin form and API |
| Booking/user oversight | Implemented | Admin tables |
| Movie reviews | Implemented | API and relational table |
| Live card/UPI payment | Not included | Payment must not be represented as live |
| QR ticket validation | Not included | Future enhancement |
| Coupon engine | Not included | Future enhancement |
| Watchlist UI | Not included | Future enhancement |
| Email/SMS notifications | Not included | Requires external provider |
| Production cloud hosting | Not configured | Requires hosting/database accounts and secrets |

The project is intentionally transparent about what is and is not implemented. For a college demonstration, focus on the working customer booking lifecycle, admin catalogue/screening workflow and DBMS design.
