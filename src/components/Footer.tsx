import { siteConfig } from "@/config/site";
export default function Footer() {
  return (
    <footer id="contact" className="border-t border-cyan-400/25 bg-[#020617]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-6">
        <a href={"https://wa.me/" + siteConfig.whatsapp} target="_blank" className="font-bold text-emerald-300">Chat with Us on WhatsApp<br /><span className="text-lg">{siteConfig.whatsappDisplay}</span></a>
        <p className="text-center text-sm text-slate-300">Trusted by Businesses, Schools, Churches & More Across Zimbabwe</p>
        <a href={"https://wa.me/" + siteConfig.whatsapp} target="_blank" className="rounded-full border border-amber-300 px-6 py-3 font-extrabold text-amber-200 shadow-[0_0_18px_rgba(233,196,106,.45)]">Get Your Free Consultation</a>
      </div>
      <p className="pb-6 text-center text-xs text-slate-500">(c) {new Date().getFullYear()} {siteConfig.legal} - {siteConfig.motto}</p>
    <div style={{textAlign:"center",padding:"18px",display:"flex",gap:22,justifyContent:"center",flexWrap:"wrap"}}><a href="/about">About</a><a href="/blog">Blog</a><a href="/privacy">Privacy Policy</a><a href="/contact">Contact</a></div></footer>
  );
}

