import { websites, chatbots, software, pos, extras, packages, Item } from "@/data/pricing";
function Group({ title, sub, items }: { title: string; sub: string; items: Item[] }) {
  return (
    <div className="glass overflow-hidden rounded-3xl">
      <div className="bg-[#0a192f] px-6 py-4"><h3 className="font-black tracking-wide">{title}</h3><p className="text-xs text-slate-400">{sub}</p></div>
      <div className="divide-y divide-white/10">
        {items.map((i) => (
          <div key={i.name} className="flex items-center justify-between gap-4 px-6 py-4">
            <div>
              <b>{i.name}</b>
              {i.badge && <span className="ml-2 rounded-full bg-amber-300 px-2 py-0.5 text- font-black text-[#0a192f]">{i.badge}</span>}
              <p className="text-sm text-slate-400">{i.desc}</p>
            </div>
            <span className="shrink-0 rounded-full bg-emerald-400/15 px-4 py-1.5 text-sm font-extrabold text-emerald-300">{i.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="text-center text-4xl font-black">Price List <span className="gold">2026</span></h2>
      <p className="mt-3 text-center text-slate-400">WhatsApp +263 784 307 443 - Harare - Prices in USD - 50% Deposit Before We Start</p>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <Group title="WEBSITES" sub="Premium sites that sell" items={websites} />
        <Group title="AI CHATBOTS" sub="Digital salesmen that work 24/7" items={chatbots} />
        <Group title="SOFTWARE DEVELOPMENT" sub="Custom-built for your business" items={software} />
        <Group title="POINT OF SALE (POS)" sub="Sell faster - Track stock - Daily reports" items={pos} />
        <Group title="EXTRAS" sub="Add-ons" items={extras} />
        <Group title="BEST PACKAGES" sub="Bundle and save" items={packages} />
      </div>
      <div className="mt-8 rounded-3xl bg-amber-300/15 px-6 py-5 text-center font-bold text-amber-200 ring-1 ring-amber-300/30">
        HOW TO ORDER: 1) WhatsApp us &nbsp; 2) Pay 50% deposit &nbsp; 3) Delivery in 3-7 days &nbsp; 4) Pay balance on delivery
      </div>
    </section>
  );
}
