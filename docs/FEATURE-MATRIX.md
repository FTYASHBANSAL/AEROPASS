# AeroPass Feature Matrix

This table describes what is available in the current repository. "Dashboard" means an administrator can use the visible form or table at `/admin`. "API only" means the protected endpoint exists, but there is no dedicated control for it on the dashboard.

| Feature | Availability | Where it is available |
|---|---|---|
| Responsive movie catalogue | Implemented | Customer website |
| Search and genre filter | Implemented | Customer website |
| Customer registration and login | Implemented | Customer website and authentication API |
| Movie showtime listing | Implemented | Customer website and shows API |
| Theatre and screen details | Implemented | Show data returned by API |
| Seat map and occupied seats | Implemented | Customer booking flow |
| Booking reference and history | Implemented | Customer booking flow |
| Booking cancellation | Implemented | Customer booking flow |
| Movie reviews | API implemented | Reviews API; review form is not part of the current UI |
| Admin login protection | Implemented | Session role check on admin APIs |
| Admin dashboard and summary metrics | Implemented | `/admin` |
| Add and archive movies | Implemented | Admin dashboard |
| Edit movie details | API only | `PUT /api/admin/movies/:id` |
| Create screenings | Implemented | Admin dashboard |
| View bookings and registered accounts | Implemented | Admin dashboard |
| Add theatre locations | API only | `POST /api/admin/theatres` |
| Live card or UPI payment | Not part of this build | Booking confirmation is a demo record; no money is collected |
| QR ticket validation | Not part of this build | Possible future enhancement |
| Coupon engine | Not part of this build | Possible future enhancement |
| Email or SMS notifications | Not part of this build | Requires an external provider |
| Production cloud hosting | Not configured | Requires hosting, database and secret configuration |

The admin dashboard should be demonstrated using the controls that are visibly present. The API-only operations can be tested with an API client and an administrator session. Do not present planned or API-only functionality as a dashboard feature.
