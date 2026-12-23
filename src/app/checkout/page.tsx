"use client";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { products, amountOf } from "@/lib/products";
function Checkout(){
const params=useSearchParams(); const slug=params.get("product")||"business-package";
const product=products.find(p=>p.slug===slug)||products[0];
const amount=amountOf(product.price); const deposit=Math.round(amount/2); const balance=amount-deposit;
const [form,setForm]=useState({name:"",business:"",phone:"",email:"",notes:""});
const [pay,setPay]=useState("EcoCash"); const [error,setError]=useState(""); const [ref,setRef]=useState("");
const set=(k:string,v:string)=>setForm({...form,[k]:v});
const confirm=()=>{
if(!form.name.trim()||!form.business.trim()||form.phone.replace(/\D/g,"").length<9){setError("Please enter full name, business name and a valid WhatsApp number.");return}
setError(""); const r="SH-2026-"+Math.floor(1000+Math.random()*9000); setRef(r);
const msg=["Hello SamuEl Holdings.Ai, new order "+r,"Product: "+product.name,"Price: "+product.price,"Deposit due today: $"+deposit,"Balance on delivery: $"+balance,"Payment: "+pay,"Name: "+form.name,"Business: "+form.business,"WhatsApp: "+form.phone,"Email: "+(form.email||"-"),"Notes: "+(form.notes||"-"),"Please send payment details and confirm start date."].join("\n");
window.open("https://wa.me/263784307443?text="+encodeURIComponent(msg),"_blank")};
const input="mt-2 block w-full rounded-2xl bg-white px-4 py-3.5 font-semibold text-slate-950 placeholder:text-slate-500 outline-none ring-emerald-300 focus:ring-4";
return(<main className="mx-auto max-w-7xl px-5 pb-24 pt-16">
<a href="/products" className="font-bold text-cyan-300">← Back to Products</a>
<h1 className="mt-5 text-5xl font-black sm:text-6xl">Checkout</h1>
<p className="mt-3 text-lg text-slate-300">Confirm your order, we send official payment details on WhatsApp.</p>
<div className="mt-10 grid items-start gap-8 lg:grid-cols-5">
<section className="glass rounded-3xl p-6 sm:p-8 lg:col-span-3">
<h2 className="text-3xl font-black">Your details</h2>
<label className="mt-6 block font-bold">Full name<input value={form.name} onChange={e=>set("name",e.target.value)} className={input} placeholder="Your full name"/></label>
<label className="mt-5 block font-bold">Business name<input value={form.business} onChange={e=>set("business",e.target.value)} className={input} placeholder="Hotel, clinic, shop..."/></label>
<label className="mt-5 block font-bold">WhatsApp number<input value={form.phone} onChange={e=>set("phone",e.target.value)} className={input} placeholder="+263..."/></label>
<label className="mt-5 block font-bold">Email optional<input value={form.email} onChange={e=>set("email",e.target.value)} className={input} placeholder="you@company.co.zw"/></label>
<label className="mt-5 block font-bold">Project notes<textarea value={form.notes} onChange={e=>set("notes",e.target.value)} className={input} rows={4} placeholder="What must it do? Deadline? Current website?"/></label>
<h2 className="mt-9 text-3xl font-black">Payment method</h2>
<div className="mt-5 grid gap-3 sm:grid-cols-2">{["EcoCash","InnBucks","Bank Transfer","Paynow Link"].map(m=><button key={m} onClick={()=>setPay(m)} className={pay===m?"rounded-2xl border-2 border-emerald-300 bg-emerald-400/10 p-5 text-left font-black":"rounded-2xl border border-white/20 p-5 text-left font-bold"}>{m}<span className="block text-sm font-normal text-slate-300">Details sent on WhatsApp</span></button>)}</div>
{error&&<p className="mt-5 rounded-2xl bg-red-500/15 p-4 font-bold text-red-200">{error}</p>}
{ref&&<p className="mt-5 rounded-2xl bg-emerald-400/15 p-4 font-bold text-emerald-200">Order {ref} created. WhatsApp opened, press send to confirm.</p>}
<button onClick={confirm} className="mt-7 w-full rounded-full bg-emerald-500 px-6 py-4 text-lg font-black text-white">Confirm Order & Get Payment Details</button>
<p className="mt-4 text-sm text-slate-400">No card details collected on this site.</p>
</section>
<aside className="glass overflow-hidden rounded-3xl lg:sticky lg:top-32 lg:col-span-2">
<img src={product.image} alt={product.name} className="h-52 w-full object-cover"/>
<div className="p-7"><p className="text-xs font-extrabold tracking-widest text-cyan-300">{product.category.toUpperCase()}</p>
<h2 className="mt-2 text-3xl font-black">{product.name}</h2><p className="mt-3 text-slate-300">{product.desc}</p>
<div className="mt-6 space-y-3 border-t border-white/10 pt-6 text-lg">
<p className="flex justify-between"><span>Total price</span><b>{product.price}</b></p>
<p className="flex justify-between text-emerald-300"><span>Deposit today 50%</span><b>${deposit}</b></p>
<p className="flex justify-between"><span>Balance on delivery</span><b>${balance}</b></p>
<p className="flex justify-between"><span>Delivery</span><b>3-7 days</b></p>
</div></div></aside>
</div></main>)}
export default function Page(){return(<Suspense fallback={<main className="p-20 text-center text-xl">Loading checkout...</main>}><Checkout/></Suspense>)}


