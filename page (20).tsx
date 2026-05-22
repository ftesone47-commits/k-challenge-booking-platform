import Link from "next/link";
import { Card } from "@/components/ui";
import { CheckCircle2 } from "lucide-react";

export default function BookingConfirmationPage({
  searchParams
}: {
  searchParams: { request?: string };
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-5">
      <Card className="max-w-xl p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100">
          <CheckCircle2 className="h-8 w-8 text-green-700" />
        </div>
        <h1 className="mt-5 text-2xl font-semibold">Booking request submitted</h1>
        <p className="mt-3 text-sm text-slate-500">
          Your request has been sent to the K Challenge accommodation team. It is not confirmed yet and will be reviewed by the admin.
        </p>
        {searchParams.request && (
          <p className="mt-4 rounded-xl bg-slate-100 p-3 text-xs text-slate-600">
            Request reference: {searchParams.request}
          </p>
        )}
        <Link href="/booking" className="mt-6 inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700">
          Back to booking portal
        </Link>
      </Card>
    </div>
  );
}
