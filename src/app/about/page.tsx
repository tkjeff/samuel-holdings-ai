export default function Page(){return(<main style={{maxWidth:1180,margin:"auto",padding:"120px 24px 90px",lineHeight:1.85}}>
<p style={{letterSpacing:4,color:"#34d399",fontWeight:800}}>ABOUT SAMUEL HOLDINGS.AI</p>
<h1 style={{fontSize:"clamp(44px,6vw,76px)",lineHeight:1.05,margin:"14px 0"}}>Engineering the digital future for Zimbabwe business.</h1>
<p style={{fontSize:20,maxWidth:820,opacity:.9}}>We build professional websites, AI chatbots and business systems that help companies answer faster, book more customers and operate with less manual work.</p>
<img src="/hero.jpg" alt="SamuEl Holdings.Ai" style={{width:"100%",height:460,objectFit:"cover",borderRadius:28,margin:"36px 0"}}/>
<h2 style={{fontSize:38}}>What we build</h2>
<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:24,marginTop:28}}>
{[
["AI Chatbots","Reservations, sales and support assistants that answer 24/7 and send ready leads to 【entity-WhatsApp¦canonical_name=WhatsApp】."],
["Professional Websites","Fast, mobile-first websites with clear prices, booking and trust built in."],
["Business Systems","Booking, dashboards, payments and custom platforms for growing operations."],
["【entity-WhatsApp¦canonical_name=WhatsApp】 Automation","Instant replies, qualification questions and clean lead summaries for your team."]
].map(x=><div key={x[0]} style={{border:"1px solid rgba(52,211,153,.35)",borderRadius:22,padding:28,background:"rgba(255,255,255,.04)"}}><h3 style={{fontSize:25}}>{x[0]}</h3><p style={{opacity:.88}}>{x[1]}</p></div>)}
</div>
<h2 style={{fontSize:38,marginTop:64}}>Who we help</h2>
<p style={{fontSize:18}}>Hotels and lodges, clinics and dental surgeries, real estate agencies, retail, schools, churches and service companies across Zimbabwe.</p>
<h2 style={{fontSize:38}}>How we work</h2>
<ol style={{fontSize:18}}>
<li><b>Demo first:</b> see your website or chatbot working before you commit.</li>
<li><b>Build fast:</b> professional design, real content, mobile-first.</li>
<li><b>Connect leads:</b> WhatsApp summaries your team can close.</li>
<li><b>Support and grow:</b> updates, training and improvements as you scale.</li>
</ol>
<div style={{border:"1px solid rgba(245,196,81,.5)",borderRadius:24,padding:34,marginTop:48}}>
<h2 style={{marginTop:0}}>Invest. Grow. Prosper.</h2>
<p>Tell us what you need, we show you a working demo.</p>
<a href="https://wa.me/263784307443" target="_blank" style={{display:"inline-block",background:"#00a651",color:"#fff",padding:"15px 28px",borderRadius:999,fontWeight:900,textDecoration:"none"}}>Chat on WhatsApp</a>
</div></main>)}
