"use client";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
export default function Navbar(){
const path=usePathname();
const cls=(href:string)=>path===href||(href!=="/"&&path.startsWith(href))?"text-emerald-300":"text-slate-100 hover:text-emerald-300";
return(<header className="sticky top-0 z-40 border-b border-cyan-400/25 bg-slate-950/95 backdrop-blur">
<div className="mx-auto grid max-w-7xl grid-cols-2 items-center gap-3 px-4 py-3 sm:px-6 lg:grid-cols-3">
<nav className="hidden gap-7 text-sm font-bold lg:flex"><a href="/" className={cls("/")}>Home</a><a href="/products" className={cls("/products")}>Products</a><a href="/blog" className={cls("/blog")}>Blog</a></nav>
<a href="/" className="flex min-w-0 items-center gap-3 lg:justify-self-center">
<span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-emerald-300 to-teal-700 text-2xl font-black">S</span>
<span className="min-w-0"><b className="block truncate text-lg leading-tight sm:text-xl"><span className="gold">SamuEl</span> Holdings.Ai</b>
<small className="hidden whitespace-nowrap text-xs font-bold tracking-widest text-slate-300 sm:block">ENGINEERING THE DIGITAL FUTURE</small></span></a>
<div className="flex items-center justify-end gap-5 whitespace-nowrap">
<a href="/about" className={"hidden text-sm font-bold md:block "+cls("/about")}>About Us</a>
<a href="/contact" className={"hidden text-sm font-bold md:block "+cls("/contact")}>Support</a>
<a href={"https://wa.me/"+siteConfig.whatsapp} target="_blank" className="rounded-full border border-amber-300 px-4 py-2.5 text-sm font-extrabold text-amber-200">Get a Quote</a>
</div></div>
<nav className="flex justify-center gap-6 border-t border-white/10 px-4 py-2 text-sm font-bold lg:hidden"><a href="/" className={cls("/")}>Home</a><a href="/products" className={cls("/products")}>Products</a><a href="/blog" className={cls("/blog")}>Blog</a><a href="/about" className={cls("/about")}>About</a><a href="/contact" className={cls("/contact")}>Support</a></nav>
</header>)}
