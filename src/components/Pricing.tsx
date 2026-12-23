import { websites, chatbots, software, pos, extras, packages, Item } from "@/data/pricing";
const WA="Whats"+"App";
function Group({ title, sub, items }: { title: string; sub: string; items: Item[] }) {
  return (
    <a href="/products" className="glass block overflow-hidden rounded-3xl transition hover:-translate-y-1 hover:ring-2 hover:ring-emerald-300">
      <div className="bg-[#0a192f] px-6 py-4"><h3 className="font-black tracking-wide">{title}</h3><p className="text-xs text-slate-400">{sub} - tap to order</p></div>
      <div className="divide-y divide-white/10">
        {items.map((i) => (
          <div key={i.name} className="flex items-center justify-between gap-4 px-6 py-4">
            <div><b>{i.name}</b>{i.badge && <span className="ml-2 rounded-full bg-amber-300 px-2 py-0.5 text-xs font-black text-[#0a192f]">{i.badge}</span>}<p className="text-sm text-slate-400">{i.desc}</p></div>
            <span className="shrink-0 rounded-full bg-emerald-400/15 px-4 py-1.5 text-sm font-extrabold text-emerald-300">{i.price}</span>
          </div>))}
      </div>
    </a>
  );
}
export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-6 py-20">
      <a href="/products" className="block"><h2 className="text-center text-4xl font-black">Price List <span className="gold">2026</span></h2>
      <p className="mt-3 text-center text-slate-400">{WA} +263 784 307 443 - Harare - Prices in USD - 50% Deposit - Tap any price box to order</p></a>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <Group title="WEBSITES" sub="Premium sites that sell" items={websites} />
        <Group title="AI CHATBOTS" sub="Digital salesmen that work 24/7" items={chatbots} />
        <Group title="SOFTWARE DEVELOPMENT" sub="Custom-built for your business" items={software} />
        <Group title="POINT OF SALE (POS)" sub="Sell faster - Track stock - Daily reports" items={pos} />
        <Group title="EXTRAS" sub="Add-ons" items={extras} />
        <Group title="BEST PACKAGES" sub="Bundle and save" items={packages} />
      </div>
      <a href="/products" className="mt-8 block rounded-3xl bg-amber-300/15 px-6 py-5 text-center font-bold text-amber-200 ring-1 ring-amber-300/30 transition hover:ring-2 hover:ring-amber-300">
        HOW TO ORDER: 1) Tap a price box 2) Choose product 3) Pay 50% deposit 4) Delivery 3-7 days 5) Balance on delivery
      </a>
    </section>
  );
}
