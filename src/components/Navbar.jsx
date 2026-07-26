// components/Navbar.jsx
export default function Navbar() {
  return (
    <header className="sticky top-0 z-30">
      <nav className="max-w-6xl mx-auto mt-4 mb-2 flex items-center justify-between rounded-full bg-slate-900/70 backdrop-blur border border-slate-800 px-5 py-3 shadow-lg shadow-black/40">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500 text-white text-sm font-semibold shadow-md shadow-indigo-500/40">
            T
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-semibold text-sm tracking-tight">
              Tcongs Infotech
            </span>
            <span className="text-[11px] text-slate-400">
              Web & App Development Company
            </span>
          </div>
        </div>

        <ul className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-300">
          <li><a href="#services" className="hover:text-white">Services</a></li>
          <li><a href="#about" className="hover:text-white">About</a></li>
          <li><a href="#process" className="hover:text-white">Process</a></li>
          <li><a href="#technologies" className="hover:text-white">Technologies</a></li>
          <li><a href="#testimonials" className="hover:text-white">Testimonials</a></li>
          <li><a href="#contact" className="hover:text-white">Contact</a></li>
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex px-4 py-2 rounded-full bg-indigo-500 text-xs font-semibold text-white hover:bg-indigo-400 transition shadow-md shadow-indigo-500/40"
        >
          Launch your idea
        </a>
      </nav>
    </header>
  );
}