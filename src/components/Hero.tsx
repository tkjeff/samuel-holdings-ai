"use client";
import { useEffect, useState } from "react";
const slides = [
  { img: "/hero.jpg", tag: "SAMUEL HOLDINGS.AI", title: "Smarter Business. Greater Possibilities.", text: "AI receptionists, sales agents, booking assistants, POS, dashboards and custom software for Zimbabwean businesses." },
  { img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2400&auto=format&fit=crop", tag: "AI RECEPTIONIST", title: "Never miss a customer again.", text: "Your AI assistant answers on your website in 2 seconds, day and night, and sends leads to your WhatsApp." },
  { img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2400&auto=format&fit=crop", tag: "AI SALES AGENT", title: "Turn visitors into buyers.", text: "It asks the right questions, qualifies the customer, and closes with name, budget, timeline and WhatsApp number." },
  { img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2400&auto=format&fit=crop", tag: "POINT OF SALE", title: "Sell faster. Know your numbers.", text: "POS, stock, receipts and daily reports for shops, pharmacies, restaurants and supermarkets." },
  { img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2400&auto=format&fit=crop", tag: "SCHOOL MANAGEMENT", title: "Schools, churches, hotels. Automated.", text: "Fees, attendance, bookings, results and parent communication in one system." },
];
export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI(v => (v + 1) % slides.length), 4500); return () => clearInterval(t); }, [i]);
  const s = slides[i];
  return <section className="relative min-h-screen overflow-hidden bg-[#020617] text-white">
    {slides.map((slide, idx) => <img key={slide.img} src={slide.img} alt={slide.tag} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${idx === i ? "slide-active opacity-100" : "opacity-0"}`} />)}
    <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/25 to-[#020617]/40" />
    <div className="absolute inset-0 overflow-hidden"><div className="shine absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-300/15 to-transparent" /></div>
    {Array.from({ length: 45 }).map((_, n) => <span key={n} className="star" style={{ left: `${(n * 37) % 100}%`, top: `${(n * 23) % 70}%`, width: n % 3 === 0 ? 4 : 2, height: n % 3 === 0 ? 4 : 2, animationDelay: `${(n % 10) * 0.25}s` }} />)}
    <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-5 pb-16 pt-40">
      <div key={i} className="max-w-3xl">
        <p className="floaty inline-block rounded-full border border-cyan-300/40 bg-cyan-400/10 px-4 py-2 text-xs font-bold tracking-[0.28em] text-cyan-200 backdrop-blur">{s.tag}</p>
        <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight drop-shadow-2xl md:text-7xl">{s.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">{s.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="https://wa.me/263784307443" className="rounded-full bg-amber-400 px-7 py-3.5 font-bold text-slate-950 shadow-[0_0_35px_rgba(245,197,66,.45)] transition hover:-translate-y-0.5">Get Your Free Consultation</a>
          <a href="#pricing" className="rounded-full border border-cyan-300/50 bg-white/10 px-7 py-3.5 font-bold backdrop-blur transition hover:bg-white/20">Explore Our Solutions</a>
        </div>
      </div>
      <div className="mt-14 flex items-center gap-3">
        {slides.map((slide, idx) => <button key={slide.tag} onClick={() => setI(idx)} aria-label={slide.tag} className="group flex-1 text-left">
          <span className={`block text-xs font-bold tracking-widest ${idx === i ? "text-cyan-200" : "text-white/50"}`}>{slide.tag}</span>
          <span className="mt-2 block h-1 overflow-hidden rounded-full bg-white/20">{idx === i && <span key={i} className="progress-bar block h-full rounded-full bg-cyan-300" />}</span>
        </button>)}
      </div>
    </div>
  </section>;
}


