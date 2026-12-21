import { siteConfig } from "@/config/site";
export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-cyan-400/25 bg-[#020617]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-3">
        <nav className="hidden gap-7 text-sm font-bold text-slate-100 lg:flex">
          <a href="#" className="text-emerald-300">Home</a>
          <a href="#pricing">Our Products</a>
          <a href="#pricing">Solutions</a>
        </nav>
        <a href="#" className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-emerald-300 to-teal-700 text-2xl font-black text-white shadow-[0_0_25px_rgba(16,185,129,.8)]">S</span>
          <span>
            <b className="block text-xl leading-tight"><span className="gold">SamuEl</span> Holdings.Ai</b>
            <small className="font-bold tracking-[0.28em] text-slate-300">ENGINEERING THE DIGITAL FUTURE</small>
          </span>
        </a>
        <div className="flex items-center gap-5">
          <a href="#work" className="hidden text-sm font-bold md:block">About Us</a>
          <a href="#contact" className="hidden text-sm font-bold md:block">Support</a>
          <a href={"https://wa.me/" + siteConfig.whatsapp} target="_blank" className="rounded-full border border-amber-300 px-5 py-2.5 text-sm font-extrabold text-amber-200 shadow-[0_0_18px_rgba(233,196,106,.45)]">Get a Quote</a>
        </div>
      </div>
    </header>
  );
}
