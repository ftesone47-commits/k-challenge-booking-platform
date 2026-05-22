import Link from "next/link";
import { Building2, CalendarDays, ClipboardList, FileSpreadsheet, Home, Inbox, LayoutDashboard, Settings, Upload } from "lucide-react";
import { destroySession, getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/apartments", label: "Apartments", icon: Building2 },
  { href: "/admin/apartments/new", label: "New Apartment", icon: Home },
  { href: "/admin/requests", label: "Requests Inbox", icon: Inbox },
  { href: "/admin/bookings", label: "Bookings", icon: ClipboardList },
  { href: "/admin/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/admin/allotment", label: "Allotment Grid", icon: FileSpreadsheet },
  { href: "/admin/import-export", label: "Import / Export", icon: Upload },
  { href: "/admin/settings", label: "Settings", icon: Settings }
];

async function logout() {
  "use server";
  await destroySession();
  redirect("/login");
}

export default async function AdminShell({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div>
            <h1 className="text-lg font-semibold">K Challenge Booking Platform</h1>
            <p className="text-xs text-slate-500">Admin Area · {session.email}</p>
          </div>
          <div className="flex items-center gap-2">
            <Link className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50" href="/">View Front-End</Link>
            <form action={logout}>
              <button className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700">Logout</button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-5 py-6 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">
          <p className="px-3 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Back-End Management</p>
          <nav className="space-y-1">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-100">
                <item.icon className="h-4 w-4" /> {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <main>{children}</main>
      </div>
    </div>
  );
}
