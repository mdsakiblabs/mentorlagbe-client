"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Clock3,
  GraduationCap,
  RefreshCw,
  Search,
  Wallet,
} from "lucide-react";

function formatDate(date) {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "Date unavailable";

  return parsedDate.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatFee(fee) {
  if (fee === undefined || fee === null || fee === "") {
    return "Not specified";
  }

  return `৳${Number(fee).toLocaleString("en-BD")}/month`;
}

export default function StudentLearningPage() {
  const { data: session, isPending } = authClient.useSession();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchLearning = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const tokenResponse = await authClient.token();
      const token = tokenResponse?.data?.token;

      if (tokenResponse?.error || !token) {
        throw new Error("Unable to authenticate your request.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/applications/my-applications`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          credentials: "include",
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load your learning.");
      }

      const accepted = (Array.isArray(result.data) ? result.data : []).filter(
        (item) => item.status === "accepted",
      );

      setApplications(accepted);
    } catch (err) {
      console.error("My Learning fetch error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isPending || !session?.user) return;

    fetchLearning();
  }, [isPending, session?.user, fetchLearning]);

  const filteredApplications = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return applications;

    return applications.filter(
      (item) =>
        item.tuitionTitle?.toLowerCase().includes(query) ||
        item.subject?.toLowerCase().includes(query) ||
        item.tutorEmail?.toLowerCase().includes(query),
    );
  }, [applications, search]);

  return (
    <DashboardLayout role="student">
      <div className="space-y-7">
        {/* Page Heading */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#83A92C]">
              YOUR PROGRESS
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[#10182B] sm:text-3xl">
              My Learning
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Keep track of the tuitions where your application has been
              accepted.
            </p>
          </div>

          <Link
            href="/tuitions"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#C7F36B] px-5 py-3 text-sm font-bold text-[#10182B] transition hover:bg-[#b8e45b]"
          >
            Explore Tuitions
            <ArrowRight size={17} />
          </Link>
        </section>

        {/* Summary */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-gray-100 bg-white p-5">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <GraduationCap size={22} />
              </div>
              <span className="text-xs text-gray-400">Learning</span>
            </div>

            <p className="mt-5 text-sm font-medium text-gray-500">
              Accepted Tuitions
            </p>
            <h2 className="mt-1 text-3xl font-bold text-[#10182B]">
              {loading ? "..." : applications.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <BookOpen size={22} />
              </div>
              <span className="text-xs text-gray-400">Status</span>
            </div>

            <p className="mt-5 text-sm font-medium text-gray-500">
              Current Learning Status
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#10182B]">
              {loading
                ? "..."
                : applications.length > 0
                  ? "Active"
                  : "Not Started"}
            </h2>
          </div>
        </section>

        {/* Learning List */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#10182B]">
                Your Enrolled Tuitions
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Tuitions approved by their respective tutors.
              </p>
            </div>

            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search your learning..."
                className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#A6CE45] sm:w-64"
              />
            </div>
          </div>

          <div className="mt-6">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-16">
                <RefreshCw size={25} className="animate-spin text-[#83A92C]" />
                <p className="mt-3 text-sm text-gray-500">
                  Loading your learning...
                </p>
              </div>
            ) : error ? (
              <div className="rounded-xl border border-red-100 bg-red-50 px-5 py-10 text-center">
                <p className="text-sm font-medium text-red-600">{error}</p>
                <button
                  onClick={fetchLearning}
                  className="mt-4 rounded-lg bg-[#10182B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#26334d]"
                >
                  Try Again
                </button>
              </div>
            ) : filteredApplications.length === 0 ? (
              <div className="rounded-xl border border-dashed border-gray-200 bg-[#F7F8F4]/70 px-5 py-14 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
                  <BookOpen size={26} className="text-gray-400" />
                </div>

                <h3 className="mt-4 font-bold text-[#10182B]">
                  {applications.length === 0
                    ? "No active learning yet"
                    : "No matching tuitions"}
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
                  {applications.length === 0
                    ? "Once a tutor accepts your application, the tuition will appear here."
                    : "Try searching with a different tuition title, subject, or tutor email."}
                </p>

                {applications.length === 0 && (
                  <Link
                    href="/student/applications"
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#C7F36B] px-4 py-2.5 text-sm font-bold text-[#10182B] hover:bg-[#b8e45b]"
                  >
                    View Applications
                    <ArrowRight size={16} />
                  </Link>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                {filteredApplications.map((item) => (
                  <article
                    key={item._id}
                    className="rounded-xl border border-gray-100 p-5 transition hover:border-[#C7F36B]/70"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C7F36B]/20 text-[#668B1E]">
                          <BookOpen size={23} />
                        </div>

                        <div className="min-w-0">
                          <h3 className="break-words font-bold text-[#10182B]">
                            {item.tuitionTitle || "Untitled Tuition"}
                          </h3>
                          <p className="mt-1 text-sm text-gray-500">
                            {item.subject || "Subject unavailable"}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                        Accepted
                      </span>
                    </div>

                    <div className="mt-5 space-y-3 border-t border-gray-100 pt-4">
                      <div className="flex items-center gap-3 text-sm">
                        <GraduationCap
                          size={17}
                          className="shrink-0 text-gray-400"
                        />
                        <span className="text-gray-500">Tutor Email</span>
                        <span className="ml-auto break-all text-right font-medium text-gray-700">
                          {item.tutorEmail || "Not available"}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-sm">
                        <Wallet size={17} className="shrink-0 text-gray-400" />
                        <span className="text-gray-500">Monthly Fee</span>
                        <span className="ml-auto font-semibold text-[#10182B]">
                          {formatFee(item.monthlyFee)}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-sm">
                        <Clock3 size={17} className="shrink-0 text-gray-400" />
                        <span className="text-gray-500">
                          Preferred Schedule
                        </span>
                        <span className="ml-auto text-right font-medium text-gray-700">
                          {item.preferredSchedule || "Not specified"}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-sm">
                        <CalendarDays
                          size={17}
                          className="shrink-0 text-gray-400"
                        />
                        <span className="text-gray-500">Accepted On</span>
                        <span className="ml-auto font-medium text-gray-700">
                          {formatDate(item.updatedAt || item.appliedAt)}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
