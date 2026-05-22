# Connected Demo Implementation Notes

This version now supports the desired flow:

## Public booking demo page

```txt
/booking
```

Users can see available apartments and submit booking requests.

## Main portal/admin page

```txt
/admin
```

The admin can create apartments, manage them and review requests.

## Automatic transfer

When a user submits a request from `/booking`, the data is saved in the same database and appears automatically in:

```txt
/admin/requests
```

Each request also has a detail page:

```txt
/admin/requests/[requestId]
```

## Visibility rules

An apartment appears in the public portal only if:

```txt
status = AVAILABLE
visibleSelfBooking = true
```

## Availability check

The platform now checks whether an apartment already has an overlapping confirmed booking or pending request before accepting a new public booking request.

This prevents multiple users from requesting the same apartment for the same dates.

## Confirmation page

After submission, the user is redirected to:

```txt
/booking/confirmation
```

## Email notifications

Email notifications are sent if SMTP is configured.

Without SMTP, the request is still saved in the database and visible in the admin portal.
