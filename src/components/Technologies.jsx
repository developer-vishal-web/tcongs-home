// components/Technologies.jsx
import { AnimatedSection } from "./AnimatedSection";

const tech = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "Tailwind CSS",
  "REST APIs",
  "Cloud & DevOps",
];

export default function Technologies() {
  return (
    <AnimatedSection id="technologies">
      <div className="space-y-4 mb-6">
        <p className="text-[11px] font-semibold tracking-[0.25em] text-indigo-300 uppercase">
          Technologies
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Modern stack for high-performing products.
        </h2>
        <p className="text-sm text-slate-300 max-w-xl">
          We combine frontend, backend, and infrastructure tools to deliver
          secure, scalable, and maintainable digital experiences.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        {tech.map((item) => (
          <span
            key={item}
            className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-[11px] font-medium text-slate-200 hover:border-indigo-400 hover:text-indigo-200 transition"
          >
            {item}
          </span>
        ))}
      </div>
    </AnimatedSection>
  );
}