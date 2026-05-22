import { createSession, getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Button, Card, Field, Input } from "@/components/ui";

async function login(formData: FormData) {
  "use server";
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  const user = await createSession(email, password);
  if (!user) redirect("/login?error=1");
  redirect("/admin");
}

export default async function LoginPage({ searchParams }: { searchParams: { error?: string } }) {
  const session = await getSession();
  if (session) redirect("/admin");

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-5">
      <Card className="w-full max-w-md p-6">
        <h1 className="text-2xl font-semibold">Admin Login</h1>
        <p className="mt-2 text-sm text-slate-500">Access the K Challenge back-end area.</p>
        {searchParams.error && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">Invalid credentials.</p>}
        <form action={login} className="mt-6 space-y-4">
          <Field label="Email"><Input name="email" type="email" required /></Field>
          <Field label="Password"><Input name="password" type="password" required /></Field>
          <Button type="submit" className="w-full">Login</Button>
        </form>
      </Card>
    </div>
  );
}
