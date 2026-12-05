"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  DollarSign,
  RefreshCw,
  Search,
  Wallet,
} from "lucide-react";
import toast from "react-hot-toast";

import { authClient } from "@/lib/auth-client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function formatMoney(amount, currency = "usd") {
  const value = Number(amount || 0) / 100;

  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: String(currency || "usd").toUpperCase(),
    }).format(value);
  } catch {
    return `$${value.toFixed(2)}`;
  }
}

function formatDate(date) {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function StatusBadge({ status }) {
  const normalizedStatus = String(status || "unknown").toLowerCase();

  const styles = {
    paid: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
    failed: "bg-red-50 text-red-700 ring-red-600/20",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${
        styles[normalizedStatus] || "bg-gray-100 text-gray-600 ring-gray-500/20"
      }`}
    >
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
      {normalizedStatus}
    </span>
  );
}

function SummaryCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#172033]">
            {value}
          </h3>
          <p className="mt-2 text-xs text-gray-400">{subtitle}</p>
        </div>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

export default function AdminTransactionsPage() {
  const { data: session, isPending } = authClient.useSession();

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);

      const tokenResponse = await authClient.token();
      const token = tokenResponse?.data?.token;

      if (!token) {
        throw new Error("Authentication token not found. Please log in again.");
      }

      const response = await fetch(`${API_URL}/api/admin/payments`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load transactions.");
      }

      setTransactions(result.data || []);
    } catch (error) {
      console.error("Fetch transactions error:", error);
      toast.error(error.message || "Could not load transactions.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isPending && session) {
      fetchTransactions();
    }
  }, [isPending, session, fetchTransactions]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        !searchText ||
        String(transaction.userName || "")
          .toLowerCase()
          .includes(searchText) ||
        String(transaction.userEmail || "")
          .toLowerCase()
          .includes(searchText) ||
        String(transaction.planName || "")
          .toLowerCase()
          .includes(searchText);

      const matchesStatus =
        statusFilter === "all" ||
        String(transaction.paymentStatus || "").toLowerCase() === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [transactions, search, statusFilter]);

  const stats = useMemo(() => {
    const paidTransactions = transactions.filter(
      (item) => String(item.paymentStatus).toLowerCase() === "paid",
    );

    const pendingTransactions = transactions.filter(
      (item) => String(item.paymentStatus).toLowerCase() === "pending",
    );

    const totalRevenue = paidTransactions.reduce(
      (total, item) => total + Number(item.amount || 0),
      0,
    );

    return {
      total: transactions.length,
      paid: paidTransactions.length,
      pending: pendingTransactions.length,
      revenue: totalRevenue,
    };
  }, [transactions]);

  if (isPending) {
    return (
      <DashboardLayout role="admin">
        <div className="flex min-h-[50vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#C7F36B] border-t-transparent" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="admin">
      <div className="space-y-7 pb-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[#718F2E]">
              FINANCIAL OVERVIEW
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#172033] sm:text-3xl">
              Transactions
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Monitor payments and manage transaction records.
            </p>
          </div>

          <button
            onClick={fetchTransactions}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#172033] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#263650] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            title="Total Transactions"
            value={stats.total}
            subtitle="All recorded payments"
            icon={CreditCard}
            color="bg-blue-50 text-blue-600"
          />

          <SummaryCard
            title="Successful Payments"
            value={stats.paid}
            subtitle="Successfully completed"
            icon={ArrowDownLeft}
            color="bg-emerald-50 text-emerald-600"
          />

          <SummaryCard
            title="Pending Payments"
            value={stats.pending}
            subtitle="Awaiting confirmation"
            icon={Wallet}
            color="bg-amber-50 text-amber-600"
          />

          <SummaryCard
            title="Total Revenue"
            value={formatMoney(stats.revenue)}
            subtitle="Revenue from paid transactions"
            icon={DollarSign}
            color="bg-[#F1F7E6] text-[#718F2E]"
          />
        </div>

        {/* Transactions Section */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#172033]">
                Payment History
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {filteredTransactions.length} transaction
                {filteredTransactions.length !== 1 ? "s" : ""} found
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
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search customer or plan..."
                  className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#9BBE4B] focus:ring-2 focus:ring-[#C7F36B]/30 sm:w-64"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 outline-none focus:border-[#9BBE4B]"
              >
                <option value="all">All statuses</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="bg-gray-50/80">
                <tr className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Plan</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  Array.from({ length: 5 }).map((_, index) => (
                    <tr key={index}>
                      {Array.from({ length: 5 }).map((__, cellIndex) => (
                        <td key={cellIndex} className="px-6 py-5">
                          <div className="h-4 w-24 animate-pulse rounded bg-gray-100" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : filteredTransactions.length > 0 ? (
                  filteredTransactions.map((transaction) => (
                    <tr
                      key={transaction._id}
                      className="transition hover:bg-gray-50/70"
                    >
                      <td className="px-6 py-5">
                        <p className="font-semibold text-[#172033]">
                          {transaction.userName || "Unknown customer"}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {transaction.userEmail || "No email available"}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <span className="inline-flex rounded-lg bg-[#F1F7E6] px-3 py-1.5 text-xs font-semibold capitalize text-[#627D27]">
                          {transaction.planName || "Unknown plan"}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-sm text-gray-500">
                        {formatDate(transaction.paidAt)}
                      </td>

                      <td className="px-6 py-5">
                        <p className="font-bold text-[#172033]">
                          {formatMoney(
                            transaction.amount,
                            transaction.currency,
                          )}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <StatusBadge status={transaction.paymentStatus} />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-16 text-center">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
                        <CreditCard size={23} />
                      </div>

                      <h3 className="mt-4 font-semibold text-[#172033]">
                        No transactions found
                      </h3>

                      <p className="mt-1 text-sm text-gray-400">
                        Try changing your search or filter.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          {!loading && filteredTransactions.length > 0 && (
            <div className="flex flex-col gap-2 border-t border-gray-100 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-gray-400">
                Showing {filteredTransactions.length} of {transactions.length}{" "}
                transactions
              </p>

              <div className="flex items-center gap-1 text-xs font-medium text-gray-400">
                <ArrowUpRight size={14} />
                Live payment records
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
