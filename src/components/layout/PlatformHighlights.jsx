import {
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const highlights = [
  {
    number: "01",
    icon: GraduationCap,
    title: "Find the right tutor",
    description:
      "Discover tutors who understand your learning goals and help you move forward with confidence.",
    accent: "bg-accent/30 text-brand",
  },
  {
    number: "02",
    icon: BookOpen,
    title: "Learning that fits you",
    description:
      "Explore tuition opportunities that match your preferred subjects, schedule, and academic needs.",
    accent: "bg-info-bg text-info",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "A trusted experience",
    description:
      "Connect through a structured platform designed to make the tutoring journey more organized.",
    accent: "bg-success-bg text-success",
  },
];

export default function PlatformHighlights() {
  return (
    <section className="relative bg-white py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-surface-muted px-4 py-2 text-xs font-bold text-secondary">
            <Sparkles size={14} className="text-[#83B52F]" />
            WHY MENTORLAGBE
          </div>

          <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-brand sm:text-4xl lg:text-5xl">
            More than just finding
            <span className="block text-[#83B52F]">a tutor.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-secondary sm:text-base">
            The right guidance can change everything. We make it easier to
            discover opportunities, connect with tutors, and focus on what
            matters most — your growth.
          </p>
        </div>

        {/* Highlight Cards */}
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group relative overflow-hidden rounded-3xl border border-border bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4E5B5] hover:shadow-[0_18px_45px_rgba(16,24,43,0.07)] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex size-14 items-center justify-center rounded-2xl ${item.accent}`}
                  >
                    <Icon size={26} strokeWidth={1.8} />
                  </div>

                  <span className="font-heading text-sm font-bold tracking-widest text-muted">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-9 text-xl font-bold tracking-tight text-brand sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-4 min-h-[76px] text-sm leading-7 text-secondary">
                  {item.description}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-border pt-5">
                  <span className="text-xs font-bold text-secondary transition-colors group-hover:text-brand">
                    Explore possibilities
                  </span>

                  <span className="flex size-9 items-center justify-center rounded-full bg-white text-brand transition-all duration-300 group-hover:bg-accent group-hover:translate-x-1">
                    <ArrowUpRight size={18} />
                  </span>
                </div>

                {/* Decorative Shape */}
                <div className="pointer-events-none absolute -bottom-12 -right-12 size-32 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
              </article>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <div className="mt-12 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
          <div className="flex -space-x-2">
            <span className="flex size-9 items-center justify-center rounded-full border-2 border-white bg-[#E9F1D9] text-brand">
              <GraduationCap size={17} />
            </span>
            <span className="flex size-9 items-center justify-center rounded-full border-2 border-white bg-[#E4EDF9] text-info">
              <BookOpen size={16} />
            </span>
            <span className="flex size-9 items-center justify-center rounded-full border-2 border-white bg-[#E5F5EB] text-success">
              <ShieldCheck size={16} />
            </span>
          </div>

          <p className="text-sm text-secondary">
            <span className="font-bold text-brand">One platform.</span> More
            possibilities for your learning journey.
          </p>
        </div>
      </div>
    </section>
  );
}
