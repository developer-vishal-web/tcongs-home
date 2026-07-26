// components/Hero.jsx
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut", delay: 0.2 },
  },
};

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-4 pt-10 pb-16 md:pb-24 flex flex-col md:flex-row items-center gap-12">
      <motion.div
        className="md:w-1/2 space-y-5"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <p className="text-[11px] font-semibold tracking-[0.25em] text-indigo-300 uppercase">
          Web, app & growth solutions
        </p>
        <h1 className="text-3xl md:text-[2.7rem] font-semibold tracking-tight leading-tight">
          Energetic digital experiences
          <span className="block text-indigo-300">
            that move your business forward.
          </span>
        </h1>
        <p className="text-sm md:text-base text-slate-300 max-w-lg">
          Tcongs Infotech partners with brands across USA, Canada, Dubai & India
          to build high-converting websites, web apps, and growth campaigns
          that feel premium, perform reliably, and scale with your ambitions.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-5 py-3 rounded-full bg-indigo-500 text-xs font-semibold text-white shadow-md shadow-indigo-500/40 hover:bg-indigo-400 transition"
          >
            Schedule a strategy call
          </motion.a>
          <motion.a
            href="#services"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="px-5 py-3 rounded-full border border-slate-700 text-xs font-semibold text-slate-200 hover:border-indigo-400 hover:text-indigo-200 transition"
          >
            Explore services
          </motion.a>
        </div>

        <div className="flex flex-wrap gap-3 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/70 border border-slate-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Web, app & marketing solutions
          </span>
          <span className="px-3 py-1 rounded-full bg-slate-900/70 border border-slate-700">
            USA • Canada • Dubai • India
          </span>
        </div>
      </motion.div>

      <motion.div
        className="md:w-1/2"
        variants={cardVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="relative w-full max-w-md mx-auto">
          <motion.div
            className="rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl shadow-black/60 p-5"
            whileHover={{ scale: 1.02, boxShadow: "0 25px 60px rgba(15,23,42,0.8)" }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-4">
              <div className="space-y-1">
                <p className="text-[11px] text-slate-400">Active initiatives</p>
                <p className="text-sm font-semibold text-slate-100">
                  Web & App Development
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-emerald-400 font-medium">
                  Growth focused
                </p>
                <p className="text-[11px] text-slate-500">Scalable solutions</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 mb-4">
              “Tcongs Infotech helped us design, build, and launch a
              high-performing digital product—from UX to deployment and
              optimisation, the process was energetic yet structured.”
            </p>
            <div className="flex justify-between items-center text-[11px] text-slate-400">
              <span>Retail • SaaS • E‑commerce</span>
              <span>Responsive • SEO-ready • Secure</span>
            </div>
          </motion.div>

          <motion.div
            className="absolute -bottom-6 -left-8 h-28 w-28 rounded-3xl bg-indigo-500/30 blur-2xl"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <motion.div
            className="absolute -top-4 -right-10 h-20 w-20 rounded-full bg-indigo-300/20 border border-indigo-400/40"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          />
        </div>
      </motion.div>
    </section>
  );
}