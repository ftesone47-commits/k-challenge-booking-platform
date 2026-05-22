import { prisma } from "@/lib/prisma";
import { Button, Card, Field, Input, Select, Textarea } from "@/components/ui";
import { redirect } from "next/navigation";
import { isApartmentAvailable, nightsBetween } from "@/lib/availability";

async function submitRequest(formData: FormData) {
  "use server";

  const apartmentId = String(formData.get("apartmentId") || "");
  const checkIn = new Date(String(formData.get("checkIn")));
  const checkOut = new Date(String(formData.get("checkOut")));

  if (!apartmentId) throw new Error("Apartment is required.");
  if (checkIn >= checkOut) throw new Error("Check-out date must be after check-in date.");
  if (formData.get("privacyConsent") !== "on") throw new Error("Privacy consent is required.");

  const available = await isApartmentAvailable(apartmentId, checkIn, checkOut);
  if (!available) throw new Error("This apartment is no longer available for the selected period.");

  const created = await prisma.bookingRequest.create({
    data: {
      firstName: String(formData.get("firstName") || ""),
      lastName: String(formData.get("lastName") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      roleDepartment: String(formData.get("roleDepartment") || ""),
      teamCompany: String(formData.get("teamCompany") || "K Challenge"),
      guests: Number(formData.get("guests") || 1),
      apartmentId,
      checkIn,
      checkOut,
      arrivalTime: String(formData.get("arrivalTime") || ""),
      departureTime: String(formData.get("departureTime") || ""),
      specialRequests: String(formData.get("specialRequests") || ""),
      privacyConsent: true,
      status: "SUBMITTED"
    },
    include: { apartment: true }
  });

  const { sendAdminBookingRequestEmail } = await import("@/lib/email");
  await sendAdminBookingRequestEmail({
    guestName: `${created.firstName} ${created.lastName}`,
    guestEmail: created.email,
    guestPhone: created.phone,
    apartmentName: created.apartment.name,
    apartmentCode: created.apartment.code,
    checkIn: created.checkIn.toISOString().slice(0, 10),
    checkOut: created.checkOut.toISOString().slice(0, 10),
    guests: created.guests,
    specialRequests: created.specialRequests,
    requestId: created.id
  });

  redirect(`/booking/confirmation?request=${created.id}`);
}

export default async function PublicBookingPortal() {
  const apartments = await prisma.apartment.findMany({
    where: {
      visibleSelfBooking: true,
      status: "AVAILABLE"
    },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div>
            <h1 className="text-lg font-semibold">K Challenge Accommodation Portal</h1>
            <p className="text-xs text-slate-500">Public booking request page connected to the main portal</p>
          </div>
          <a className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50" href="/login">Admin Login</a>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8">
        <div className="mb-8 rounded-3xl bg-slate-900 p-8 text-white">
          <p className="text-sm text-slate-300">Connected Public Portal</p>
          <h2 className="mt-2 text-3xl font-semibold">Choose an available apartment</h2>
          <p className="mt-3 max-w-2xl text-slate-300">
            Requests submitted here are automatically transferred to the main admin portal and shown in the Booking Requests Inbox.
          </p>
        </div>

        {apartments.length === 0 ? (
          <Card className="p-8 text-center">
            <h3 className="text-lg font-semibold">No apartments available yet</h3>
            <p className="mt-2 text-sm text-slate-500">
              Apartments will appear here only when the admin creates them, marks them as AVAILABLE and enables visibility in the self-booking area.
            </p>
          </Card>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
            <div className="grid gap-4 md:grid-cols-2">
              {apartments.map((apt) => (
                <Card key={apt.id} className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{apt.code}</p>
                      <h3 className="mt-1 text-lg font-semibold">{apt.name}</h3>
                      <p className="text-sm text-slate-500">{apt.area} · {apt.type || "Apartment"}</p>
                    </div>
                    <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-700">Available</span>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
                    <div className="rounded-xl bg-slate-50 p-3"><b>{apt.bedrooms || "—"}</b><br />Bedrooms</div>
                    <div className="rounded-xl bg-slate-50 p-3"><b>{apt.bathrooms || "—"}</b><br />Baths</div>
                    <div className="rounded-xl bg-slate-50 p-3"><b>{apt.bedSpaces || "—"}</b><br />Beds</div>
                  </div>
                  {apt.userNotes && <p className="mt-3 text-sm text-slate-500">{apt.userNotes}</p>}
                </Card>
              ))}
            </div>

            <Card className="h-fit p-5">
              <h3 className="text-lg font-semibold">Booking Request Form</h3>
              <p className="mt-1 text-sm text-slate-500">This creates a request inside the main admin portal.</p>
              <form action={submitRequest} className="mt-4 space-y-4">
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <Field label="First Name *"><Input name="firstName" required /></Field>
                  <Field label="Last Name *"><Input name="lastName" required /></Field>
                  <Field label="Email *"><Input type="email" name="email" required /></Field>
                  <Field label="Phone"><Input name="phone" /></Field>
                  <Field label="Role / Department"><Input name="roleDepartment" /></Field>
                  <Field label="Team / Company"><Input name="teamCompany" defaultValue="K Challenge" /></Field>
                  <Field label="Guests"><Input type="number" name="guests" defaultValue="1" min="1" /></Field>
                  <Field label="Check-in *"><Input type="date" name="checkIn" required /></Field>
                  <Field label="Check-out *"><Input type="date" name="checkOut" required /></Field>
                  <Field label="Arrival Time"><Input type="time" name="arrivalTime" /></Field>
                </div>
                <Field label="Selected Apartment *">
                  <Select name="apartmentId" required>
                    <option value="">Select apartment</option>
                    {apartments.map((apt) => <option key={apt.id} value={apt.id}>{apt.code} · {apt.name}</option>)}
                  </Select>
                </Field>
                <Field label="Special Requests"><Textarea name="specialRequests" /></Field>
                <label className="flex items-start gap-2 text-sm text-slate-600">
                  <input type="checkbox" name="privacyConsent" required /> I accept privacy/data processing for this booking request.
                </label>
                <Button type="submit" className="w-full">Submit Booking Request</Button>
              </form>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
