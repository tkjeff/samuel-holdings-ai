"use client";
import { useMemo, useState } from "react";
import { websites, chatbots, software, pos, extras, packages } from "@/data/pricing";
const groups=[["Websites",websites],["AI Chatbots",chatbots],["Software",software],["POS Systems",pos],["Extras",extras],["Best Packages",packages]] as const;
export default function Page(){
const [selected,setSelected]=useState<any>(packages[1]);
const [name,setName]=useState(""); const [business,setBusiness]=useState(""); const [phone,setPhone]=useState(""); const [pay,setPay]=useState("EcoCash");
const amount=useMemo(()=>{const m=String(selected.price).match(/\$([\d,]+)/);return m?parseInt(m[1].replace(",","")):0},[selected]);
const deposit=Math.round(amount/2);
const order="Hello SamuEl Holdings.Ai, I want to order:%0AProduct: "+encodeURIComponent(selected.name)+"%0APrice: "+encodeURIComponent(selected.price)+"%0A50% deposit: $"+deposit+"%0APayment: "+pay+"%0AName: "+encodeURIComponent(name)+"%0ABusiness: "+encodeURIComponent(business)+"%0AMy WhatsApp: "+encodeURIComponent(phone)+"%0APlease send payment details and confirm start date.";
return(<main style={{maxWidth:1240,margin:"auto",padding:"120px 20px 90px",lineHeight:1.7,overflowWrap:"anywhere"}}>
<p style={{letterSpacing:4,color:"#34d399",fontWeight:800}}>PRODUCTS & CHECKOUT</p>
<h1 style={{fontSize:"clamp(42px,6vw,72px)",margin:"12px 0"}}>Choose. Checkout. We build.</h1>
<p style={{fontSize:19,opacity:.9,maxWidth:800}}>50% deposit to start, balance on delivery. Pay by EcoCash, InnBucks or bank transfer. Online Paynow checkout coming after merchant activation.</p>
<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(340px,100%),1fr))",gap:28,marginTop:44,alignItems:"start"}}>
<div>
{groups.map(([title,items])=><section key={title} style={{marginBottom:34}}>
<h2 style={{fontSize:30}}>{title}</h2>
<div style={{display:"grid",gap:14}}>
{items.map(i=><button key={i.name} onClick={()=>setSelected(i)} style={{textAlign:"left",cursor:"pointer",color:"inherit",border:selected.name===i.name?"2px solid #34d399":"1px solid rgba(255,255,255,.18)",borderRadius:20,padding:22,background:"rgba(255,255,255,.04)",width:"100%"}}>
<b style={{fontSize:20}}>{i.name}</b>{i.badge&&<span style={{marginLeft:10,background:"#f5c451",color:"#111",padding:"3px 10px",borderRadius:999,fontSize:12,fontWeight:900}}>{i.badge}</span>}
<p style={{opacity:.85,margin:"8px 0"}}>{i.desc}</p>
<b style={{color:"#34d399",fontSize:22}}>{i.price}</b>
</button>)}
</div></section>)}
</div>
<aside style={{position:"sticky",top:110,border:"1px solid rgba(245,196,81,.55)",borderRadius:26,padding:30,background:"rgba(255,255,255,.05)"}}>
<h2 style={{marginTop:0,fontSize:32}}>Checkout</h2>
<p><b>Product:</b> {selected.name}<br/><b>Price:</b> {selected.price}<br/><b>Deposit today (50%):</b> <span style={{color:"#34d399",fontSize:24,fontWeight:900}}>${deposit}</span></p>
<label>Full name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" style={{display:"block",width:"100%",padding:14,margin:"8px 0 16px",borderRadius:12,color:"#111"}}/></label>
<label>Business name<input value={business} onChange={e=>setBusiness(e.target.value)} placeholder="Business / hotel / clinic" style={{display:"block",width:"100%",padding:14,margin:"8px 0 16px",borderRadius:12,color:"#111"}}/></label>
<label>Your WhatsApp<input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+263..." style={{display:"block",width:"100%",padding:14,margin:"8px 0 16px",borderRadius:12,color:"#111"}}/></label>
<p><b>Payment method</b></p>
{["EcoCash","InnBucks","Bank Transfer","Paynow Link"].map(m=><label key={m} style={{display:"block",padding:"10px 0"}}><input type="radio" checked={pay===m} onChange={()=>setPay(m)}/> {m}</label>)}
<a href={"https://wa.me/263784307443?text="+order} target="_blank" style={{display:"block",textAlign:"center",background:"#00a651",color:"#fff",padding:17,borderRadius:999,fontWeight:900,textDecoration:"none",marginTop:20}}>Confirm Order & Get Payment Details</a>
<p style={{fontSize:13,opacity:.75}}>No card details collected on this site. We confirm availability, send official payment details on WhatsApp, then start after deposit.</p>
</aside>
</div></main>)}
