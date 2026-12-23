"use client";
import { useMemo, useState } from "react";
import { products, categories } from "@/lib/products";
export default function Page(){
const [cat,setCat]=useState("All"); const [q,setQ]=useState("");
const list=useMemo(()=>products.filter(p=>(cat==="All"||p.category===cat)&&(p.name+" "+p.desc).toLowerCase().includes(q.toLowerCase())),[cat,q]);
return(<main className="mx-auto max-w-7xl px-5 pb-24 pt-16">
<p className="font-extrabold tracking-widest text-emerald-300">PRODUCTS</p>
<h1 className="mt-4 text-5xl font-black leading-tight sm:text-7xl">Products built to get you <span className="gold">customers.</span></h1>
<p className="mt-5 max-w-3xl text-xl leading-relaxed text-slate-300">Choose a product, see the exact price, pay 50% deposit to start. Delivery 3-7 days, balance on delivery.</p>
<input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search website, chatbot, POS..." className="mt-9 w-full max-w-xl rounded-full bg-white px-6 py-4 font-semibold text-slate-950 placeholder:text-slate-500 outline-none ring-emerald-300 focus:ring-4"/>
<div className="mt-6 flex flex-wrap gap-3">{categories.map(c=><button key={c} onClick={()=>setCat(c)} className={cat===c?"rounded-full bg-emerald-400 px-5 py-2.5 font-black text-slate-950":"rounded-full border border-cyan-300 px-5 py-2.5 font-bold text-cyan-200"}>{c}</button>)}</div>
<section className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
{list.map(p=><article key={p.slug} className="glass flex flex-col overflow-hidden rounded-3xl">
<img src={p.image} alt={p.name} className="h-48 w-full object-cover"/>
<div className="flex flex-1 flex-col p-6">
<p className="text-xs font-extrabold tracking-widest text-cyan-300">{p.category.toUpperCase()}</p>
<h2 className="mt-2 text-2xl font-black">{p.name}</h2>
{p.badge&&<span className="mt-3 w-fit rounded-full bg-amber-300 px-3 py-1 text-xs font-black text-slate-950">{p.badge}</span>}
<p className="mt-3 flex-1 leading-relaxed text-slate-300">{p.desc}</p>
<p className="mt-5 text-3xl font-black text-emerald-300">{p.price}</p>
<a href={"/checkout?product="+p.slug} className="gold-btn mt-5 rounded-full px-6 py-3.5 text-center font-black">Select Product</a>
</div></article>)}
</section>
{list.length===0&&<p className="mt-10 text-xl">No product found. Try another search.</p>}
</main>)}


