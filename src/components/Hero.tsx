import { siteConfig } from "@/config/site";
const products = [
  "AI Receptionist", "AI Sales Agent", "AI Booking Assistant",
  "Business Dashboard", "Point of Sale (POS)", "School Management",
  "Hotel Booking System", "Mobile Applications", "Custom Software Development",
];
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#020617]">
      <div className="relative mx-auto max-w- overflow-hidden">
        <img src="/hero.jpg" alt="SamuEl Holdings.Ai - Smarter Business. Greater Possibilities." className="w-full object-cover -mt-[10.5%] animate-hero" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#020617] to-transparent" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 pb-14 -mt-4 text-center">
        <div className="flex flex-wrap justify-center gap-3">
          <a href="#pricing" className="gold-btn animate-glow rounded-full px-8 py-4 font-extrabold">Explore Our Solutions</a>
          <a href={"https://wa.me/" + siteConfig.whatsapp} target="_blank" className="rounded-full border border-emerald-300 px-8 py-4 font-extrabold text-emerald-300">Chat on WhatsApp {siteConfig.whatsappDisplay}</a>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {products.map((p) => (
            <a key={p} href="#pricing" className="glass animate-floaty rounded-full px-4 py-2 text-xs font-bold text-cyan-100 hover:text-amber-200">{p}</a>
          ))}
        </div>
        <div className="glass mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-full px-8 py-4 text-sm font-bold">
          <span className="text-cyan-300">AI Powered</span><span>Secure & Reliable</span><span>Ultra Fast</span><span>Nationwide Support</span>
        </div>
      </div>
    </section>
  );
}

