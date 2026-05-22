# Public Booking Portal + Main Admin Portal

This project is designed as **one connected platform with two experiences**:

## 1. Public Booking Portal

URL example:

```txt
https://your-domain.com/booking
```

This is the page that team members, staff or authorised users can open online.

They can:

- View only apartments marked as `AVAILABLE`.
- View only apartments marked as `visibleSelfBooking = true`.
- Select an apartment.
- Enter check-in / check-out dates.
- Enter personal details.
- Submit a booking request.

When the request is submitted, it is saved directly into the same database used by the admin portal.

## 2. Main Admin Portal

URL example:

```txt
https://your-domain.com/admin
```

This is the private back-end area.

Only the admin can access it.

The admin can:

- Add apartments.
- Edit apartments.
- Hide/show apartments from the public booking portal.
- Import/export apartments.
- View booking requests.
- Approve or reject booking requests.
- Convert approved requests into confirmed bookings.

## How the two portals communicate

They are not separate systems.

They use the same database.

Flow:

```txt
Admin creates apartment
↓
Admin marks apartment as AVAILABLE and visible in self-booking
↓
Apartment appears in Public Booking Portal
↓
User selects apartment and submits booking request
↓
Request is saved in database
↓
Request appears automatically in Main Admin Portal > Requests Inbox
↓
Admin receives email notification, if SMTP is configured
↓
Admin approves or rejects the request
```

## Important logic

The public portal should never show:

- Internal notes.
- Owner/agency cost.
- Budget.
- Contracts.
- Invoices.
- Other guests.
- Back-end/admin information.

The public portal should only show user-safe fields.

## Booking status

A public booking submission creates a **booking request**, not a confirmed booking.

The apartment is only officially booked when the admin approves the request.

When approved:

- A confirmed booking is created.
- Apartment status can be updated.
- Request status becomes `APPROVED`.
- The request remains traceable in the admin inbox.

## Public URL

The public booking page is available at:

```txt
/booking
```

The main homepage `/` also works as a public booking entry point.

## Admin URL

The admin area is available at:

```txt
/login
/admin
```
