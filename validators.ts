import nodemailer from "nodemailer";

export async function sendAdminBookingRequestEmail(input: {
  guestName: string;
  guestEmail: string;
  guestPhone?: string | null;
  apartmentName: string;
  apartmentCode: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  specialRequests?: string | null;
  requestId: string;
}) {
  const host = process.env.SMTP_HOST;
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL;
  const from = process.env.SMTP_FROM || "K Challenge Booking <no-reply@kchallenge.local>";

  if (!host || !adminEmail) {
    console.log("Email not sent. Configure SMTP_HOST and ADMIN_NOTIFICATION_EMAIL.");
    console.log(input);
    return { skipped: true };
  }

  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT || 587) === 465,
    auth: process.env.SMTP_USER
      ? {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        }
      : undefined
  });

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  await transporter.sendMail({
    from,
    to: adminEmail,
    subject: `New Booking Request – ${input.guestName} – ${input.checkIn} to ${input.checkOut}`,
    text: `
A new booking request has been submitted.

Guest: ${input.guestName}
Email: ${input.guestEmail}
Phone: ${input.guestPhone || "-"}
Apartment: ${input.apartmentCode} - ${input.apartmentName}
Check-in: ${input.checkIn}
Check-out: ${input.checkOut}
Guests: ${input.guests}
Special requests: ${input.specialRequests || "-"}

Open request:
${appUrl}/admin/requests/${input.requestId}
`
  });

  return { skipped: false };
}
