"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  MapPin,
  CalendarDays,
  BookOpen,
  CheckCircle2,
  XCircle,
  Clock3,
  Eye,
  X,
  GraduationCap,
  Wallet,
} from "lucide-react";
import toast from "react-hot-toast";

import { authClient } from "@/lib/auth-client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const statusStyles = {
  pending: "bg-amber-100 text-amber-700",
  approved: "bg-emerald-100 text-emerald-700",
  rejected: "bg-red-100 text-red-700",
};

function formatDate(date) {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function AdminTuitionsPage() {
  const { data: session, isPending } = authClient.useSession();

  const [tuitions, setTuitions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("pending");
  const [selectedTuition, setSelectedTuition] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const loadTuitions = useCallback(async () => {
    try {
      setLoading(true);

      const tokenResponse = await authClient.token();
      const token = tokenResponse?.data?.token;

      if (!token) {
        throw new Error("Authentication token not found. Please login again.");
      }

      const response = await fetch(`${API_URL}/api/admin/tuitions`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load tuition listings.");
      }

      setTuitions(result.data || []);
    } catch (error) {
      console.error("Admin tuitions error:", error);
      toast.error(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isPending && session?.user) {
      loadTuitions();
    }
  }, [isPending, session, loadTuitions]);

  const filteredTuitions = useMemo(() => {
    return tuitions.filter((tuition) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        tuition.title?.toLowerCase().includes(searchValue) ||
        tuition.subject?.toLowerCase().includes(searchValue) ||
        tuition.tutorName?.toLowerCase().includes(searchValue) ||
        tuition.tutorEmail?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "all" || tuition.approvalStatus === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [tuitions, search, statusFilter]);

  const updateStatus = async (tuition, newStatus) => {
    const action = newStatus === "approved" ? "approve" : "reject";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} "${tuition.title}"?`,
    );

    if (!confirmed) return;

    try {
      setUpdatingId(tuition._id);

      const tokenResponse = await authClient.token();
      const token = tokenResponse?.data?.token;

      if (!token) {
        throw new Error("Authentication token not found.");
      }

      const response = await fetch(
        `${API_URL}/api/admin/tuitions/${tuition._id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          credentials: "include",
          body: JSON.stringify({ status: newStatus }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || `Failed to ${action} tuition.`);
      }

      setTuitions((previous) =>
        previous.map((item) =>
          item._id === tuition._id
            ? { ...item, approvalStatus: newStatus }
            : item,
        ),
      );

      setSelectedTuition((previous) =>
        previous?._id === tuition._id
          ? { ...previous, approvalStatus: newStatus }
          : previous,
      );

      toast.success(`Tuition ${newStatus} successfully.`);
    } catch (error) {
      console.error("Tuition approval error:", error);
      toast.error(error.message || "Could not update tuition status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const counts = {
    pending: tuitions.filter((item) => item.approvalStatus === "pending")
      .length,
    approved: tuitions.filter((item) => item.approvalStatus === "approved")
      .length,
    rejected: tuitions.filter((item) => item.approvalStatus === "rejected")
      .length,
  };

  const filters = [
    { label: "All", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Approved", value: "approved" },
    { label: "Rejected", value: "rejected" },
  ];

  return (
    <DashboardLayout role="admin">
      <div className="space-y-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#718096]">
              Platform Management
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[#172033] sm:text-3xl">
              Tuition Approvals
            </h1>
            <p className="mt-2 text-sm text-[#718096]">
              Review and manage tuition listings submitted by tutors.
            </p>
          </div>

          <button
            onClick={loadTuitions}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E4E8EF] bg-white px-4 py-2.5 text-sm font-semibold text-[#344054] transition hover:bg-[#F7F8FA] disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              label: "Pending",
              value: counts.pending,
              icon: Clock3,
              color: "bg-amber-100 text-amber-700",
            },
            {
              label: "Approved",
              value: counts.approved,
              icon: CheckCircle2,
              color: "bg-emerald-100 text-emerald-700",
            },
            {
              label: "Rejected",
              value: counts.rejected,
              icon: XCircle,
              color: "bg-red-100 text-red-700",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-[#E9ECF1] bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[#718096]">
                      {item.label} Tuitions
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-[#172033]">
                      {loading ? "—" : item.value}
                    </h2>
                  </div>

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}
                  >
                    <Icon size={22} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl border border-[#E9ECF1] bg-white shadow-sm">
          <div className="space-y-5 border-b border-[#EDF0F4] p-5 sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#172033]">
                  Tuition Listings
                </h2>
                <p className="mt-1 text-sm text-[#718096]">
                  {filteredTuitions.length} listings found
                </p>
              </div>

              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#98A2B3]"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search tuition or tutor..."
                  className="w-full rounded-xl border border-[#E4E8EF] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#3157D5] sm:w-72"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => setStatusFilter(filter.value)}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    statusFilter === filter.value
                      ? "bg-[#3157D5] text-white"
                      : "bg-[#F1F3F7] text-[#667085] hover:bg-[#E8ECF3]"
                  }`}
                >
                  {filter.label}
                  {filter.value !== "all" && (
                    <span className="ml-2 opacity-80">
                      {counts[filter.value]}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="flex min-h-64 items-center justify-center">
              <div className="flex items-center gap-3 text-sm font-medium text-[#718096]">
                <RefreshCw size={18} className="animate-spin" />
                Loading tuition listings...
              </div>
            </div>
          ) : filteredTuitions.length === 0 ? (
            <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1F4F9] text-[#718096]">
                <BookOpen size={26} />
              </div>
              <h3 className="mt-4 font-semibold text-[#172033]">
                No tuition listings found
              </h3>
              <p className="mt-1 text-sm text-[#718096]">
                There are no listings matching your current filter.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#EDF0F4]">
              {filteredTuitions.map((tuition) => (
                <div
                  key={tuition._id}
                  className="flex flex-col gap-5 p-5 transition hover:bg-[#FAFBFD] sm:p-6 xl:flex-row xl:items-center xl:justify-between"
                >
                  <div className="flex min-w-0 flex-1 gap-4">
                    {tuition.bannerImage ? (
                      <img
                        src={tuition.bannerImage}
                        alt={tuition.title}
                        className="h-24 w-28 shrink-0 rounded-xl object-cover sm:h-28 sm:w-36"
                      />
                    ) : (
                      <div className="flex h-24 w-28 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#3157D5] sm:h-28 sm:w-36">
                        <BookOpen size={30} />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-[#172033] sm:text-lg">
                          {tuition.title}
                        </h3>

                        <span
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize ${statusStyles[tuition.approvalStatus] || "bg-gray-100 text-gray-700"}`}
                        >
                          {tuition.approvalStatus}
                        </span>
                      </div>

                      <p className="mt-1 text-sm text-[#718096]">
                        {tuition.subject || "General"} ·{" "}
                        {tuition.classLevel || "N/A"}
                      </p>

                      <p className="mt-2 text-sm font-medium text-[#344054]">
                        {tuition.tutorName || "Unknown Tutor"}
                      </p>

                      <p className="mt-1 text-xs text-[#8490A3]">
                        {tuition.tutorEmail}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#718096]">
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={13} />
                          {tuition.mode || "N/A"}
                          {tuition.location ? ` · ${tuition.location}` : ""}
                        </span>

                        <span className="inline-flex items-center gap-1">
                          <Wallet size={13} />৳
                          {Number(tuition.monthlyFee || 0).toLocaleString(
                            "en-BD",
                          )}
                          /month
                        </span>

                        <span className="inline-flex items-center gap-1">
                          <CalendarDays size={13} />
                          {formatDate(tuition.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 xl:justify-end">
                    <button
                      onClick={() => setSelectedTuition(tuition)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E4E8EF] bg-white px-4 py-2.5 text-sm font-semibold text-[#344054] transition hover:bg-[#F7F8FA]"
                    >
                      <Eye size={16} />
                      Details
                    </button>

                    {tuition.approvalStatus === "pending" && (
                      <>
                        <button
                          onClick={() => updateStatus(tuition, "approved")}
                          disabled={updatingId === tuition._id}
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
                        >
                          <CheckCircle2 size={16} />
                          {updatingId === tuition._id ? "Saving..." : "Approve"}
                        </button>

                        <button
                          onClick={() => updateStatus(tuition, "rejected")}
                          disabled={updatingId === tuition._id}
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                        >
                          <XCircle size={16} />
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {selectedTuition && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101828]/60 p-4 backdrop-blur-sm"
            onClick={() => setSelectedTuition(null)}
          >
            <div
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#EDF0F4] p-5 sm:p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#718096]">
                    Tuition Details
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-[#172033]">
                    Review Listing
                  </h2>
                </div>

                <button
                  onClick={() => setSelectedTuition(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F1F3F7] text-[#667085] transition hover:bg-[#E4E8EF]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                {selectedTuition.bannerImage && (
                  <img
                    src={selectedTuition.bannerImage}
                    alt={selectedTuition.title}
                    className="h-52 w-full rounded-xl object-cover"
                  />
                )}

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-bold text-[#172033]">
                      {selectedTuition.title}
                    </h3>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyles[selectedTuition.approvalStatus]}`}
                    >
                      {selectedTuition.approvalStatus}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-[#718096]">
                    {selectedTuition.description || "No description provided."}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    ["Subject", selectedTuition.subject],
                    ["Class", selectedTuition.classLevel],
                    ["Mode", selectedTuition.mode],
                    ["Location", selectedTuition.location || "N/A"],
                    [
                      "Monthly Fee",
                      `৳${Number(selectedTuition.monthlyFee || 0).toLocaleString("en-BD")}`,
                    ],
                    ["Days per Week", selectedTuition.daysPerWeek],
                    ["Tutor", selectedTuition.tutorName],
                    ["Tutor Email", selectedTuition.tutorEmail],
                    ["Posted On", formatDate(selectedTuition.createdAt)],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-xl bg-[#F8F9FB] p-4">
                      <p className="text-xs font-medium text-[#8490A3]">
                        {label}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#172033]">
                        {value || "N/A"}
                      </p>
                    </div>
                  ))}
                </div>

                {selectedTuition.approvalStatus === "pending" && (
                  <div className="flex flex-col gap-3 border-t border-[#EDF0F4] pt-5 sm:flex-row sm:justify-end">
                    <button
                      onClick={() => {
                        const tuition = selectedTuition;
                        setSelectedTuition(null);
                        updateStatus(tuition, "rejected");
                      }}
                      disabled={updatingId === selectedTuition._id}
                      className="rounded-xl border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                    >
                      Reject Tuition
                    </button>

                    <button
                      onClick={() => {
                        const tuition = selectedTuition;
                        setSelectedTuition(null);
                        updateStatus(tuition, "approved");
                      }}
                      disabled={updatingId === selectedTuition._id}
                      className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
                    >
                      Approve Tuition
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
