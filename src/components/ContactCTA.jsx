// components/ContactCTA.jsx
import { AnimatedSection } from "./AnimatedSection";

export default function ContactCTA() {
  return (
    <AnimatedSection id="contact">
      <div className="rounded-[28px] bg-linear-to-r from-indigo-500 to-violet-500 px-6 py-10 md:px-10 md:py-12 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-indigo-500/40">
        <div className="space-y-3 md:w-2/3">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Let’s build something you’ll be proud of.
          </h2>
          <p className="text-sm md:text-base text-indigo-100 max-w-lg">
            Share your requirements and we’ll respond with a tailored proposal,
            clear timelines, and the right technology roadmap for your business.
          </p>
          <ul className="text-[11px] text-indigo-100 space-y-1">
            <li>• You’ll hear from us within one business day.</li>
            <li>• We’ll understand your goals and challenges.</li>
            <li>• You’ll receive transparent pricing and scope.</li>
          </ul>
        </div>

        <div className="w-full md:w-auto flex flex-col gap-3">
          <a
            href="mailto:info@tcongsinfotech.com"
            className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-white text-indigo-700 text-xs font-semibold hover:bg-indigo-50 transition"
          >
            Request a project strategy
          </a>
          <p className="text-[11px] text-indigo-100">
            Prefer a form? Use the contact page on our official website and our
            team will guide you through the next steps.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}