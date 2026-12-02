import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Sparkles,
} from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-brand py-16 md:py-20">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-32 -top-40 -z-10 size-[420px] rounded-full border-[70px] border-white/[0.04]" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 size-[380px] rounded-full bg-accent/10 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04] px-6 py-12 text-center backdrop-blur-sm sm:px-10 md:py-16">
          <div className="pointer-events-none absolute right-0 top-0 size-40 rounded-full bg-accent/5 blur-3xl" />

          {/* Label */}
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-xs font-bold text-accent">
            <Sparkles size={14} />
            YOUR JOURNEY STARTS HERE
          </div>

          {/* Heading */}
          <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Your next chapter starts with the
            <span className="text-accent"> right mentor.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
            Whether you want to achieve more as a student or inspire others as a
            tutor, MentorLagbe is where your journey moves forward.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/tuitions"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-sm font-bold !text-brand transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover sm:w-auto"
            >
              Find a Tutor
              <ArrowUpRight size={17} />
            </Link>

            <Link
              href="/become-a-tutor"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-bold !text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-white/10 sm:w-auto"
            >
              Become a Tutor
              <ArrowRight size={17} />
            </Link>
          </div>

          {/* Bottom Trust Note */}
          <div className="mt-9 flex items-center justify-center gap-2 text-xs font-medium text-white/45">
            <GraduationCap size={17} className="text-accent" />
            <span>One platform. Two journeys. Endless possibilities.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
