"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Crown,
  GraduationCap,
  Users,
  Zap,
  ShieldCheck,
  CircleHelp,
  Sparkles,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const freeFeatures = [
  "Access to tuition marketplace",
  "Basic profile creation",
  "Standard platform access",
  "Limited tuition posting (Tutors)",
  "Standard application access",
];

const proFeatures = [
  "Everything included in Free",
  "Priority profile visibility",
  "Enhanced platform experience",
  "More opportunities to grow",
  "Premium membership badge",
  "Priority access to Pro features",
];

const comparisons = [
  ["Tuition marketplace access", true, true],
  ["Profile creation", true, true],
  ["Standard platform features", true, true],
  ["Priority profile visibility", false, true],
  ["Premium membership badge", false, true],
  ["Enhanced experience", false, true],
];

const faqs = [
  {
    question: "What is MentorLagbe Pro?",
    answer:
      "MentorLagbe Pro is a premium membership designed to provide an enhanced experience and additional benefits on the platform.",
  },
  {
    question: "Is the Pro payment recurring?",
    answer:
      "No. Pro membership currently requires a one-time payment. You will not be charged automatically every month.",
  },
  {
    question: "Can both students and tutors upgrade?",
    answer:
      "Yes. Both students and tutors can upgrade to Pro. The pricing is different for each role.",
  },
  {
    question: "What happens after payment?",
    answer:
      "After successful Stripe checkout and payment verification, your account will be upgraded to Pro.",
  },
  {
    question: "Can I use MentorLagbe without Pro?",
    answer:
      "Absolutely. The Free plan allows you to use the standard platform features without making any payment.",
  },
];

