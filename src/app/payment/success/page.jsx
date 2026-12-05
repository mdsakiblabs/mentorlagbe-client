import Link from "next/link";
import { CheckCircle2, Clock3, ArrowRight } from "lucide-react";

export default function PaymentSuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F8F4] px-5 py-12">
      <section className="w-full max-w-lg rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-xl shadow-[#10182B]/5 sm:p-10">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#C7F36B]/20">
          <CheckCircle2 size={42} className="text-[#718F2E]" />
        </div>

        <span className="mt-6 inline-flex rounded-full bg-[#C7F36B]/15 px-4 py-1.5 text-xs font-bold tracking-wider text-[#718F2E]">
          PAYMENT SUCCESSFUL
        </span>

        <h1 className="mt-5 text-2xl font-extrabold text-[#10182B] sm:text-3xl">
          Thank You for Upgrading!
        </h1>

        <p className="mt-3 text-sm leading-7 text-gray-500">
          Your payment has been submitted successfully. We're activating your
          MentorLagbe Pro membership.
        </p>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4 text-left">
          <Clock3 size={20} className="mt-0.5 shrink-0 text-amber-600" />
          <p className="text-xs leading-6 text-amber-800">
            Your Pro status will update after our payment verification webhook
            confirms the transaction. If your dashboard still shows Free, wait a
            moment and refresh it.
          </p>
        </div>

        <Link
          href="/"
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#10182B] px-5 py-3.5 text-sm font-bold !text-white transition hover:bg-[#1D2B49]"
        >
          Continue to MentorLagbe
          <ArrowRight size={17} />
        </Link>

        <p className="mt-5 text-xs text-gray-400">
          Thank you for choosing MentorLagbe.
        </p>
      </section>
    </main>
  );
}
