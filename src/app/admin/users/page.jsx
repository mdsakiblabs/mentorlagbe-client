"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  Users,
  ShieldCheck,
  GraduationCap,
  BriefcaseBusiness,
  RefreshCw,
  ChevronDown,
} from "lucide-react";
import toast from "react-hot-toast";

import { authClient } from "@/lib/auth-client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const roleStyles = {
  admin: "bg-purple-100 text-purple-700",
  tutor: "bg-blue-100 text-blue-700",
  student: "bg-emerald-100 text-emerald-700",
};

const roleIcons = {
  admin: ShieldCheck,
  tutor: BriefcaseBusiness,
  student: GraduationCap,
};

function formatDate(date) {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function AdminUsersPage() {
  const { data: session, isPending } = authClient.useSession();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [updatingId, setUpdatingId] = useState(null);
  const [selectedRoles, setSelectedRoles] = useState({});

  const loadUsers = useCallback(async () => {
    try {
      setLoading(true);

      const tokenResponse = await authClient.token();
      const token = tokenResponse?.data?.token;

      if (!token) {
        throw new Error("Authentication token not found. Please login again.");
      }

      const response = await fetch(`${API_URL}/api/admin/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load users.");
      }

      setUsers(result.data || []);
    } catch (error) {
      console.error("Admin users error:", error);
      toast.error(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isPending && session?.user) {
      loadUsers();
    }
  }, [isPending, session, loadUsers]);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        user.name?.toLowerCase().includes(searchValue) ||
        user.email?.toLowerCase().includes(searchValue);

      const matchesRole = roleFilter === "all" || user.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  const updateRole = async (user) => {
    const newRole = selectedRoles[user._id];

    if (!newRole || newRole === user.role) {
      return;
    }

    if (user.email === session?.user?.email) {
      toast.error("You cannot change your own admin role.");
      return;
    }

    try {
      setUpdatingId(user._id);

      const tokenResponse = await authClient.token();
      const token = tokenResponse?.data?.token;

      if (!token) {
        throw new Error("Authentication token not found.");
      }

      const response = await fetch(
        `${API_URL}/api/admin/users/${user._id}/role`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          credentials: "include",
          body: JSON.stringify({ role: newRole }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to update user role.");
      }

      setUsers((previousUsers) =>
        previousUsers.map((item) =>
          item._id === user._id ? { ...item, role: newRole } : item,
        ),
      );

      setSelectedRoles((previous) => {
        const updated = { ...previous };
        delete updated[user._id];
        return updated;
      });

      toast.success("User role updated successfully.");
    } catch (error) {
      console.error("Role update error:", error);
      toast.error(error.message || "Could not update user role.");
    } finally {
      setUpdatingId(null);
    }
  };

  const stats = [
    {
      label: "Total Users",
      value: users.length,
      icon: Users,
      color: "bg-[#EAF2FF] text-[#356AE6]",
    },
    {
      label: "Students",
      value: users.filter((user) => user.role === "student").length,
      icon: GraduationCap,
      color: "bg-[#E8F8EF] text-[#15945A]",
    },
    {
      label: "Tutors",
      value: users.filter((user) => user.role === "tutor").length,
      icon: BriefcaseBusiness,
      color: "bg-[#FFF3E5] text-[#D97706]",
    },
    {
      label: "Admins",
      value: users.filter((user) => user.role === "admin").length,
      icon: ShieldCheck,
      color: "bg-[#F2EAFE] text-[#8250C4]",
    },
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
              User Management
            </h1>
            <p className="mt-2 text-sm text-[#718096]">
              Manage registered accounts and control user roles.
            </p>
          </div>

          <button
            onClick={loadUsers}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E4E8EF] bg-white px-4 py-2.5 text-sm font-semibold text-[#344054] transition hover:bg-[#F7F8FA] disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-[#E9ECF1] bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[#718096]">
                      {item.label}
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
          <div className="border-b border-[#EDF0F4] p-5 sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#172033]">All Users</h2>
                <p className="mt-1 text-sm text-[#718096]">
                  {filteredUsers.length} users found
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#98A2B3]"
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search name or email..."
                    className="w-full rounded-xl border border-[#E4E8EF] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#3157D5] sm:w-64"
                  />
                </div>

                <div className="relative">
                  <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-[#E4E8EF] bg-white py-2.5 pl-4 pr-10 text-sm font-medium text-[#344054] outline-none focus:border-[#3157D5] sm:w-40"
                  >
                    <option value="all">All Roles</option>
                    <option value="student">Students</option>
                    <option value="tutor">Tutors</option>
                    <option value="admin">Admins</option>
                  </select>
                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#718096]"
                  />
                </div>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="flex min-h-64 items-center justify-center">
              <div className="flex items-center gap-3 text-sm font-medium text-[#718096]">
                <RefreshCw size={18} className="animate-spin" />
                Loading users...
              </div>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1F4F9] text-[#718096]">
                <Users size={26} />
              </div>
              <h3 className="mt-4 font-semibold text-[#172033]">
                No users found
              </h3>
              <p className="mt-1 text-sm text-[#718096]">
                Try changing your search or role filter.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead>
                  <tr className="bg-[#F8F9FB] text-xs font-semibold uppercase tracking-wider text-[#718096]">
                    <th className="px-6 py-4">User</th>
                    <th className="px-6 py-4">Current Role</th>
                    <th className="px-6 py-4">Joined</th>
                    <th className="px-6 py-4">Change Role</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#EDF0F4]">
                  {filteredUsers.map((user) => {
                    const currentRole = user.role || "student";
                    const RoleIcon = roleIcons[currentRole] || Users;
                    const selectedRole = selectedRoles[user._id] || currentRole;
                    const isSelf = user.email === session?.user?.email;

                    return (
                      <tr
                        key={user._id}
                        className="transition hover:bg-[#FAFBFD]"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            {user.image ? (
                              <img
                                src={user.image}
                                alt={user.name || "User"}
                                className="h-10 w-10 rounded-full object-cover"
                              />
                            ) : (
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF0FF] text-sm font-bold text-[#3157D5]">
                                {user.name?.charAt(0)?.toUpperCase() || "U"}
                              </div>
                            )}

                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-[#172033]">
                                {user.name || "Unnamed User"}
                              </p>
                              <p className="mt-1 truncate text-xs text-[#8490A3]">
                                {user.email}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${roleStyles[currentRole] || "bg-gray-100 text-gray-700"}`}
                          >
                            <RoleIcon size={13} />
                            {currentRole}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-sm text-[#718096]">
                          {formatDate(user.createdAt)}
                        </td>

                        <td className="px-6 py-4">
                          <select
                            value={selectedRole}
                            disabled={isSelf || updatingId === user._id}
                            onChange={(e) =>
                              setSelectedRoles((previous) => ({
                                ...previous,
                                [user._id]: e.target.value,
                              }))
                            }
                            className="rounded-lg border border-[#E4E8EF] bg-white px-3 py-2 text-sm capitalize text-[#344054] outline-none focus:border-[#3157D5] disabled:cursor-not-allowed disabled:bg-gray-100"
                          >
                            <option value="student">Student</option>
                            <option value="tutor">Tutor</option>
                            <option value="admin">Admin</option>
                          </select>
                          {isSelf && (
                            <p className="mt-1 text-xs text-[#98A2B3]">
                              Your account
                            </p>
                          )}
                        </td>

                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => updateRole(user)}
                            disabled={
                              isSelf ||
                              selectedRole === currentRole ||
                              updatingId === user._id
                            }
                            className="rounded-lg bg-[#3157D5] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2445B8] disabled:cursor-not-allowed disabled:bg-[#D9DFEA] disabled:text-[#8490A3]"
                          >
                            {updatingId === user._id ? "Saving..." : "Save"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
