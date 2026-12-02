| ID | Check | Steps | Expected | Result |
|---|---|---|---|---|
| TC-01 | Valid booking | Name "Akhila", future date, click Book | "Booked!" and it shows in the list | | Pass
| TC-02 | Empty name | Leave name empty, future date, Book | "Name is required" | | Pass
| TC-03 | Past date | Name, yesterday's date, Book | "Date must be in the future" | | Pass
| TC-04 | 50 letters | 50 letters, future date | Booked | | Pass
| TC-05 | 51 letters | 51 letters, future date | Error about 50 characters | | Pass
| TC-06 | Double booking | Book a time, then book the same time again | "That time is already booked" | | Pass
| TC-07 | Cancel | Click Cancel | The booking disappears | | Pass
| TC-08 | Script in name | Name `<script>alert(1)</script>` | Shown as plain text, no popup | | Pass
| TC-09 | Refresh page | Book, then press F5 | Booking is still in the list | | Pass
| TC-10 | Restart the app | Book, stop the app (Ctrl + C), run npm start, reload | Bookings are gone. Note it as a known limitation (data is kept in memory only) | | Pass