"use client";
import { useState } from "react";
const WA="Whats"+"App";
export default function Page(){
const [f,setF]=useState({name:"",business:"",industry:"Hotel / Lodge",phone:"",email:"",desire:"",website:"",budget:"",timeline:"",payment:"EcoCash",extra:""});
const [services,setServices]=useState<string[]>([]);
const set=(k:string,v:string)=>setF({...f,[k]:v});
const toggle=(s:string)=>setServices(services.includes(s)?services.filter(x=>x!==s):[...services,s]);
const input="mt-2 block w-full rounded-2xl bg-white px-4 py-3.5 font-semibold text-slate-950 placeholder:text-slate-500 outline-none ring-emerald-300 focus:ring-4";
const label="block font-bold text-slate-100";
const opts=["New Website","AI Chatbot","Online Booking","Online Shop / Checkout","POS System","Dashboard / Software","Website Upgrade","Other"];
const submit=()=>{
if(!f.name||!f.phone||!f.desire){alert("Please fill name, phone and what you desire.");return}
const text=encodeURIComponent("Hello SamuEl Holdings.Ai, QUOTE REQUEST\nName: "+f.name+"\nBusiness: "+f.business+"\nIndustry: "+f.industry+"\nPhone: "+f.phone+"\nEmail: "+f.email+"\nServices: "+services.join(", ")+"\nWhat I desire: "+f.desire+"\nCurrent website: "+f.website+"\nBudget USD: "+f.budget+"\nTimeline: "+f.timeline+"\nPayment: "+f.payment+"\nExtra: "+f.extra);
window.open("https://wa.me/263784307443?text="+text,"_blank")};
return(<main className="mx-auto max-w-7xl px-5 pb-24 pt-16 sm:px-8">
<p className="font-extrabold tracking-widest text-emerald-300">GET A QUOTE</p>
<h1 className="mt-4 max-w-4xl text-5xl font-black leading-tight sm:text-7xl">Tell us exactly what you desire.</h1>
<p className="mt-5 max-w-3xl text-xl leading-relaxed text-slate-300">Answer everything below and by submit time we already have the full picture. We reply with a clear quote, demo plan and 50% deposit amount.</p>
<div className="mt-12 grid items-start gap-8 lg:grid-cols-3">
<section className="glass rounded-3xl p-6 sm:p-9 lg:col-span-2">
<h2 className="text-3xl font-black">1. About you</h2>
<div className="mt-6 grid gap-5 sm:grid-cols-2">
<label className={label}>Full name *<input className={input} value={f.name} onChange={e=>set("name",e.target.value)} placeholder="Your name"/></label>
<label className={label}>Business name<input className={input} value={f.business} onChange={e=>set("business",e.target.value)} placeholder="Business / company"/></label>
<label className={label}>Industry<select className={input} value={f.industry} onChange={e=>set("industry",e.target.value)}>{["Hotel / Lodge","Clinic / Dental","Real Estate","Retail / Shop","Restaurant","School / Church","Other"].map(o=><option key={o}>{o}</option>)}</select></label>
<label className={label}>{WA} number *<input className={input} value={f.phone} onChange={e=>set("phone",e.target.value)} placeholder="+263 ..."/></label>
<label className={label}>Email<input className={input} value={f.email} onChange={e=>set("email",e.target.value)} placeholder="you@email.com"/></label>
<label className={label}>Current website / page<input className={input} value={f.website} onChange={e=>set("website",e.target.value)} placeholder="Link, or none"/></label>
</div>
<h2 className="mt-12 text-3xl font-black">2. What do you need?</h2>
<div className="mt-6 flex flex-wrap gap-3">{opts.map(o=><button type="button" key={o} onClick={()=>toggle(o)} className={"rounded-full px-5 py-3 font-black "+(services.includes(o)?"bg-emerald-400 text-slate-950":"bg-white/10 text-white")}>{o}</button>)}</div>
<label className={label+" mt-7"}>Describe what you desire *<textarea rows={6} className={input} value={f.desire} onChange={e=>set("desire",e.target.value)} placeholder="Example: Lodge website with rooms, prices, AI bot answering availability and taking booking requests..."/></label>
<h2 className="mt-12 text-3xl font-black">3. Budget and timeline</h2>
<div className="mt-6 grid gap-5 sm:grid-cols-3">
<label className={label}>Budget USD<input className={input} value={f.budget} onChange={e=>set("budget",e.target.value)} placeholder="e.g. 550"/></label>
<label className={label}>When needed?<input className={input} value={f.timeline} onChange={e=>set("timeline",e.target.value)} placeholder="e.g. this week"/></label>
<label className={label}>Payment<select className={input} value={f.payment} onChange={e=>set("payment",e.target.value)}>{["EcoCash","InnBucks","Bank Transfer","Paynow","Cash USD"].map(o=><option key={o}>{o}</option>)}</select></label>
</div>
<label className={label+" mt-6"}>Anything else?<textarea rows={3} className={input} value={f.extra} onChange={e=>set("extra",e.target.value)} placeholder="Features, examples you like, questions..."/></label>
<button onClick={submit} className="gold-btn mt-9 w-full rounded-full px-7 py-4 text-lg font-black">Submit Quote Request</button>
<p className="mt-3 text-center text-sm text-slate-400">Submit opens {WA} with your full summary ready to send. No card details collected.</p>
</section>
<aside className="glass rounded-3xl p-7 lg:sticky lg:top-32">
<h3 className="text-3xl font-black">Your picture so far</h3>
<div className="mt-5 space-y-3 leading-relaxed text-slate-300">
<p><b className="text-white">Name:</b> {f.name||"-"}</p><p><b className="text-white">Business:</b> {f.business||"-"} ({f.industry})</p>
<p><b className="text-white">Services:</b> {services.join(", ")||"tap options"}</p>
<p><b className="text-white">Desire:</b> {f.desire||"-"}</p>
<p><b className="text-white">Budget:</b> {f.budget?"$"+f.budget:"-"} | <b className="text-white">Timeline:</b> {f.timeline||"-"}</p>
</div>
<div className="mt-7 border-t border-white/10 pt-6 space-y-2 font-semibold text-slate-200"><p>Demo first</p><p>50% deposit to start</p><p>Delivery 3-7 days</p><p>Balance on delivery</p></div>
<a href="/products" className="mt-7 block rounded-full border border-emerald-300 px-6 py-3.5 text-center font-black text-emerald-300">See Price List First</a>
</aside>
</div></main>)}
