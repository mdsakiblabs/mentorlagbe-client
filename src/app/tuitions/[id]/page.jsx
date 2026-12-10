"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  BookOpen,
  GraduationCap,
  CalendarDays,
  UserRound,
  Monitor,
  Building2,
  AlertCircle,
  Phone,
  Clock3,
  Send,
  X,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function TuitionDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const { data: session, isPending: sessionPending } = authClient.useSession();

  const user = session?.user;

  const [tuition, setTuition] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [applicationFormOpen, setApplicationFormOpen] = useState(false);
  const [studentPhone, setStudentPhone] = useState("");
  const [preferredSchedule, setPreferredSchedule] = useState("");
  const [studentNote, setStudentNote] = useState("");
  const [applying, setApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);
  const [checkingApplication, setCheckingApplication] = useState(false);

  // Fetch tuition details
  useEffect(() => {
    const controller = new AbortController();

    const fetchTuition = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/api/tuitions/${id}`, {
          signal: controller.signal,
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to load tuition details.");
        }

        setTuition(result.data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    if (id) fetchTuition();

    return () => controller.abort();
  }, [id]);

  // Check whether the student has already applied
  useEffect(() => {
    if (sessionPending || user?.role !== "student" || !id) return;

    let cancelled = false;

    const checkExistingApplication = async () => {
      try {
        setCheckingApplication(true);

        const tokenResponse = await authClient.token();
        const token = tokenResponse?.data?.token;

        if (!token) return;

        const response = await fetch(
          `${API_URL}/api/applications/my-applications`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            credentials: "include",
          },
        );

        const result = await response.json();

        if (!response.ok || !result.success) return;

        const applications = Array.isArray(result.data)
          ? result.data
          : result.data?.applications || [];

        const alreadyApplied = applications.some((application) => {
          const applicationTuitionId =
            application.tuitionId?._id || application.tuitionId;

          return String(applicationTuitionId) === String(id);
        });

        if (!cancelled) {
          setHasApplied(alreadyApplied);
        }
      } catch (err) {
        console.error("Application check failed:", err);
      } finally {
        if (!cancelled) {
          setCheckingApplication(false);
        }
      }
    };

    checkExistingApplication();

    return () => {
      cancelled = true;
    };
  }, [id, sessionPending, user?.role]);

  // Submit application
  const handleApply = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.error("Please log in as a student to apply.");
      router.push("/login");
      return;
    }

    if (user.role !== "student") {
      toast.error("Only students can apply for a tuition.");
      return;
    }

    if (!studentPhone.trim() || !preferredSchedule.trim()) {
      toast.error("Please provide your phone number and preferred schedule.");
      return;
    }

    try {
      setApplying(true);

      const tokenResponse = await authClient.token();
      const token = tokenResponse?.data?.token;

      if (!token) {
        throw new Error("Authentication failed. Please log in again.");
      }

      const response = await fetch(`${API_URL}/api/applications/${id}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          studentPhone: studentPhone.trim(),
          preferredSchedule: preferredSchedule.trim(),
          studentNote: studentNote.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        if (response.status === 409) {
          setHasApplied(true);
        }

        throw new Error(result.message || "Failed to submit application.");
      }

      setHasApplied(true);
      setApplicationFormOpen(false);
      setStudentPhone("");
      setPreferredSchedule("");
      setStudentNote("");

      toast.success(result.message || "Application submitted successfully!");
    } catch (err) {
      toast.error(err.message || "Something went wrong.");
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F7F8F4] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-[#C7F36B] border-t-[#10182B] rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#10182B] font-medium">
            Loading tuition details...
          </p>
        </div>
      </main>
    );
  }

  if (error || !tuition) {
    return (
      <main className="min-h-screen bg-[#F7F8F4] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 text-center shadow-sm">
          <AlertCircle size={42} className="text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-[#10182B] mb-2">
            Tuition Not Found
          </h1>
          <p className="text-gray-500 mb-6">
            {error || "This tuition may no longer be available."}
          </p>
          <Link
            href="/tuitions"
            className="inline-flex items-center gap-2 bg-[#10182B] text-white px-5 py-3 rounded-xl font-semibold hover:bg-[#1C2945] transition"
          >
            <ArrowLeft size={18} />
            Back to Tuitions
          </Link>
        </div>
      </main>
    );
  }

  const details = [
    {
      icon: BookOpen,
      label: "Subject",
      value: tuition.subject,
    },
    {
      icon: GraduationCap,
      label: "Class Level",
      value: tuition.classLevel,
    },
    {
      icon: tuition.mode === "Online" ? Monitor : Building2,
      label: "Teaching Mode",
      value: tuition.mode,
    },
    {
      icon: MapPin,
      label: "Location",
      value: tuition.location || "Not specified",
    },
    {
      icon: CalendarDays,
      label: "Days Per Week",
      value: `${tuition.daysPerWeek} Days`,
    },
  ];

  return (
    <main className="min-h-screen bg-[#F7F8F4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <Link
          href="/tuitions"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#10182B] transition mb-8"
        >
          <ArrowLeft size={18} />
          Back to all tuitions
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <section className="lg:col-span-2">
            <div className="bg-[#10182B] rounded-3xl overflow-hidden">
              {tuition.bannerImage ? (
                <img
                  src={tuition.bannerImage}
                  alt={tuition.title}
                  className="w-full h-56 md:h-80 object-cover"
                />
              ) : (
                <div className="h-56 md:h-80 flex flex-col items-center justify-center bg-gradient-to-br from-[#172746] via-[#263D5C] to-[#10182B]">
                  <GraduationCap size={76} className="text-[#C7F36B] mb-4" />
                  <span className="text-[#C7F36B] text-sm font-bold tracking-[0.25em] uppercase">
                    MentorLagbe
                  </span>
                </div>
              )}

              <div className="p-6 md:p-8">
                <span className="inline-block bg-[#C7F36B] text-[#10182B] text-xs font-bold px-3 py-1.5 rounded-full mb-4">
                  {tuition.subject}
                </span>

                <h1 className="text-2xl md:text-4xl font-bold text-white leading-tight mb-4">
                  {tuition.title}
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300">
                  <span className="flex items-center gap-2">
                    <MapPin size={16} />
                    {tuition.location || "Location not specified"}
                  </span>
                  <span className="flex items-center gap-2">
                    {tuition.mode === "Online" ? (
                      <Monitor size={16} />
                    ) : (
                      <Building2 size={16} />
                    )}
                    {tuition.mode}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 md:p-8 mt-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#10182B] mb-4">
                About This Tuition
              </h2>

              <p className="text-gray-600 leading-8 whitespace-pre-line">
                {tuition.description || "No description provided."}
              </p>

              <div className="h-px bg-gray-100 my-8" />

              <h2 className="text-xl font-bold text-[#10182B] mb-6">
                Tuition Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {details.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-[#F7F8F4]"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#C7F36B]/30 flex items-center justify-center shrink-0">
                        <Icon size={20} className="text-[#10182B]" />
                      </div>

                      <div>
                        <p className="text-xs text-gray-500 mb-1">
                          {item.label}
                        </p>
                        <p className="font-semibold text-[#10182B]">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <aside>
            <div className="bg-white rounded-3xl p-6 md:p-7 shadow-sm lg:sticky lg:top-8">
              <p className="text-sm text-gray-500 font-medium mb-2">
                Monthly Compensation
              </p>

              <h2 className="text-3xl font-bold text-[#10182B]">
                ৳{Number(tuition.monthlyFee).toLocaleString("en-BD")}
              </h2>

              <p className="text-sm text-gray-400 mt-1">Per month</p>

              <div className="h-px bg-gray-100 my-6" />

              <h3 className="font-bold text-[#10182B] mb-5">
                Tutor Information
              </h3>

              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-full bg-[#C7F36B]/40 flex items-center justify-center">
                  <UserRound size={24} className="text-[#10182B]" />
                </div>

                <div>
                  <p className="font-bold text-[#10182B]">
                    {tuition.tutorName || "Tutor"}
                  </p>
                  <p className="text-xs text-gray-500">Tuition Provider</p>
                </div>
              </div>

              <div className="bg-[#F7F8F4] rounded-2xl p-4">
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                  <CalendarDays size={16} />
                  Weekly Schedule
                </div>
                <p className="font-semibold text-[#10182B]">
                  {tuition.daysPerWeek} days per week
                </p>
              </div>

              {/* Application Section */}
              <div className="mt-6">
                {sessionPending || checkingApplication ? (
                  <button
                    disabled
                    className="w-full py-3 rounded-xl bg-gray-100 text-gray-500 font-bold"
                  >
                    Checking...
                  </button>
                ) : !user ? (
                  <Link
                    href="/login"
                    className="w-full flex items-center justify-center gap-2 bg-[#10182B] !text-white py-3 rounded-xl font-bold hover:bg-[#1C2945] transition"
                  >
                    Apply Now
                    <Send size={17} />
                  </Link>
                ) : user.role !== "student" ? (
                  <div className="p-4 rounded-xl bg-gray-100 text-center">
                    <p className="text-sm font-semibold text-gray-600">
                      Only student accounts can apply for a tuition.
                    </p>
                  </div>
                ) : hasApplied ? (
                  <div className="w-full flex items-center justify-center gap-2 bg-[#C7F36B]/40 text-[#10182B] py-3 rounded-xl font-bold">
                    <span>✓</span>
                    Already Applied
                  </div>
                ) : (
                  <button
                    onClick={() => setApplicationFormOpen(!applicationFormOpen)}
                    className="w-full flex items-center justify-center gap-2 bg-[#10182B] text-white py-3 rounded-xl font-bold hover:bg-[#1C2945] transition"
                  >
                    {applicationFormOpen
                      ? "Close Application Form"
                      : "Apply Now"}
                    {applicationFormOpen ? <X size={17} /> : <Send size={17} />}
                  </button>
                )}
              </div>

              {applicationFormOpen &&
                user?.role === "student" &&
                !hasApplied && (
                  <form onSubmit={handleApply} className="mt-5 space-y-4">
                    <div>
                      <h3 className="font-bold text-[#10182B]">
                        Apply for this Tuition
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Fill in your details to send an application to the
                        tutor.
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#10182B] mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone
                          size={17}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                          type="tel"
                          value={studentPhone}
                          onChange={(e) => setStudentPhone(e.target.value)}
                          maxLength={20}
                          required
                          placeholder="01XXXXXXXXX"
                          className="w-full border border-gray-200 rounded-xl py-3 pl-10 pr-3 text-sm outline-none focus:border-[#10182B] transition"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#10182B] mb-2">
                        Preferred Schedule *
                      </label>
                      <div className="relative">
                        <Clock3
                          size={17}
                          className="absolute left-3 top-3.5 text-gray-400"
                        />
                        <textarea
                          value={preferredSchedule}
                          onChange={(e) => setPreferredSchedule(e.target.value)}
                          required
                          rows={2}
                          placeholder="e.g. Sat, Mon & Wed — 5:00 PM"
                          className="w-full border border-gray-200 rounded-xl py-3 pl-10 pr-3 text-sm outline-none focus:border-[#10182B] transition resize-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#10182B] mb-2">
                        Additional Note
                        <span className="text-gray-400 font-normal">
                          {" "}
                          (Optional)
                        </span>
                      </label>
                      <textarea
                        value={studentNote}
                        onChange={(e) => setStudentNote(e.target.value)}
                        rows={3}
                        placeholder="Write something about yourself..."
                        className="w-full border border-gray-200 rounded-xl p-3 text-sm outline-none focus:border-[#10182B] transition resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={applying}
                      className="w-full flex items-center justify-center gap-2 bg-[#C7F36B] text-[#10182B] py-3 rounded-xl font-bold hover:bg-[#b9e65c] transition disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {applying ? "Submitting..." : "Submit Application"}
                      {!applying && <Send size={17} />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setApplicationFormOpen(false)}
                      className="w-full text-sm font-semibold text-gray-500 hover:text-[#10182B] transition"
                    >
                      Cancel
                    </button>
                  </form>
                )}

              <div className="mt-6 p-4 bg-[#C7F36B]/20 rounded-2xl">
                <p className="text-sm text-[#10182B] leading-6">
                  Interested in this tuition? Submit your application and the
                  tutor will be able to review it.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
