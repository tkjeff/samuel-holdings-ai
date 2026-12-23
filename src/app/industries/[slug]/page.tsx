import { industries } from "@/lib/industries";
export function generateStaticParams(){return industries.map(i=>({slug:i.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){
const {slug}=await params; const d=industries.find(i=>i.slug===slug)||industries[0];
return(<main className="mx-auto max-w-5xl px-5 pb-24 pt-16 leading-relaxed">
<p className="font-extrabold tracking-widest text-emerald-300">AI FOR {d.name.toUpperCase()}</p>
<h1 className="mt-4 text-5xl font-black leading-tight sm:text-6xl">How AI helps {d.name} win customers before competitors reply.</h1>
<img src={d.img} alt={d.name} className="mt-9 h-96 w-full rounded-3xl object-cover"/>
<p className="mt-9 text-xl text-slate-200">The market has changed. Customers no longer wait for office hours, they search on phones, compare in minutes and message the business that answers first. For {d.name.toLowerCase()}, that means {d.pain}. Every slow reply is revenue walking to a competitor who was simply faster.</p>
<h2 className="mt-12 text-4xl font-black">The real problem is speed, not demand</h2>
<p className="mt-4 text-lg text-slate-300">Most businesses do not lose customers because their service is bad. They lose because enquiries arrive after hours, during busy periods, on weekends and public holidays when nobody can reply properly. Staff answer the same questions repeatedly, leads are scattered across calls and chats, and by Monday morning the customer has already booked, bought or registered elsewhere. AI fixes the first five minutes, which is where buying decisions are made.</p>
<h2 className="mt-12 text-4xl font-black">What AI does for {d.name}</h2>
<ul className="mt-5 space-y-4 text-lg text-slate-200">{d.uses.map(u=><li key={u} className="glass rounded-2xl p-5">{u}</li>)}</ul>
<h2 className="mt-12 text-4xl font-black">The SamuEl Holdings.Ai approach</h2>
<p className="mt-4 text-lg text-slate-300">We do not start by selling software. We start with a working demo using your real services, prices and policies, so you see exactly how customers will be handled. The assistant greets politely, asks how it can help first, then collects only the details needed to close: name, service, budget or dates, timeline and 【entity-WhatsApp¦canonical_name=WhatsApp】 number. Your team receives a clean summary, not a long confusing chat. If your website is outdated we upgrade it, if it is fine we add the assistant on top. Demo first, 50% deposit to start, delivery in days, training and support after launch.</p>
<h2 className="mt-12 text-4xl font-black">Why businesses choose SamuEl Holdings.Ai</h2>
<p className="mt-4 text-lg text-slate-300">We are Zimbabwean, we understand EcoCash, InnBucks, 【entity-WhatsApp¦canonical_name=WhatsApp】 selling, medical aid questions, lodge bookings and customers who want prices now. Our systems are built mobile-first because that is where your customers are. Prices are clear in USD, packages are on our Products page, and you can checkout a product and see the deposit before committing. You are not buying a foreign template, you are getting a digital salesman trained on your business.</p>
<h2 className="mt-12 text-4xl font-black">Why waiting is expensive</h2>
<p className="mt-4 text-lg text-slate-300">AI adoption is moving the same way websites and 【entity-WhatsApp¦canonical_name=WhatsApp】 Business moved: early businesses look modern and capture the market, late businesses pay more to catch up. When your competitor answers in 10 seconds at 11pm and you answer at 8am, price is no longer the deciding factor. The gap widens every month as their assistant learns, their reviews grow and their direct bookings increase. Starting with a demo costs you nothing but a conversation, waiting costs enquiries every week.</p>
<h2 className="mt-12 text-4xl font-black">Frequently asked questions</h2>
<p className="mt-4 text-lg text-slate-300"><b>Will AI replace my staff?</b> No. It handles repetitive first replies and qualification so staff close serious customers and serve people in front of them.</p>
<p className="mt-4 text-lg text-slate-300"><b>What if it does not know an answer?</b> It collects the question and contact details and hands over to your team on 【entity-WhatsApp¦canonical_name=WhatsApp】 instead of guessing.</p>
<p className="mt-4 text-lg text-slate-300"><b>How fast can we launch?</b> A focused demo can be ready in days, then refined with your exact prices and policies before go-live.</p>
<section className="mt-14 rounded-3xl bg-emerald-400 p-8 text-slate-950 sm:p-10">
<h2 className="text-4xl font-black">See it working for your business first.</h2>
<p className="mt-3 text-lg font-semibold">Choose a package, pay 50% deposit, launch in 3-7 days.</p>
<div className="mt-6 flex flex-wrap gap-4"><a href="/products" className="rounded-full bg-slate-950 px-7 py-3.5 font-black text-white">See Products and Checkout</a><a href="https://wa.me/263784307443" target="_blank" className="rounded-full border-2 border-slate-950 px-7 py-3.5 font-black">WhatsApp SamuEl</a></div>
</section></main>)}
