# Version 1.0.1

Fixed
- Names of exactly 50 letters can now be booked.

How it was tested
- 18 Jest tests and 3 Playwright tests pass. Load tested with 200 users.

Known issues
- Bookings are kept in memory and are lost when the server restarts.