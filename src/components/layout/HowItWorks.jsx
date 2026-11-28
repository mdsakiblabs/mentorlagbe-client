import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Search,
  Send,
  UserRound,
  Users,
} from "lucide-react";

const studentSteps = [
  {
    number: "01",
    icon: Search,
    title: "Explore tuitions",
    description:
      "Browse available tuition opportunities and discover the right match for your learning goals.",
  },
  {
    number: "02",
    icon: Send,
    title: "Send your application",
    description:
      "Choose a suitable tuition and submit your application to express your interest.",
  },
  {
    number: "03",
    icon: Users,
    title: "Connect with a tutor",
    description:
      "Get connected with your selected tutor and take the next step in your learning journey.",
  },
];

const tutorSteps = [
  {
    number: "01",
    icon: UserRound,
    title: "Create your profile",
    description:
      "Build your tutor profile and share your educational background, expertise, and experience.",
  },
  {
    number: "02",
    icon: BookOpen,
    title: "Discover opportunities",
    description:
      "Explore tuition requests that align with your subject expertise and teaching preferences.",
  },
  {
    number: "03",
    icon: GraduationCap,
    title: "Start teaching",
    description:
      "Apply for suitable opportunities and begin making a meaningful difference in students' lives.",
  },
];

function JourneyPanel({ title, subtitle, steps, dark = false }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[28px] border p-7 sm:p-9 ${
        dark
          ? "border-brand bg-brand text-white"
          : "border-border bg-background text-brand"
      }`}
    >
      {dark && (
        <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-accent/10 blur-[70px]" />
      )}

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p
              className={`text-xs font-bold uppercase tracking-[0.18em] ${
                dark ? "text-accent" : "text-[#83B52F]"
              }`}
            >
              {subtitle}
            </p>

            <h3
              className={`mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl ${
                dark ? "text-white" : "text-brand"
              }`}
            >
              {title}
            </h3>
          </div>

          <div
            className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${
              dark ? "bg-white/10 text-accent" : "bg-accent/30 text-brand"
            }`}
          >
            {dark ? <GraduationCap size={25} /> : <BookOpen size={24} />}
          </div>
        </div>

        <div className="mt-10 space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;

            return (
              <div key={step.number} className="relative flex gap-5">
                {/* Connecting Line */}
                {!isLast && (
                  <div
                    className={`absolute left-[21px] top-12 h-[calc(100%+16px)] w-px ${
                      dark ? "bg-white/15" : "bg-border-strong"
                    }`}
                  />
                )}

                {/* Step Icon */}
                <div
                  className={`relative z-10 flex size-[44px] shrink-0 items-center justify-center rounded-xl ${
                    dark
                      ? "border border-white/10 bg-white/10 text-accent"
                      : "border border-border bg-white text-brand"
                  }`}
                >
                  <Icon size={20} strokeWidth={1.8} />
                </div>

                {/* Step Content */}
                <div className="flex-1 pb-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`text-[10px] font-bold tracking-widest ${
                        dark ? "text-accent" : "text-[#83B52F]"
                      }`}
                    >
                      STEP {step.number}
                    </span>

                    {index === 0 && (
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                          dark
                            ? "bg-accent/15 text-accent"
                            : "bg-accent/30 text-brand"
                        }`}
                      >
                        GET STARTED
                      </span>
                    )}
                  </div>

                  <h4
                    className={`mt-2 text-lg font-bold ${
                      dark ? "text-white" : "text-brand"
                    }`}
                  >
                    {step.title}
                  </h4>

                  <p
                    className={`mt-2 max-w-sm text-sm leading-7 ${
                      dark ? "text-white/60" : "text-secondary"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>

                <span
                  className={`hidden self-start text-sm font-bold sm:block ${
                    dark ? "text-white/20" : "text-muted"
                  }`}
                >
                  {step.number}
                </span>
              </div>
            );
          })}
        </div>

        <div
          className={`mt-9 flex items-center gap-2 border-t pt-6 text-xs font-semibold ${
            dark
              ? "border-white/10 text-white/65"
              : "border-border text-secondary"
          }`}
        >
          <CheckCircle2
            size={16}
            className={dark ? "text-accent" : "text-success"}
          />
          A simple journey, designed around your goals.
        </div>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-white py-10"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-surface-muted px-4 py-2 text-xs font-bold text-secondary">
            <Users size={14} className="text-[#83B52F]" />
            SIMPLE BY DESIGN
          </span>

          <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-brand sm:text-4xl lg:text-5xl">
            Getting started is
            <span className="block text-[#83B52F]">easier than you think.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-secondary sm:text-base">
            Whether you're looking for guidance or ready to share your
            knowledge, your journey with MentorLagbe starts with just a few
            simple steps.
          </p>
        </div>

        {/* Journey Panels */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-7">
          <JourneyPanel
            title="For Students"
            subtitle="Find your guidance"
            steps={studentSteps}
          />

          <JourneyPanel
            title="For Tutors"
            subtitle="Share your knowledge"
            steps={tutorSteps}
            dark
          />
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
          <p className="text-sm font-medium text-secondary">
            Ready to take your next step?
          </p>

          <a
            href="/register"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-brand transition-all hover:bg-accent-hover"
          >
            Join MentorLagbe <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
