import Link from "next/link";
import { ArrowUpRight, Menu, GraduationCap } from "lucide-react";

import Button from "@/components/ui/Button";

const navLinks = [
  { label: "Find Tutors", href: "/tuitions" },
  { label: "Become a Tutor", href: "/become-a-tutor" },
  { label: "How It Works", href: "#how-it-works" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex size-10 items-center justify-center rounded-xl bg-brand text-accent">
            <GraduationCap size={23} strokeWidth={2.2} />
          </span>

          <span className="font-heading text-xl font-extrabold tracking-tight text-brand">
            Mentor<span className="text-[#8BBF35]">Lagbe</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-secondary transition-colors hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 sm:flex">
          <Link
            href="/login"
            className="px-3 py-2 text-sm font-semibold text-brand transition-colors hover:text-[#8BBF35]"
          >
            Log in
          </Link>

          <Button variant="accent" size="md" className="rounded-full">
            <Link href="/register" className="flex items-center gap-2">
              Get Started <ArrowUpRight size={16} />
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Button - temporary */}
        <button
          type="button"
          aria-label="Open navigation menu"
          className="flex size-10 items-center justify-center rounded-xl border border-border text-brand sm:hidden"
        >
          <Menu size={21} />
        </button>
      </nav>
    </header>
  );
}
