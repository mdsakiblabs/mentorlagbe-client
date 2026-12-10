"use client";

import { useState } from "react";
import { Crown, CheckCircle2, ArrowRight, LoaderCircle } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function UpgradePlanCard({ role, currentPlan = "free" }) {
  const [loading, setLoading] = useState(false);

  const isPro = currentPlan?.toLowerCase() === "pro";
  const price = role === "student" ? 10 : 15;

  const handleUpgrade = async () => {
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
    <section className="relative overflow-hidden rounded-2xl border border-[#C7F36B]/40 bg-[#10182B] p-6 text-white">
      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#C7F36B]/10 blur-3xl" />

      <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C7F36B]/20 bg-[#C7F36B]/10 px-3 py-1.5 text-xs font-bold text-[#C7F36B]">
            <Crown size={14} />
            MENTORLAGBE PRO
          </div>

          <h2 className="mt-4 text-[#C7F36B] text-xl font-bold sm:text-2xl">
            {isPro ? "You're a Pro Member!" : "Take Your Experience Further"}
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-400">
            {isPro
              ? "Your account is already upgraded. Enjoy your Pro membership."
              : "Unlock the Pro experience and get more out of your MentorLagbe account."}
          </p>
        </div>

        <div className="relative z-10 shrink-0">
          {isPro ? (
            <div className="inline-flex items-center gap-2 rounded-xl bg-[#C7F36B] px-5 py-3 text-sm font-bold text-[#10182B]">
              <CheckCircle2 size={18} />
              Pro Active
            </div>
          ) : (
            <button
              type="button"
              onClick={handleUpgrade}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C7F36B] px-5 py-3 text-sm font-bold text-[#10182B] transition hover:bg-[#b8e45b] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <LoaderCircle size={17} className="animate-spin" />
                  Redirecting...
                </>
              ) : (
                <>
                  Upgrade to Pro — ${price}
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {!isPro && (
        <p className="relative z-10 mt-4 text-xs text-gray-400">
          One-time payment · Secure checkout powered by Stripe
        </p>
      )}
    </section>
  );
}
