// components/Footer.jsx
export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-indigo-500 text-white text-[11px] font-semibold">
            T
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-semibold text-slate-100">Tcongs Infotech</span>
            <span>Web & App Development • Digital Solutions</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span>© {new Date().getFullYear()} Tcongs Infotech. All rights reserved.</span>
          <span className="hidden md:inline-block">
            Mumbai, India • Serving clients worldwide.
          </span>
        </div>
        <div className="flex gap-3">
          <a href="#" className="hover:text-indigo-300">LinkedIn</a>
          <a href="#" className="hover:text-indigo-300">Company</a>
          <a href="#" className="hover:text-indigo-300">Connect</a>
        </div>
      </div>
    </footer>
  );
}