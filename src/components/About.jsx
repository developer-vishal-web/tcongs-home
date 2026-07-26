// components/About.jsx
import { AnimatedSection } from "./AnimatedSection";

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-900/70 border border-slate-800 px-3 py-2">
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className="text-sm font-semibold text-slate-50">{value}</p>
    </div>
  );
}

export default function About() {
  return (
    <AnimatedSection id="about">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        <div className="space-y-3">
          <p className="text-[11px] font-semibold tracking-[0.25em] text-indigo-300 uppercase">
            About us
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Web & app development partner for scaling brands.
          </h2>
          <p className="text-sm text-slate-300">
            Tcongs Infotech empowers global brands with expertise in custom web
            development, e‑commerce optimisation, digital marketing, and growth
            consultancy—all under one roof.
          </p>
          <p className="text-sm text-slate-300">
            We focus on complete business solutions, not just code. From idea
            validation, UX and UI, and development, to launch and performance
            tracking, we help you build, scale, and continually improve.
          </p>
          <div className="flex flex-wrap gap-3 text-[11px] text-slate-400">
            <span>USA • Canada • Dubai • India</span>
            <span>Web, apps, e‑commerce & marketing</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-5 shadow-lg shadow-black/40">
            <h3 className="text-sm font-semibold mb-2 text-slate-50">
              Why teams choose us
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>• Client-centric approach with clear communication.</li>
              <li>• Modern, battle-tested technology stack.</li>
              <li>• Performance, accessibility, and SEO in every build.</li>
              <li>• Ongoing support to keep solutions relevant and stable.</li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs text-slate-300">
            <Stat label="Projects delivered" value="50+" />
            <Stat label="Industries served" value="10+" />
            <Stat label="Regions" value="4+" />
            <Stat label="Client satisfaction" value="High" />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}