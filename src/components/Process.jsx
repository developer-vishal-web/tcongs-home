// components/Process.jsx
import { AnimatedSection } from "./AnimatedSection";

const steps = [
  {
    label: "01",
    title: "Discovery & strategy",
    text: "We analyse your business, audience, and goals to define a clear roadmap.",
  },
  {
    label: "02",
    title: "Design & branding",
    text: "We craft UX, UI, and visual identity aligned with your brand and users.",
  },
  {
    label: "03",
    title: "Development & QA",
    text: "We build fast, secure, responsive solutions and rigorously test them.",
  },
  {
    label: "04",
    title: "Launch & growth",
    text: "We deploy, monitor, optimise, and support your ongoing growth.",
  },
];

export default function Process() {
  return (
    <AnimatedSection id="process">
      <div className="space-y-4 mb-8">
        <p className="text-[11px] font-semibold tracking-[0.25em] text-indigo-300 uppercase">
          Our process, your growth
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          From idea to scalable digital solution.
        </h2>
        <p className="text-sm text-slate-300 max-w-xl">
          A transparent workflow that keeps projects on track and stakeholders
          aligned—from discovery to launch and continuous optimisation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {steps.map((step, index) => (
          <div
            key={step.label}
            className="relative rounded-2xl bg-slate-900/80 border border-slate-800 p-4 shadow-lg shadow-black/40"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-indigo-500/20 border border-indigo-400/50 text-[11px] font-semibold text-indigo-200 mb-3">
              {step.label}
            </span>
            <h3 className="text-sm font-semibold text-slate-50 mb-1">
              {step.title}
            </h3>
            <p className="text-xs text-slate-300">{step.text}</p>
            {index < steps.length - 1 && (
              <span className="hidden md:block absolute -right-3 top-1/2 h-px w-6 bg-slate-700" />
            )}
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}