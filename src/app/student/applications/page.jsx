"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import toast from "react-hot-toast";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  RefreshCw,
  Search,
  Trash2,
  XCircle,
} from "lucide-react";

const statusStyles = {
  pending: "bg-amber-50 text-amber-700",
  accepted: "bg-emerald-50 text-emerald-700",
  rejected: "bg-red-50 text-red-700",
};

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

export default function StudentApplicationsPage() {
  const { data: session, isPending } = authClient.useSession();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [cancellingId, setCancellingId] = useState(null);

  const fetchApplications = useCallback(async () => {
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
        throw new Error(result.message || "Failed to load applications.");
      }

      setApplications(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      console.error("Applications fetch error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isPending || !session?.user) return;

    fetchApplications();
  }, [isPending, session?.user, fetchApplications]);

  const stats = useMemo(() => {
    return {
      total: applications.length,
      pending: applications.filter((item) => item.status === "pending").length,
      accepted: applications.filter((item) => item.status === "accepted")
        .length,
      rejected: applications.filter((item) => item.status === "rejected")
        .length,
    };
  }, [applications]);

  const filteredApplications = useMemo(() => {
    const query = search.trim().toLowerCase();

    return applications.filter((application) => {
      const matchesStatus =
        statusFilter === "all" || application.status === statusFilter;

      const matchesSearch =
        !query ||
        application.tuitionTitle?.toLowerCase().includes(query) ||
        application.subject?.toLowerCase().includes(query) ||
        application.tutorEmail?.toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [applications, search, statusFilter]);

  const handleCancel = async (applicationId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this application?",
    );

    if (!confirmed) return;

    try {
      setCancellingId(applicationId);

      const tokenResponse = await authClient.token();
      const token = tokenResponse?.data?.token;

      if (tokenResponse?.error || !token) {
        throw new Error("Unable to authenticate your request.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/applications/${applicationId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          credentials: "include",
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to cancel application.");
      }

      setApplications((previous) =>
        previous.filter((item) => item._id !== applicationId),
      );

      toast.success("Application cancelled successfully.");
    } catch (err) {
      toast.error(err.message || "Something went wrong.");
    } finally {
      setCancellingId(null);
    }
  };

  const statCards = [
    {
      label: "Total Applications",
      value: stats.total,
      icon: FileText,
      style: "bg-blue-50 text-blue-600",
    },
    {
      label: "Pending",
      value: stats.pending,
      icon: Clock3,
      style: "bg-amber-50 text-amber-600",
    },
    {
      label: "Accepted",
      value: stats.accepted,
      icon: CheckCircle2,
      style: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Rejected",
      value: stats.rejected,
      icon: XCircle,
      style: "bg-red-50 text-red-600",
    },
  ];

  return (
    <DashboardLayout role="student">
      <div className="space-y-7">
        {/* Page Heading */}
        <section>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#83A92C]">
                YOUR ACTIVITY
              </p>
              <h1 className="mt-1 text-2xl font-bold text-[#10182B] sm:text-3xl">
                My Applications
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                Manage and track all your tuition applications.
              </p>
            </div>

            <Link
              href="/tuitions"
              className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#C7F36B] px-5 py-3 text-sm font-bold text-[#10182B] transition hover:bg-[#b8e45b]"
            >
              Find Tuitions
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-gray-100 bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.style}`}
                  >
                    <Icon size={21} />
                  </div>
                  <span className="text-xs text-gray-400">Applications</span>
                </div>

                <p className="mt-5 text-sm font-medium text-gray-500">
                  {item.label}
                </p>
                <h2 className="mt-1 text-3xl font-bold text-[#10182B]">
                  {loading ? "..." : item.value}
                </h2>
              </div>
            );
          })}
        </section>

        {/* Application List */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#10182B]">
                Application History
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                All the tuition opportunities you have applied for.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search applications..."
                  className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#A6CE45] sm:w-64"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 outline-none focus:border-[#A6CE45]"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="accepted">Accepted</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>

          <div className="mt-6">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-16">
                <RefreshCw size={25} className="animate-spin text-[#83A92C]" />
                <p className="mt-3 text-sm text-gray-500">
                  Loading your applications...
                </p>
              </div>
            ) : error ? (
              <div className="rounded-xl border border-red-100 bg-red-50 px-5 py-10 text-center">
                <p className="text-sm font-medium text-red-600">{error}</p>
                <button
                  onClick={fetchApplications}
                  className="mt-4 rounded-lg bg-[#10182B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#26334d]"
                >
                  Try Again
                </button>
              </div>
            ) : filteredApplications.length === 0 ? (
              <div className="rounded-xl border border-dashed border-gray-200 bg-[#F7F8F4]/70 px-5 py-14 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
                  <FileText size={26} className="text-gray-400" />
                </div>

                <h3 className="mt-4 font-bold text-[#10182B]">
                  {applications.length === 0
                    ? "No applications yet"
                    : "No matching applications"}
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
                  {applications.length === 0
                    ? "Explore available tuitions and apply for an opportunity that matches your goals."
                    : "Try changing your search term or selected status filter."}
                </p>

                {applications.length === 0 && (
                  <Link
                    href="/tuitions"
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#C7F36B] px-4 py-2.5 text-sm font-bold text-[#10182B] hover:bg-[#b8e45b]"
                  >
                    Explore Tuitions <ArrowRight size={16} />
                  </Link>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredApplications.map((application) => {
                  const status = application.status?.toLowerCase() || "pending";

                  return (
                    <article
                      key={application._id}
                      className="rounded-xl border border-gray-100 p-4 transition hover:border-[#C7F36B]/70 sm:p-5"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-bold text-[#10182B]">
                              {application.tuitionTitle || "Untitled Tuition"}
                            </h3>

                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                                statusStyles[status] ||
                                "bg-gray-100 text-gray-600"
                              }`}
                            >
                              {status}
                            </span>
                          </div>

                          <p className="mt-1 text-sm text-gray-500">
                            {application.subject || "Subject unavailable"}
                          </p>
                        </div>

                        {status === "pending" && (
                          <button
                            onClick={() => handleCancel(application._id)}
                            disabled={cancellingId === application._id}
                            className="inline-flex w-fit items-center gap-2 rounded-lg border border-red-100 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {cancellingId === application._id ? (
                              <RefreshCw size={14} className="animate-spin" />
                            ) : (
                              <Trash2 size={14} />
                            )}
                            Cancel Application
                          </button>
                        )}
                      </div>

                      <div className="mt-5 grid grid-cols-1 gap-4 border-t border-gray-100 pt-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div>
                          <p className="text-xs font-medium text-gray-400">
                            Tutor Email
                          </p>
                          <p className="mt-1 break-all text-sm font-medium text-gray-700">
                            {application.tutorEmail || "Not available"}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-medium text-gray-400">
                            Monthly Fee
                          </p>
                          <p className="mt-1 text-sm font-semibold text-[#10182B]">
                            {formatFee(application.monthlyFee)}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-medium text-gray-400">
                            Application Date
                          </p>
                          <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-gray-700">
                            <CalendarDays size={14} className="text-gray-400" />
                            {formatDate(application.appliedAt)}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
