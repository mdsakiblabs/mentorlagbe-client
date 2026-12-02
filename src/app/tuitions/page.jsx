"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  MapPin,
  Clock3,
  GraduationCap,
  RefreshCw,
  Search,
  SlidersHorizontal,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const PAGE_LIMIT = 9;

const initialFilters = {
  search: "",
  subject: "",
  classLevel: "",
  mode: "",
  location: "",
};

export default function TuitionsPage() {
  const [tuitions, setTuitions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  // Fetch tuitions whenever filters or page changes
  useEffect(() => {
    const controller = new AbortController();

    const fetchTuitions = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({
          page: String(page),
          limit: String(PAGE_LIMIT),
        });

        Object.entries(appliedFilters).forEach(([key, value]) => {
          if (value.trim()) {
            params.set(key, value.trim());
          }
        });

        const response = await fetch(
          `${API_URL}/api/tuitions?${params.toString()}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Failed to load tuition opportunities.");
        }

        const result = await response.json();

        setTuitions(result.data || []);
        setTotal(result.total || 0);
        setTotalPages(result.totalPages || 1);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
          setTuitions([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchTuitions();

    return () => controller.abort();
  }, [page, appliedFilters]);

  // Apply filters
  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setAppliedFilters({ ...filters });
  };

  // Reset filters
  const handleReset = () => {
    setFilters(initialFilters);
    setAppliedFilters(initialFilters);
    setPage(1);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const hasActiveFilters = Object.values(appliedFilters).some(
    (value) => value.trim() !== "",
  );

  return (
    <main className="min-h-screen bg-[#F7F8F4]">
      {/* Page Header */}
      <section className="bg-[#10182B] px-5 py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold tracking-wide text-[#C7F36B]">
            <GraduationCap size={15} />
            EXPLORE OPPORTUNITIES
          </div>

          <h1 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-normal text-white sm:text-4xl md:text-5xl">
            Find the right tuition.
            <span className="text-[#C7F36B]"> Shape your future.</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 md:text-base">
            Discover teaching opportunities that match your academic goals,
            preferred subjects and learning needs.
          </p>
        </div>
      </section>

      {/* Tuition Listings */}
      <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
        {/* Search and Filters */}
        <div className="mb-10 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-6">
          <div className="mb-5 flex items-center gap-2">
            <SlidersHorizontal size={19} className="text-[#526D2D]" />
            <h2 className="text-lg font-bold text-[#10182B]">
              Find Your Perfect Tuition
            </h2>
          </div>

          <form onSubmit={handleSearch}>
            {/* Search Input */}
            <div className="relative mb-5">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                name="search"
                value={filters.search}
                onChange={handleFilterChange}
                placeholder="Search by tuition title or subject..."
                className="w-full rounded-xl border border-gray-200 bg-[#F7F8F4] py-3.5 pl-12 pr-4 text-sm text-[#10182B] outline-none transition placeholder:text-gray-400 focus:border-[#10182B] focus:ring-2 focus:ring-[#10182B]/5"
              />
            </div>

            {/* Filter Fields */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <input
                type="text"
                name="subject"
                value={filters.subject}
                onChange={handleFilterChange}
                placeholder="Subject (e.g. Mathematics)"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#10182B] outline-none transition placeholder:text-gray-400 focus:border-[#10182B]"
              />

              <input
                type="text"
                name="classLevel"
                value={filters.classLevel}
                onChange={handleFilterChange}
                placeholder="Class level (e.g. Class 9)"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#10182B] outline-none transition placeholder:text-gray-400 focus:border-[#10182B]"
              />

              <select
                name="mode"
                value={filters.mode}
                onChange={handleFilterChange}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#10182B] outline-none transition focus:border-[#10182B]"
              >
                <option value="">All Modes</option>
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
              </select>

              <input
                type="text"
                name="location"
                value={filters.location}
                onChange={handleFilterChange}
                placeholder="Location (e.g. Khulna)"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#10182B] outline-none transition placeholder:text-gray-400 focus:border-[#10182B]"
              />
            </div>

            {/* Action Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#10182B] px-6 py-3 text-sm font-semibold !text-white transition hover:bg-[#263B60]"
              >
                <Search size={16} />
                Search Tuitions
              </button>

              <button
                type="button"
                onClick={handleReset}
                disabled={
                  !hasActiveFilters && Object.values(filters).every((v) => !v)
                }
                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:border-gray-400 hover:text-[#10182B] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <X size={16} />
                Clear Filters
              </button>
            </div>
          </form>
        </div>

        {/* Listing Heading */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#10182B]">
              Available Tuitions
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              {hasActiveFilters
                ? "Showing results based on your search and filters."
                : "Explore the latest approved tuition opportunities."}
            </p>
          </div>

          {!loading && !error && (
            <span className="rounded-full bg-[#C7F36B]/25 px-4 py-2 text-sm font-semibold text-[#34451C]">
              {total} {total === 1 ? "opportunity" : "opportunities"}
            </span>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-64 flex-col items-center justify-center gap-4">
            <RefreshCw className="animate-spin text-[#10182B]" size={30} />
            <p className="text-sm text-gray-500">
              Loading tuition opportunities...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <p className="font-semibold text-red-700">{error}</p>
            <p className="mt-2 text-sm text-red-600">
              Please refresh the page and try again.
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && tuitions.length === 0 && (
          <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center">
            <BookOpen className="mx-auto text-gray-400" size={36} />

            <h3 className="mt-4 text-lg font-bold text-[#10182B]">
              No tuitions found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try changing your search or filters to find more opportunities.
            </p>

            {hasActiveFilters && (
              <button
                onClick={handleReset}
                className="mt-5 rounded-xl bg-[#10182B] px-5 py-3 text-sm font-semibold !text-white transition hover:bg-[#263B60]"
              >
                Clear All Filters
              </button>
            )}
          </div>
        )}

        {/* Tuition Cards */}
        {!loading && !error && tuitions.length > 0 && (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {tuitions.map((tuition) => (
                <article
                  key={tuition._id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#C7F36B] hover:shadow-xl hover:shadow-[#10182B]/5"
                >
                  <div className="relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br from-[#10182B] to-[#263B60]">
                    {tuition.bannerImage ? (
                      <img
                        src={tuition.bannerImage}
                        alt={tuition.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <>
                        <div className="absolute -right-8 -top-12 size-40 rounded-full border-[25px] border-white/5" />
                        <BookOpen
                          size={42}
                          className="relative text-[#C7F36B]"
                        />
                      </>
                    )}

                    <span className="absolute left-4 top-4 rounded-full bg-[#C7F36B] px-3 py-1 text-xs font-bold text-[#10182B]">
                      {tuition.subject}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                      <GraduationCap size={15} />
                      {tuition.classLevel}
                      <span className="text-gray-300">•</span>
                      {tuition.mode}
                    </div>

                    <h3 className="mt-3 line-clamp-2 text-lg font-bold leading-snug text-[#10182B] transition group-hover:text-[#526D2D]">
                      {tuition.title}
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      Tutor: {tuition.tutorName}
                    </p>

                    <div className="mt-5 space-y-3 border-t border-gray-100 pt-4">
                      {tuition.location && (
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <MapPin size={15} className="shrink-0" />
                          {tuition.location}
                        </div>
                      )}

                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock3 size={15} className="shrink-0" />
                        {tuition.daysPerWeek} days per week
                      </div>
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-gray-100 pt-5">
                      <div>
                        <p className="text-xs text-gray-400">Monthly fee</p>
                        <p className="mt-1 text-lg font-extrabold text-[#10182B]">
                          ৳{Number(tuition.monthlyFee).toLocaleString("en-BD")}
                        </p>
                      </div>

                      <Link
                        href={`/tuitions/${tuition._id}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#10182B] px-4 py-3 text-sm font-semibold !text-white transition hover:bg-[#263B60]"
                      >
                        View Details
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                  disabled={page === 1 || loading}
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-[#10182B] transition hover:border-[#10182B] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={17} />
                  Previous
                </button>

                <div className="flex items-center gap-2">
                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1,
                  ).map((pageNumber) => (
                    <button
                      key={pageNumber}
                      onClick={() => setPage(pageNumber)}
                      disabled={loading}
                      className={`size-11 rounded-xl text-sm font-bold transition ${
                        page === pageNumber
                          ? "bg-[#10182B] text-white"
                          : "border border-gray-200 bg-white text-[#10182B] hover:border-[#10182B]"
                      }`}
                    >
                      {pageNumber}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() =>
                    setPage((prev) => Math.min(totalPages, prev + 1))
                  }
                  disabled={page === totalPages || loading}
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-[#10182B] transition hover:border-[#10182B] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={17} />
                </button>
              </div>
            )}

            {/* Page Information */}
            {total > 0 && (
              <p className="mt-5 text-center text-xs text-gray-400">
                Page {page} of {totalPages} · Showing {tuitions.length} of{" "}
                {total} opportunities
              </p>
            )}
          </>
        )}
      </section>
    </main>
  );
}
