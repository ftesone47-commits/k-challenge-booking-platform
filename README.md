# K Challenge Booking Platform

A real full-stack starter for the K Challenge accommodation booking platform.

## What is included

- Next.js front-end and back-end in one platform
- Admin login
- Admin dashboard
- Apartment CRUD
- New Apartment form
- Self-booking request front-end
- Booking Requests Inbox
- Approve / reject booking requests
- Booking creation when a request is approved
- Excel import for apartments
- Excel export for apartments
- Prisma database schema
- Audit log structure
- Email notification structure with Nodemailer
- Empty database by default

## Quick start

```bash
npm install
cp .env.example .env
npm run prisma:migrate
npm run seed
npm run dev
```

Open:

- Public self-booking: http://localhost:3000
- Admin login: http://localhost:3000/login
- Admin dashboard: http://localhost:3000/admin

Default admin is taken from `.env`:

```env
ADMIN_EMAIL="admin@kchallenge.local"
ADMIN_PASSWORD="ChangeMe123!"
```

## Important

The platform starts empty. The only seeded record is the admin user.

No demo apartments, bookings, requests, allotment, budget or fake data are created.

## Excel import apartment columns

Recommended columns:

- code
- name
- address
- area
- zone
- type
- bedrooms
- bathrooms
- bedSpaces
- maxOccupancy
- ownerAgency
- contactPerson
- contactEmail
- contactPhone
- monthlyCost
- nightlyCost
- securityDeposit
- cleaningCost
- utilitiesCost
- agencyCommission
- wifiIncluded
- parkingIncluded
- cleaningIncluded
- contractStart
- contractEnd
- status
- visibleSelfBooking
- internalNotes
- userNotes
- mapsLink

## Next production steps

1. Replace SQLite with PostgreSQL for production.
2. Deploy on Vercel/Render/Railway.
3. Configure SMTP credentials.
4. Add cloud storage for documents/photos.
5. Add advanced calendar and allotment grid interactions.
6. Add role management UI.


## Connected demo portals

The project now includes a clear connected public booking portal:

- Public booking page: http://localhost:3000/booking
- Main admin portal: http://localhost:3000/admin
- Admin login: http://localhost:3000/login

The public booking portal and the admin portal use the same database.

When an admin creates an apartment and sets:

- `status = AVAILABLE`
- `visibleSelfBooking = true`

the apartment appears in the public booking portal.

When a user submits a request from `/booking`, it is automatically saved in the main database and appears in:

```txt
/admin/requests
```

The request can then be approved or rejected by the admin.


## Latest connected flow

Use these pages:

```txt
/booking
```

Public portal where users see available apartments and submit requests.

```txt
/admin
```

Main admin portal.

```txt
/admin/requests
```

Inbox where booking requests arrive automatically.

```txt
/admin/apartments/new
```

Create apartments that can later appear in the public portal.

For an apartment to appear in `/booking`, it must be:

```txt
status = AVAILABLE
visibleSelfBooking = true
```
