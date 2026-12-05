import Link from "next/link";
import { XCircle, ArrowLeft, ShieldCheck } from "lucide-react";

export default function PaymentCancelPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F8F4] px-5 py-12">
      <section className="w-full max-w-lg rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-xl shadow-[#10182B]/5 sm:p-10">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
          <XCircle size={42} className="text-red-500" />
        </div>

        <span className="mt-6 inline-flex rounded-full bg-red-50 px-4 py-1.5 text-xs font-bold tracking-wider text-red-600">
          PAYMENT CANCELLED
        </span>

        <h1 className="mt-5 text-2xl font-extrabold text-[#10182B] sm:text-3xl">
          No Worries!
        </h1>

        <p className="mt-3 text-sm leading-7 text-gray-500">
          Your checkout was cancelled. No payment was completed, and your
          current membership plan remains unchanged.
        </p>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-left">
          <ShieldCheck size={20} className="mt-0.5 shrink-0 text-blue-600" />
          <p className="text-xs leading-6 text-blue-800">
            Your account is safe. You can return to your dashboard and upgrade
            whenever you're ready.
          </p>
        </div>

        <Link
          href="/"
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#10182B] px-5 py-3.5 text-sm font-bold !text-white transition hover:bg-[#1D2B49]"
        >
          <ArrowLeft size={17} />
          Back to MentorLagbe
        </Link>

        <p className="mt-5 text-xs text-gray-400">
          We're always here when you're ready.
        </p>
      </section>
    </main>
  );
}
