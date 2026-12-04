"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GraduationCap,
  LayoutDashboard,
  Search,
  FileText,
  BookOpen,
  PlusCircle,
  Users,
  ClipboardCheck,
  CreditCard,
  Settings,
  UserRound,
  ShieldCheck,
  ChevronLeft,
} from "lucide-react";

const navigation = {
  student: [
    { label: "Overview", href: "/student/dashboard", icon: LayoutDashboard },
    { label: "Find Tuitions", href: "/tuitions", icon: Search },
    { label: "My Applications", href: "/student/applications", icon: FileText },
    { label: "My Learning", href: "/student/learning", icon: BookOpen },
  ],
  tutor: [
    { label: "Overview", href: "/tutor/dashboard", icon: LayoutDashboard },
    { label: "My Tuitions", href: "/tutor/tuitions", icon: BookOpen },
    {
      label: "Post a Tuition",
      href: "/tutor/tuitions/create",
      icon: PlusCircle,
    },
    { label: "Applications", href: "/tutor/applications", icon: FileText },
  ],
  admin: [
    { label: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Users", href: "/admin/users", icon: Users },
    {
      label: "Tuition Approvals",
      href: "/admin/tuitions",
      icon: ClipboardCheck,
    },
    { label: "Transactions", href: "/admin/transactions", icon: CreditCard },
  ],
};

const roleDetails = {
  student: { title: "Student Portal", icon: GraduationCap },
  tutor: { title: "Tutor Portal", icon: BookOpen },
  admin: { title: "Admin Panel", icon: ShieldCheck },
};

export default function DashboardSidebar({ role = "student" }) {
  const pathname = usePathname();

  const menu = navigation[role] || navigation.student;
  const details = roleDetails[role] || roleDetails.student;
  const RoleIcon = details.icon;

  return (
    <aside className="sticky top-0 h-screen w-[270px] bg-[#10182B] text-white flex flex-col shrink-0 overflow-y-auto">
      <div className="h-[82px] min-h-[82px] px-6 flex items-center border-b border-white/10">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#C7F36B] flex items-center justify-center">
            <GraduationCap size={25} className="text-[#10182B]" />
          </div>

          <div>
            <p className="text-xl font-extrabold tracking-tight">
              Mentor<span className="text-[#C7F36B]">Lagbe</span>
            </p>
            <p className="text-[10px] uppercase tracking-[2px] text-gray-400">
              Learning Platform
            </p>
          </div>
        </Link>
      </div>

      <div className="px-5 pt-7 pb-4">
        <div className="flex items-center gap-3 rounded-xl bg-white/[0.06] border border-white/[0.07] p-3">
          <div className="w-10 h-10 rounded-lg bg-[#C7F36B]/15 flex items-center justify-center">
            <RoleIcon size={20} className="text-[#C7F36B]" />
          </div>

          <div>
            <p className="text-sm font-semibold">{details.title}</p>
            <p className="text-xs text-gray-400 capitalize">{role} account</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4">
        <p className="px-3 mb-4 text-[10px] font-bold uppercase tracking-[2px] text-gray-500">
          Workspace
        </p>

        <div className="space-y-1.5">
          {menu.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? "bg-[#C7F36B] text-[#10182B] shadow-lg shadow-[#C7F36B]/10"
                    : "text-gray-400 hover:text-white hover:bg-white/[0.06]"
                }`}
              >
                <Icon size={19} strokeWidth={active ? 2.5 : 2} />
                <span>{item.label}</span>

                {active && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#10182B]" />
                )}
              </Link>
            );
          })}
        </div>

        <p className="px-3 mt-9 mb-4 text-[10px] font-bold uppercase tracking-[2px] text-gray-500">
          Account
        </p>

        <Link
          href={`/${role}/profile`}
          className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${
            pathname === `/${role}/profile`
              ? "bg-[#C7F36B] text-[#10182B]"
              : "text-gray-400 hover:text-white hover:bg-white/[0.06]"
          }`}
        >
          <UserRound size={19} />
          My Profile
        </Link>

        <Link
          href={`/${role}/settings`}
          className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${
            pathname === `/${role}/settings`
              ? "bg-[#C7F36B] text-[#10182B]"
              : "text-gray-400 hover:text-white hover:bg-white/[0.06]"
          }`}
        >
          <Settings size={19} />
          Settings
        </Link>
      </nav>

      <div className="p-4 border-t border-white/10">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/[0.06] transition"
        >
          <ChevronLeft size={19} />
          Back to Website
        </Link>
      </div>
    </aside>
  );
}
