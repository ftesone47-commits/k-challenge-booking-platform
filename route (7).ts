import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui";
import { Building2, Inbox, Users, ClipboardList } from "lucide-react";

function Stat({ label, value, icon: Icon }: any) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-1 text-3xl font-semibold">{value}</p>
        </div>
        <div className="rounded-2xl bg-slate-100 p-3"><Icon className="h-5 w-5" /></div>
      </div>
    </Card>
  );
}

export default async function AdminDashboard() {
  const [apartments, available, requests, bookings] = await Promise.all([
    prisma.apartment.count(),
    prisma.apartment.count({ where: { status: "AVAILABLE" } }),
    prisma.bookingRequest.count({ where: { status: { in: ["SUBMITTED", "PENDING_REVIEW"] } } }),
    prisma.booking.count()
  ]);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold">Admin Dashboard</h2>
        <p className="text-sm text-slate-500">The platform starts empty. All values come from the database.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Stat label="Total Apartments" value={apartments} icon={Building2} />
        <Stat label="Available Apartments" value={available} icon={Users} />
        <Stat label="Pending Requests" value={requests} icon={Inbox} />
        <Stat label="Confirmed Bookings" value={bookings} icon={ClipboardList} />
      </div>
      {apartments === 0 && requests === 0 && (
        <Card className="p-8 text-center">
          <h3 className="text-lg font-semibold">Empty platform ready</h3>
          <p className="mt-2 text-sm text-slate-500">No apartments, bookings, requests, allotment data or budget items have been added yet.</p>
        </Card>
      )}
    </div>
  );
}
