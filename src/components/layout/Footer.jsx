import Link from "next/link";
import { ArrowUpRight, GraduationCap, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
  Platform: [
    { label: "Find a Tutor", href: "/tuitions" },
    { label: "Become a Tutor", href: "/become-a-tutor" },
    { label: "How It Works", href: "/#how-it-works" },
  ],
  Resources: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Help Center", href: "/help" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#10182B] text-white">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-8 md:px-8 md:pt-20">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#C7F36B] text-[#10182B]">
                <GraduationCap size={23} />
              </span>

              <span className="text-xl font-extrabold tracking-tight">
                Mentor<span className="text-[#C7F36B]">Lagbe</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
              Connecting ambitious students with passionate tutors. Find the
              right guidance and take the next step in your learning journey.
            </p>

            <p className="mt-6 text-sm font-medium text-[#C7F36B]">
              Learn. Grow. Succeed.
            </p>
          </div>

          {/* Navigation */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-sm font-bold tracking-wide text-white">
                {heading}
              </h3>

              <ul className="mt-5 space-y-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/55 transition hover:text-[#C7F36B]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold tracking-wide text-white">
              Get in Touch
            </h3>

            <div className="mt-5 space-y-4 text-sm text-white/55">
              <div className="flex items-start gap-3">
                <Mail size={17} className="mt-0.5 shrink-0 text-[#C7F36B]" />
                <span>support@mentorlagbe.com</span>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={17} className="mt-0.5 shrink-0 text-[#C7F36B]" />
                <span>Contact support for assistance</span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#C7F36B]" />
                <span>Bangladesh</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col gap-4 pt-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MentorLagbe. All rights reserved.</p>

          <div className="flex items-center gap-5">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>

            <Link href="/terms" className="transition hover:text-white">
              Terms of Service
            </Link>
          </div>

          <p className="font-medium text-white/55">Made for better learning.</p>
        </div>
      </div>
    </footer>
  );
}
