import { siteConfig } from "@/config/site";
export default function Navbar(){return(
<header className="sticky top-0 z-40 border-b border-cyan-400/25 bg-[#020617]/95 backdrop-blur">
<div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-3 px-4 py-3 sm:px-6 lg:grid-cols-[1fr_auto_1fr]">
<nav className="hidden gap-7 text-sm font-bold lg:flex"><a href="/" className="text-emerald-300">Home</a><a href="/products">Products</a><a href="/blog">Blog</a></nav>
<a href="/" className="flex min-w-0 items-center gap-3 lg:justify-self-center">
<span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-emerald-300 to-teal-700 text-2xl font-black shadow-[0_0_25px_rgba(16,185,129,.8)]">S</span>
<span className="min-w-0"><b className="block truncate text-lg leading-tight sm:text-xl"><span className="gold">SamuEl</span> Holdings.Ai</b>
<small className="hidden whitespace-nowrap text- font-bold tracking-[0.22em] text-slate-300 sm:block">ENGINEERING THE DIGITAL FUTURE</small></span></a>
<div className="flex items-center justify-end gap-5 whitespace-nowrap">
<a href="/about" className="hidden text-sm font-bold md:block">About Us</a>
<a href="/contact" className="hidden text-sm font-bold md:block">Support</a>
<a href={"https://wa.me/"+siteConfig.whatsapp} target="_blank" className="rounded-full border border-amber-300 px-4 py-2.5 text-sm font-extrabold text-amber-200">Get a Quote</a>
</div></div>
<nav className="flex justify-center gap-6 border-t border-white/10 px-4 py-2 text-sm font-bold lg:hidden"><a href="/">Home</a><a href="/products">Products</a><a href="/blog">Blog</a><a href="/about">About</a><a href="/contact">Support</a></nav>
</header>)}
