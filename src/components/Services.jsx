// components/Services.jsx
import { motion } from "framer-motion";
import { AnimatedSection } from "./AnimatedSection";

const listVariants = {
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const services = [
  {
    emoji: "💻",
    badge: "Web & App",
    title: "Web & App Development",
    text: "High-performing websites and web apps designed to convert and scale.",
  },
  {
    emoji: "⚙️",
    badge: "Software",
    title: "Custom Software",
    text: "Tailored solutions to automate processes and support business growth.",
  },
  {
    emoji: "🛒",
    badge: "E‑commerce",
    title: "E‑commerce Solutions",
    text: "Conversion-focused stores, marketplace optimisation, and growth tactics.",
  },
  {
    emoji: "📈",
    badge: "Marketing",
    title: "Digital Marketing",
    text: "SEO, campaigns, and performance marketing for measurable results.",
  },
  {
    emoji: "🎨",
    badge: "Branding",
    title: "Branding & UI/UX",
    text: "Memorable identities and interfaces that users love to interact with.",
  },
  {
    emoji: "🚀",
    badge: "Growth",
    title: "Business Growth",
    text: "Strategy, analytics, and optimisation to help you grow sustainably.",
  },
];

export default function Services() {
  return (
    <AnimatedSection id="services">
      <div className="flex flex-col md:flex-row items-start justify-between gap-8 mb-8">
        <div className="md:w-1/3 space-y-3">
          <p className="text-[11px] font-semibold tracking-[0.25em] text-indigo-300 uppercase">
            We are great at
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-50">
            Digital solutions & development services.
          </h2>
          <p className="text-sm text-slate-300">
            Scalable solutions for modern businesses—from idea validation to
            full launch and growth.
          </p>
        </div>
        <div className="md:w-1/3 flex flex-col gap-2 text-[11px] text-slate-400">
          <span>Web, app, e‑commerce, marketing & growth consultancy.</span>
          <span>Optimised for speed, stability, and real business outcomes.</span>
        </div>
      </div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5"
        variants={listVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {services.map((item) => (
          <motion.article
            key={item.title}
            variants={cardVariants}
            whileHover={{
              y: -4,
              scale: 1.02,
              boxShadow: "0 24px 50px rgba(15,23,42,0.9)",
            }}
            transition={{ duration: 0.25 }}
            className="group rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-indigo-400/70 p-4 flex flex-col gap-3 shadow-lg shadow-black/50"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-800 text-sm">
                {item.emoji}
              </span>
              <span className="inline-flex px-2 py-1 rounded-full bg-slate-800 text-[11px] text-slate-300">
                {item.badge}
              </span>
            </div>
            <h3 className="text-sm font-semibold text-slate-50 group-hover:text-indigo-100">
              {item.title}
            </h3>
            <p className="text-xs text-slate-300">{item.text}</p>
          </motion.article>
        ))}
      </motion.div>
    </AnimatedSection>
  );
}