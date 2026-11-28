"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  MapPin,
  Monitor,
  RefreshCw,
  Wifi,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const subjectStyles = {
  Mathematics: "from-blue-500 to-indigo-600",
  Physics: "from-violet-500 to-purple-600",
  Chemistry: "from-emerald-500 to-teal-600",
  Biology: "from-green-500 to-lime-600",
  English: "from-orange-500 to-amber-600",
  Accounting: "from-cyan-500 to-blue-600",
  ICT: "from-slate-600 to-slate-800",
};

function formatFee(amount) {
  return new Intl.NumberFormat("en-BD").format(amount);
}

function TuitionCard({ tuition }) {
  const gradient =
    subjectStyles[tuition.subject] || "from-[#263B5C] to-[#527D21]";

  return (
    <article className="group overflow-hidden rounded-3xl border border-border bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-[0_20px_50px_rgba(16,24,43,0.10)]">
      {/* Card Banner */}
      <div className="relative h-48 overflow-hidden bg-[#F0F3EB]">
        {tuition.bannerImage ? (
          <img
            src={tuition.bannerImage}
            alt={tuition.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`relative flex h-full items-center justify-center overflow-hidden bg-gradient-to-br ${gradient}`}
          >
            <div className="absolute -right-8 -top-12 size-44 rounded-full border-[25px] border-white/10" />
            <div className="absolute -bottom-16 -left-10 size-48 rounded-full border-[30px] border-white/10" />

            <div className="relative flex size-20 items-center justify-center rounded-3xl border border-white/20 bg-white/15 text-white shadow-xl backdrop-blur-sm">
              <BookOpen size={36} strokeWidth={1.5} />
            </div>

            <span className="absolute bottom-5 left-6 text-xs font-bold uppercase tracking-[0.2em] text-white/70">
              {tuition.subject}
            </span>
          </div>
        )}

        <div className="absolute left-5 top-5 rounded-full border border-white/70 bg-white/95 px-3.5 py-1.5 text-xs font-bold text-brand shadow-sm">
          {tuition.mode}
        </div>

        <div className="absolute right-5 top-5 rounded-full bg-brand px-3.5 py-1.5 text-xs font-bold text-white shadow-sm">
          {tuition.classLevel}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#78A52D]">
            {tuition.subject}
          </span>

          <span className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted">
            {tuition.mode === "Online" ? (
              <Monitor size={14} />
            ) : (
              <MapPin size={14} />
            )}
            {tuition.mode}
          </span>
        </div>

        <h3 className="mt-3 line-clamp-2 min-h-[3.5rem] text-lg font-bold leading-7 text-brand transition-colors group-hover:text-[#78A52D]">
          {tuition.title}
        </h3>

        <div className="mt-4 flex min-h-5 items-center gap-2 text-sm text-secondary">
          <GraduationCap size={17} className="shrink-0 text-muted" />
          <span className="truncate">{tuition.tutorName}</span>
        </div>

        {tuition.mode === "Offline" && tuition.location && (
          <div className="mt-2 flex items-center gap-2 text-sm text-secondary">
            <MapPin size={15} className="shrink-0 text-muted" />
            <span className="truncate">{tuition.location}</span>
          </div>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              Monthly fee
            </p>
            <p className="mt-1 text-xl font-extrabold text-brand">
              ৳{formatFee(tuition.monthlyFee)}
              <span className="ml-1 text-xs font-medium text-muted">
                /month
              </span>
            </p>
          </div>

          <Link
            href={`/tuitions/${tuition._id}`}
            aria-label={`View details for ${tuition.title}`}
            className="flex size-11 items-center justify-center rounded-xl bg-[#F0F7E5] text-brand transition-all duration-300 group-hover:bg-accent group-hover:text-brand"
          >
            <ArrowUpRight size={20} />
          </Link>
        </div>

        <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-xs font-medium text-muted">
          <CalendarDays size={14} />
          {tuition.daysPerWeek} days per week
          <span className="ml-auto flex items-center gap-1 text-success">
            <span className="size-1.5 rounded-full bg-success" />
            Available
          </span>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedTuitions() {
  const [tuitions, setTuitions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchTuitions(signal) {
    try {
      setLoading(true);
      setError("");

      if (!API_URL) {
        throw new Error("API URL is not configured.");
      }

      const response = await fetch(`${API_URL}/api/tuitions?page=1&limit=6`, {
        signal,
      });

      if (!response.ok) {
        throw new Error("Unable to load tuition listings.");
      }

      const result = await response.json();

      if (!result.success || !Array.isArray(result.data)) {
        throw new Error("Invalid response received from the server.");
      }

      setTuitions(result.data);
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message || "Something went wrong.");
      }
    } finally {
      if (!signal.aborted) {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    const controller = new AbortController();

    fetchTuitions(controller.signal);

    return () => controller.abort();
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#F7F8F4] py-20 md:py-28">
      <div className="pointer-events-none absolute -right-32 top-20 size-80 rounded-full bg-accent/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE8C7] bg-[#F0F7E5] px-4 py-2 text-xs font-bold text-[#527D21]">
              <BookOpen size={14} />
              Explore opportunities
            </div>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-brand sm:text-4xl lg:text-5xl">
              Find your next
              <span className="text-[#83B52F]"> learning opportunity.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-secondary sm:text-base">
              Explore available tuition opportunities and find the right
              learning support for your academic journey.
            </p>
          </div>

          <Link
            href="/tuitions"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-brand transition-colors hover:text-[#83B52F]"
          >
            Explore all tuitions
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-3xl border border-border bg-white"
              >
                <div className="h-48 animate-pulse bg-[#E9EDE4]" />
                <div className="space-y-4 p-6">
                  <div className="h-3 w-24 animate-pulse rounded bg-[#E9EDE4]" />
                  <div className="h-5 w-4/5 animate-pulse rounded bg-[#E9EDE4]" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-[#E9EDE4]" />
                  <div className="h-10 animate-pulse rounded bg-[#E9EDE4]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="mt-12 rounded-3xl border border-red-100 bg-white px-6 py-14 text-center">
            <p className="font-semibold text-brand">
              We couldn't load tuition opportunities.
            </p>
            <p className="mt-2 text-sm text-secondary">{error}</p>
            <button
              type="button"
              onClick={() => {
                const controller = new AbortController();
                fetchTuitions(controller.signal);
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-light"
            >
              <RefreshCw size={15} />
              Try again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && tuitions.length === 0 && (
          <div className="mt-12 rounded-3xl border border-border bg-white px-6 py-14 text-center">
            <BookOpen size={34} className="mx-auto text-muted" />
            <h3 className="mt-4 text-lg font-bold text-brand">
              No tuition opportunities yet
            </h3>
            <p className="mt-2 text-sm text-secondary">
              New opportunities will appear here when they become available.
            </p>
          </div>
        )}

        {/* Tuition Grid */}
        {!loading && !error && tuitions.length > 0 && (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tuitions.map((tuition) => (
              <TuitionCard key={tuition._id} tuition={tuition} />
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        {!loading && !error && tuitions.length > 0 && (
          <div className="mt-12 flex justify-center">
            <Link
              href="/tuitions"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-7 py-4 text-sm font-bold !text-white shadow-lg shadow-brand/10 transition-all hover:-translate-y-0.5 hover:bg-brand-light"
            >
              Browse all opportunities
              <ArrowRight size={17} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
