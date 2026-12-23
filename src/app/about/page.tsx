const cards=[
["/blog/hotel.jpg","Hotels & Lodges","hotels-direct-bookings","Direct bookings, reservations bot, offers that fill rooms."],
["/blog/clinic.jpg","Clinics & Dental","clinic-booking-system","Appointments, reminders, patient questions answered 24/7."],
["/blog/real-estate.jpg","Real Estate","real-estate-leads-zimbabwe","Property enquiries qualified before your agent calls."],
["/blog/whatsapp.jpg","Retail & Services","【entity-whatsapp¦canonical_name=WhatsApp】-business-automation","WhatsApp sales, catalogues, POS and follow-up automation."]];
export default function Page(){return(<main className="mx-auto max-w-7xl px-5 pb-24 pt-16 sm:px-6">
<section className="grid items-center gap-10 lg:grid-cols-2">
<div className="animate-fade-up"><p className="font-extrabold tracking-[0.35em] text-emerald-300">ABOUT SAMUEL HOLDINGS.AI</p>
<h1 className="mt-5 text-5xl font-black leading-[1.02] sm:text-7xl">We build digital salesmen that <span className="gold">never sleep.</span></h1>
<p className="mt-6 text-xl leading-relaxed text-slate-300">Websites, AI chatbots and business systems for Zimbabwe companies that want more bookings, faster replies and less manual work.</p>
<div className="mt-8 flex flex-wrap gap-4"><a href="/products" className="gold-btn rounded-full px-7 py-3.5 font-black">See Products & Prices</a><a href="https://wa.me/263784307443" target="_blank" className="rounded-full border border-emerald-300 px-7 py-3.5 font-black text-emerald-300">WhatsApp Us</a></div></div>
<div className="relative"><img src="/hero.jpg" alt="SamuEl Holdings.Ai" className="h- w-full rounded- object-cover"/>
<div className="glass absolute bottom-5 left-5 right-5 rounded-3xl p-5"><b className="text-2xl">Invest. Grow. Prosper.</b><p className="text-slate-300">Demo first. Pay deposit. Launch in days.</p></div></div>
</section>
<section className="mt-14 grid grid-cols-2 gap-4 text-center lg:grid-cols-4">
{[["24/7","AI replies"],["3-7 days","Typical delivery"],["50%","Deposit to start"],["ZW","Harare based"]].map(x=><div key={x[1]} className="glass rounded-3xl p-7"><b className="text-4xl text-emerald-300">{x[0]}</b><p className="mt-2 text-slate-300">{x[1]}</p></div>)}
</section>
<h2 className="mt-20 text-4xl font-black sm:text-5xl">Built for businesses that live on enquiries</h2>
<section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
{cards.map(c=><a key={c[1]} href={"/blog/"+c[2]} className="glass block overflow-hidden rounded-3xl"><img src={c[0]} alt={c[1]} className="h-52 w-full object-cover"/><div className="p-6"><h3 className="text-2xl font-black">{c[1]}</h3><p className="mt-3 leading-relaxed text-slate-300">{c[3]}</p><p className="mt-4 font-black text-emerald-300">Read deep insight</p></div></a>)}
</section>
<section className="mt-20 grid gap-6 lg:grid-cols-3">
{[["01 Demo first","See your bot or website working before you commit."],["02 Build fast","Professional design, real prices, mobile-first, WhatsApp leads."],["03 Grow","Training, support, reports and upgrades as sales increase."]].map(x=><div key={x[0]} className="rounded-3xl border border-amber-300/40 p-8"><h3 className="text-3xl font-black text-amber-200">{x[0]}</h3><p className="mt-4 text-lg leading-relaxed text-slate-300">{x[1]}</p></div>)}
</section>
<section className="mt-16 rounded- bg-emerald-400 p-8 text-[#04150d] sm:p-12">
<h2 className="text-4xl font-black sm:text-5xl">Your competitor replies in 5 minutes. Can you?</h2>
<p className="mt-4 max-w-3xl text-xl font-semibold">Get a working demo, choose a package, pay 50% deposit and launch.</p>
<a href="/products" className="mt-7 inline-block rounded-full bg-[#04150d] px-8 py-4 font-black text-white">Checkout a Product</a>
</section></main>)}



