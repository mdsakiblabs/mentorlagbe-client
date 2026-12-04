"use client";

import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  BookOpen,
  CalendarDays,
  Banknote,
  Clock,
  CheckCircle2,
  XCircle,
  LoaderCircle,
  AlertCircle,
  RefreshCw,
  FileText,
} from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

export default function TutorApplicationsPage() {
  const { data: session, isPending } = authClient.useSession();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const { data, error: tokenError } = await authClient.token();

      if (tokenError || !data?.token) {
        throw new Error("Authentication failed. Please login again.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/applications/tutor-applications`,
        {
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
          credentials: "include",
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load applications.");
      }

      setApplications(result.data || []);
    } catch (err) {
      console.error("Tutor applications error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isPending && session?.user) {
      fetchApplications();
    }

    if (!isPending && !session?.user) {
      setLoading(false);
      setError("Please login to view your applications.");
    }
  }, [isPending, session]);

  const handleStatusUpdate = async (applicationId, status) => {
    const action = status === "accepted" ? "accept" : "reject";

    try {
      setUpdatingId(applicationId);

      const { data, error: tokenError } = await authClient.token();

      if (tokenError || !data?.token) {
        throw new Error("Authentication failed. Please login again.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/applications/${applicationId}/status`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${data.token}`,
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ status }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || `Failed to ${action} application.`);
      }

      setApplications((prev) =>
        prev.map((application) =>
          application._id === applicationId
            ? { ...application, status }
            : application,
        ),
      );

      toast.success(result.message || `Application ${status} successfully.`);
    } catch (err) {
      console.error("Application status update error:", err);
      toast.error(err.message || "Something went wrong.");
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "accepted":
        return "bg-green-50 text-green-700";
      case "rejected":
        return "bg-red-50 text-red-700";
      case "pending":
        return "bg-amber-50 text-amber-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const formatDate = (date) => {
    if (!date) return "Recently";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const pendingCount = applications.filter(
    (application) => application.status === "pending",
  ).length;

  return (
    <DashboardLayout role="tutor">
      <div className="space-y-7">
        {/* Header */}
        <div>
          <p className="text-sm text-gray-400 font-medium">
            Manage student applications
          </p>

          <h1 className="text-2xl font-bold text-[#10182B] mt-1">
            Applications
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Review applications received for your tuition posts.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="bg-white border border-gray-100 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Applications</p>
                <h2 className="text-3xl font-bold text-[#10182B] mt-1">
                  {applications.length}
                </h2>
              </div>

              <div className="w-12 h-12 rounded-xl bg-[#C7F36B]/30 flex items-center justify-center text-[#10182B]">
                <FileText size={23} />
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Pending Applications</p>
                <h2 className="text-3xl font-bold text-[#10182B] mt-1">
                  {pendingCount}
                </h2>
              </div>

              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                <Clock size={23} />
              </div>
            </div>
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="bg-white rounded-2xl border border-gray-100 py-20 flex flex-col items-center justify-center">
            <LoaderCircle size={32} className="animate-spin text-[#10182B]" />
            <p className="text-sm text-gray-500 mt-4">
              Loading applications...
            </p>
          </div>
        ) : error ? (
          <div className="bg-white rounded-2xl border border-red-100 p-8 text-center">
            <AlertCircle size={32} className="text-red-500 mx-auto" />

            <p className="text-gray-700 font-medium mt-3">{error}</p>

            <button
              onClick={fetchApplications}
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#10182B] text-white text-sm font-medium"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        ) : applications.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 py-16 px-5 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mx-auto text-gray-400">
              <FileText size={28} />
            </div>

            <h3 className="text-lg font-bold text-[#10182B] mt-5">
              No Applications Yet
            </h3>

            <p className="text-sm text-gray-500 mt-2 max-w-sm mx-auto">
              You haven't received any student applications yet. They will
              appear here when students apply for your tuition posts.
            </p>
          </div>
        ) : (
          /* Application Cards */
          <div className="space-y-5">
            {applications.map((application) => {
              const isUpdating = updatingId === application._id;

              return (
                <article
                  key={application._id}
                  className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6 hover:shadow-lg hover:shadow-[#10182B]/5 transition"
                >
                  {/* Student and Status */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 shrink-0 rounded-xl bg-[#C7F36B]/30 flex items-center justify-center text-[#10182B]">
                        <UserRound size={23} />
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-[#10182B]">
                          {application.studentName || "Unknown Student"}
                        </h3>

                        <p className="text-xs text-gray-400 mt-1">
                          Applied on {formatDate(application.appliedAt)}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`self-start shrink-0 capitalize text-xs font-semibold px-3 py-1.5 rounded-full ${getStatusStyle(
                        application.status,
                      )}`}
                    >
                      {application.status || "Unknown"}
                    </span>
                  </div>

                  {/* Contact Information */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                    <div className="flex items-center gap-2 text-sm text-gray-600 min-w-0">
                      <Mail size={16} className="text-gray-400 shrink-0" />
                      <span className="truncate">
                        {application.studentEmail || "Not provided"}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Phone size={16} className="text-gray-400 shrink-0" />
                      {application.studentPhone || "Not provided"}
                    </div>
                  </div>

                  {/* Tuition Information */}
                  <div className="mt-5 p-4 rounded-xl bg-gray-50">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Applied for
                    </p>

                    <h4 className="text-base font-bold text-[#10182B] mt-2">
                      {application.tuitionTitle || "Tuition"}
                    </h4>

                    <div className="flex flex-wrap gap-x-5 gap-y-2 mt-3">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <BookOpen size={16} className="text-gray-400" />
                        {application.subject || "Not specified"}
                      </div>

                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Banknote size={16} className="text-gray-400" />৳
                        {Number(application.monthlyFee || 0).toLocaleString(
                          "en-BD",
                        )}
                        /month
                      </div>
                    </div>
                  </div>

                  {/* Schedule */}
                  {application.preferredSchedule && (
                    <div className="flex items-start gap-2 mt-5">
                      <CalendarDays
                        size={17}
                        className="text-gray-400 mt-0.5 shrink-0"
                      />

                      <div>
                        <p className="text-xs font-semibold text-gray-400">
                          Preferred Schedule
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                          {application.preferredSchedule}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Student Note */}
                  {application.studentNote && (
                    <div className="mt-5 pt-4 border-t border-gray-100">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        Student Note
                      </p>

                      <p className="text-sm text-gray-600 leading-6 mt-2">
                        {application.studentNote}
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  {application.status === "pending" && (
                    <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-5 border-t border-gray-100">
                      <button
                        onClick={() =>
                          handleStatusUpdate(application._id, "accepted")
                        }
                        disabled={isUpdating}
                        className="flex-1 inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-xl text-sm font-semibold transition disabled:opacity-60"
                      >
                        {isUpdating ? (
                          <LoaderCircle size={17} className="animate-spin" />
                        ) : (
                          <CheckCircle2 size={17} />
                        )}
                        Accept Application
                      </button>

                      <button
                        onClick={() =>
                          handleStatusUpdate(application._id, "rejected")
                        }
                        disabled={isUpdating}
                        className="flex-1 inline-flex items-center justify-center gap-2 border border-red-200 text-red-600 hover:bg-red-50 px-4 py-3 rounded-xl text-sm font-semibold transition disabled:opacity-60"
                      >
                        {isUpdating ? (
                          <LoaderCircle size={17} className="animate-spin" />
                        ) : (
                          <XCircle size={17} />
                        )}
                        Reject Application
                      </button>
                    </div>
                  )}

                  {application.status !== "pending" && (
                    <div className="mt-5 pt-4 border-t border-gray-100">
                      <p className="text-xs text-gray-400">
                        This application has already been processed.
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
