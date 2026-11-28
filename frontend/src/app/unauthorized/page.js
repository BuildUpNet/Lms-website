import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f8fc] px-4">
      <section className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8102E]">Access restricted</p>
        <h1 className="mt-2 text-2xl font-extrabold text-[#1a1a2e]">You don&apos;t have access to this section</h1>
        <p className="mt-2 text-sm text-gray-500">If you need access, please contact your administrator.</p>
        <Link href="/" className="mt-6 inline-flex rounded-xl bg-[#1a1a2e] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#292944]">Return to home</Link>
      </section>
    </main>
  );
}
