// components/Testimonials.jsx
import { AnimatedSection } from "./AnimatedSection";

const testimonials = [
  {
    name: "Anjali Sharma",
    role: "Marketing Lead, Retail Brand",
    text: "Tcongs Infotech redesigned our website with a strong focus on UX and performance, helping us grow qualified leads and launch faster.",
  },
  {
    name: "Rahul Verma",
    role: "Founder, SaaS Startup",
    text: "The team delivered a clean, responsive web app on time and supported analytics, optimisation, and ongoing improvements.",
  },
];

export default function Testimonials() {
  return (
    <AnimatedSection id="testimonials">
      <div className="space-y-4 mb-6">
        <p className="text-[11px] font-semibold tracking-[0.25em] text-indigo-300 uppercase">
          Testimonials
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          What our clients say.
        </h2>
        <p className="text-sm text-slate-300 max-w-xl">
          We partner with teams across industries to build digital products that
          are easy to use, simple to maintain, and ready to grow.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {testimonials.map((t) => (
          <article
            key={t.name}
            className="rounded-3xl bg-slate-900/80 border border-slate-800 p-5 shadow-lg shadow-black/40"
          >
            <p className="text-xs text-slate-300 mb-4">“{t.text}”</p>
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <div>
                <p className="font-semibold text-slate-100">{t.name}</p>
                <p>{t.role}</p>
              </div>
              <div className="flex items-center gap-1 text-xs text-emerald-300">
                ★ ★ ★ ★ ★
              </div>
            </div>
          </article>
        ))}
      </div>
    </AnimatedSection>
  );
}