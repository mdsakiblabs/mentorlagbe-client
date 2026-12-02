"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  BookOpen,
  GraduationCap,
  CalendarDays,
  Wallet,
  UserRound,
  Monitor,
  Building2,
  AlertCircle,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function TuitionDetailsPage() {
  const { id } = useParams();

  const [tuition, setTuition] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

              <div className="mt-6 p-4 bg-[#C7F36B]/20 rounded-2xl">
                <p className="text-sm text-[#10182B] leading-6">
                  Interested in this tuition? You can apply to become the
                  student's tutor through MentorLagbe.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
