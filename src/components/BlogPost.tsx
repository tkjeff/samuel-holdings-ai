export default function BlogPost({title,img,intro,pain,uses}:{title:string,img:string,intro:string,pain:string,uses:string[]}){
const H=({n,t}:{n:string,t:string})=>(<h2 className="mt-14 flex items-start gap-4 text-4xl font-black leading-tight"><span className="rounded-2xl bg-emerald-400 px-3 py-1 text-2xl text-slate-950">{n}</span>{t}</h2>);
const P=({children}:{children:React.ReactNode})=>(<p className="mt-5 text-lg leading-loose text-slate-300">{children}</p>);
const others=[["AI Chatbots for Zimbabwe Business","ai-chatbot-zimbabwe-business"],["Clinic Booking System","clinic-booking-system"],["Hotels Direct Bookings","hotels-direct-bookings"],["Real Estate Leads","real-estate-leads-zimbabwe"],["Website Cost in Zimbabwe","website-cost-zimbabwe"],["【entity-WhatsApp¦canonical_name=WhatsApp】 Automation","【entity-whatsapp¦canonical_name=WhatsApp】-business-automation"]];
return(<main className="pb-24">
<section className="relative"><img src={img} alt={title} className="w-full object-cover" style={{height:560}}/>
<div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"/>
<div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-12 sm:px-8">
<p className="font-extrabold tracking-widest text-emerald-300">SAMUEL HOLDINGS.AI INSIGHTS</p>
<h1 className="mt-4 max-w-5xl text-5xl font-black leading-tight sm:text-7xl">{title}</h1>
<div className="mt-7 flex flex-wrap gap-3 text-sm font-black"><span className="rounded-full bg-emerald-400 px-4 py-2 text-slate-950">24/7 replies</span><span className="rounded-full bg-white/10 px-4 py-2">Demo first</span><span className="rounded-full bg-white/10 px-4 py-2">Launch 3-7 days</span><span className="rounded-full bg-amber-300 px-4 py-2 text-slate-950">50% deposit</span></div>
</div></section>
<div className="mx-auto grid max-w-7xl items-start gap-12 px-5 pt-14 sm:px-8 lg:grid-cols-3">
<article className="lg:col-span-2">
<p className="border-l-4 border-emerald-400 pl-6 text-2xl leading-relaxed text-slate-100">{intro}</p>
<H n="01" t="The real problem is speed, not demand"/>
<P>{pain}</P>
<P>Most businesses do not lose customers because their service is bad. They lose because enquiries arrive after hours, during busy periods, on weekends and public holidays. Staff answer the same questions repeatedly, leads scatter across calls and chats, and by Monday the customer has booked, bought or registered elsewhere. AI fixes the first five minutes, where buying decisions are made.</P>
<H n="02" t="What AI does for your business"/>
<div className="mt-7 grid gap-5 sm:grid-cols-2">{uses.map((u,i)=><div key={u} className="glass rounded-3xl p-6"><b className="text-3xl text-emerald-300">0{i+1}</b><p className="mt-3 text-lg leading-relaxed text-slate-200">{u}</p></div>)}</div>
<H n="03" t="How it works, step by step"/>
<P>Visitor lands on a fast professional page with clear prices and trust signals. The AI assistant greets, asks how it can help first, answers instantly, then collects name, service, budget or dates, timeline and 【entity-WhatsApp¦canonical_name=WhatsApp】 number. A clean summary reaches your team ready to close. No guessing, no dead forms, no full-name-before-help.</P>
<H n="04" t="The SamuEl Holdings.Ai approach"/>
<P>We start with a working demo using your real services, prices and policies, so you see it before committing. Website outdated, we upgrade it. Website fine, we add the assistant on top. Demo first, 50% deposit to start, delivery 3-7 days, training and support after launch.</P>
<H n="05" t="Why businesses choose SamuEl Holdings.Ai"/>
<P>We understand EcoCash, InnBucks, 【entity-WhatsApp¦canonical_name=WhatsApp】 selling, medical aid, lodge bookings and customers who want prices now. Mobile-first systems, clear USD prices on our Products page, checkout showing deposit before you commit. A digital salesman trained on your business, not a foreign template.</P>
<H n="06" t="Why waiting is expensive"/>
<P>Early businesses look modern and capture the market, late businesses pay more to catch up. Competitor answers in 10 seconds at 11pm, you answer at 8am, price stops being the deciding factor. Starting with a demo costs a conversation, waiting costs enquiries every week.</P>
<H n="07" t="Frequently asked questions"/>
<P><b className="text-white">Will AI replace staff?</b> No, it handles repetitive first replies so staff close serious customers.</P>
<P><b className="text-white">What if it does not know?</b> It collects the question and contact, hands over on 【entity-WhatsApp¦canonical_name=WhatsApp】 instead of guessing.</P>
<P><b className="text-white">What does it cost?</b> See Products for clear USD packages, 50% deposit, balance on delivery.</P>
</article>
<aside className="glass rounded-3xl p-7 lg:sticky lg:top-32">
<h3 className="text-3xl font-black">Get your demo</h3>
<p className="mt-3 leading-relaxed text-slate-300">See AI answering for your business before you pay full price.</p>
<ul className="mt-5 space-y-3 font-semibold text-slate-200"><li>Working demo first</li><li>50% deposit to start</li><li>Delivery 3-7 days</li><li>【entity-WhatsApp¦canonical_name=WhatsApp】 lead summaries</li><li>Training and support</li></ul>
<a href="/products" className="gold-btn mt-7 block rounded-full px-6 py-4 text-center font-black">See Products and Checkout</a>
<a href="https://wa.me/263784307443" target="_blank" className="mt-3 block rounded-full border border-emerald-300 px-6 py-4 text-center font-black text-emerald-300">【entity-WhatsApp¦canonical_name=WhatsApp】 SamuEl</a>
<div className="mt-8 border-t border-white/10 pt-6"><p className="font-black">More insights</p>{others.map(o=><a key={o[1]} href={"/blog/"+o[1]} className="mt-3 block font-bold text-cyan-300">{o[0]}</a>)}</div>
</aside>
</div></main>)}