export default function PricingPage() {
  const [role, setRole] = useState(null);
  const [currentPlan, setCurrentPlan] = useState("free");
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    let active = true;

    const getUser = async () => {
      try {
        const response = await authClient.getSession();
        const user = response?.data?.user;

        if (!active || !user) return;

        setRole(user.role || null);
        setCurrentPlan(user.plan || "free");
      } catch {
        if (active) {
          setRole(null);
          setCurrentPlan("free");
        }
      }
    };

    getUser();

    return () => {
      active = false;
    };
  }, []);

  const price = role === "tutor" ? 15 : 10;
  const isPro = currentPlan?.toLowerCase() === "pro";
  const canUpgrade = role === "student" || role === "tutor";

  const handleUpgrade = async () => {
    if (!role) {
      window.location.assign("/login");
      return;
    }

    if (!canUpgrade || isPro) return;

    try {
      setLoading(true);

      const tokenResponse = await authClient.token();
      const token = tokenResponse?.data?.token;

      if (tokenResponse?.error || !token) {
        throw new Error("Please log in again to continue.");
      }

      const response = await fetch(
        `${API_URL}/api/payments/create-checkout-session`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          credentials: "include",
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to start checkout.");
      }

      if (!result.checkoutUrl) {
        throw new Error("Stripe checkout URL was not received.");
      }

      window.location.assign(result.checkoutUrl);
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F8F4] text-[#10182B]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#10182B] px-5 py-20 text-white sm:py-24">
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#C7F36B]/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#C7F36B]/25 bg-[#C7F36B]/10 px-4 py-2 text-xs font-bold tracking-widest text-[#C7F36B]">
            <Sparkles size={14} />
            SIMPLE & TRANSPARENT PRICING
          </div>

          <h1 className="mt-7 text-4xl font-black tracking-tight sm:text-5xl !text-white md:text-6xl">
            Invest in Your
            <span className="block text-[#C7F36B]">Learning Journey.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
            Start for free and upgrade when you're ready. Choose the membership
            that helps you get more out of MentorLagbe.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-sm text-gray-300">
            <span className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-[#C7F36B]" />
              Secure Stripe Checkout
            </span>
            <span className="flex items-center gap-2">
              <Check size={17} className="text-[#C7F36B]" />
              One-time payment
            </span>
          </div>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="relative mx-auto -mt-8 max-w-6xl px-5 pb-20">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Free */}
          <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm sm:p-9">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-100 text-[#10182B]">
                <GraduationCap size={24} />
              </div>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold text-gray-500">
                GET STARTED
              </span>
            </div>

            <h2 className="mt-7 text-2xl font-extrabold">Free</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Everything you need to get started with MentorLagbe.
            </p>

            <div className="mt-7 flex items-end gap-2">
              <span className="text-5xl font-black">$0</span>
              <span className="pb-2 text-sm text-gray-400">/ forever</span>
            </div>

            <Link
              href="/register"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3.5 text-sm font-bold transition hover:border-[#10182B] hover:bg-gray-50"
            >
              Get Started <ArrowRight size={17} />
            </Link>

            <div className="my-8 h-px bg-gray-100" />

            <p className="mb-5 text-xs font-bold uppercase tracking-widest text-gray-400">
              What's included
            </p>

            <ul className="space-y-4">
              {freeFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm text-gray-600"
                >
                  <Check
                    size={17}
                    className="mt-0.5 shrink-0 text-emerald-500"
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Pro */}
          <div className="relative overflow-hidden rounded-3xl border-2 border-[#C7F36B] bg-[#10182B] p-7 text-white shadow-xl shadow-[#10182B]/10 sm:p-9">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#C7F36B]/10 blur-3xl" />

            <div className="relative flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C7F36B]/15 text-[#C7F36B]">
                <Crown size={24} />
              </div>
              <span className="rounded-full bg-[#C7F36B] px-3 py-1 text-xs font-black text-[#10182B]">
                RECOMMENDED
              </span>
            </div>

            <h2 className="relative mt-7 text-2xl font-extrabold !text-white">
              MentorLagbe Pro
            </h2>
            <p className="relative mt-2 text-sm leading-6 text-gray-300">
              Take your experience further with premium membership.
            </p>

            <div className="relative mt-7 flex items-end gap-2">
              <span className="text-5xl font-black">${price}</span>
              <span className="pb-2 text-sm text-gray-400">/ one-time</span>
            </div>

            <p className="relative mt-2 text-xs text-gray-400">
              {role === "tutor"
                ? "Tutor membership pricing"
                : role === "student"
                  ? "Student membership pricing"
                  : "Student pricing shown. Log in to see your applicable plan."}
            </p>

            <button
              type="button"
              onClick={handleUpgrade}
              disabled={loading || isPro || (role !== null && !canUpgrade)}
              className="relative mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C7F36B] px-5 py-3.5 text-sm font-extrabold text-[#10182B] transition hover:bg-[#b8e45b] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPro ? (
                <>
                  <Check size={18} /> You're Already Pro
                </>
              ) : loading ? (
                "Redirecting to Checkout..."
              ) : role === "admin" ? (
                "Pro Not Available for Admin"
              ) : !role ? (
                <>
                  Login to Upgrade <ArrowRight size={17} />
                </>
              ) : (
                <>
                  Upgrade to Pro <ArrowRight size={17} />
                </>
              )}
            </button>

            <p className="relative mt-4 text-center text-xs text-gray-400">
              Secure checkout powered by Stripe · One-time payment
            </p>

            <div className="relative my-8 h-px bg-white/10" />

            <p className="relative mb-5 text-xs font-bold uppercase tracking-widest text-[#C7F36B]">
              Everything in Free, plus
            </p>

            <ul className="relative space-y-4">
              {proFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm text-gray-200"
                >
                  <Check size={17} className="mt-0.5 shrink-0 text-[#C7F36B]" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="border-y border-gray-200 bg-white px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#819C43]">
              Compare Plans
            </span>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Find Your Perfect Fit
            </h2>
            <p className="mt-4 text-sm leading-6 text-gray-500">
              See what each membership brings to your learning experience.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-gray-200">
            <div className="grid grid-cols-[1fr_90px_90px] bg-[#10182B] px-4 py-5 text-xs font-bold text-white sm:grid-cols-[1fr_130px_130px] sm:px-7">
              <span>FEATURES</span>
              <span className="text-center">FREE</span>
              <span className="text-center text-[#C7F36B]">PRO</span>
            </div>

            {comparisons.map(([feature, free, pro]) => (
              <div
                key={feature}
                className="grid grid-cols-[1fr_90px_90px] items-center border-t border-gray-100 px-4 py-5 text-sm sm:grid-cols-[1fr_130px_130px] sm:px-7"
              >
                <span className="pr-2 font-medium text-gray-700">
                  {feature}
                </span>
                <span className="flex justify-center">
                  {free ? (
                    <Check size={19} className="text-emerald-500" />
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </span>
                <span className="flex justify-center">
                  {pro ? (
                    <Check size={19} className="text-[#819C43]" />
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C7F36B]/20 text-[#819C43]">
              <CircleHelp size={25} />
            </div>
            <h2 className="mt-5 text-3xl font-black sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-sm text-gray-500">
              Everything you need to know about our pricing.
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-bold transition hover:bg-gray-50 sm:p-6"
                >
                  {faq.question}
                  <span className="text-xl text-[#819C43]">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>

                {openFaq === index && (
                  <div className="border-t border-gray-100 px-5 py-5 text-sm leading-7 text-gray-500 sm:px-6">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-5 pb-20">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#10182B] px-6 py-14 text-center text-white sm:px-12">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#C7F36B]/10 blur-3xl" />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C7F36B]/15 text-[#C7F36B]">
              <Zap size={27} />
            </div>

            <h2 className="mt-6 text-3xl font-black sm:text-4xl !text-white">
              Ready to Level Up?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-300">
              Join MentorLagbe and make your next step towards better learning
              opportunities.
            </p>

            <Link
              href="/register"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#C7F36B] px-7 py-3.5 text-sm font-extrabold !text-gray-900 transition hover:bg-[#b8e45b]"
            >
              Join MentorLagbe <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
