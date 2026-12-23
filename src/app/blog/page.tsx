const posts=[
["AI Chatbots","How AI Chatbots Help Zimbabwe Businesses Get More Customers","Answer enquiries in seconds, 24/7, and send ready buyers to WhatsApp.","/blog/ai-chatbot-zimbabwe-business","4 min read","/blog/ai-chatbot.jpg"],
["Websites","How Much Does a Professional Website Cost in Zimbabwe?","Real price factors, what to avoid, and what a website must do to pay for itself.","/blog/website-cost-zimbabwe","5 min read","/blog/website.jpg"],
["Hotels","How Hotels in Victoria Falls Can Get More Direct Bookings","Keep commission money by turning website visitors into direct reservations.","/blog/hotels-direct-bookings","4 min read","/blog/hotel.jpg"],
["Automation","WhatsApp Business Automation for Zimbabwe Companies","Instant replies, qualified leads and clean summaries for your team.","/blog/whatsapp-business-automation","4 min read","/blog/whatsapp.jpg"],
["Healthcare","Why Clinics and Dental Surgeries Need Online Booking","Patients book with whoever replies first. Be first, even after hours.","/blog/clinic-booking-system","4 min read","/blog/clinic.jpg"],
["Real Estate","How Real Estate Agents in Zimbabwe Can Get Better Leads","Area, budget, bedrooms, timeline: qualify buyers before you call.","/blog/real-estate-leads-zimbabwe","4 min read","/blog/real-estate.jpg"]];
export default function Page(){return(<main style={{maxWidth:1180,margin:"auto",padding:"130px 24px 90px"}}>
<p style={{letterSpacing:4,color:"#34d399",fontWeight:800}}>SAMUEL HOLDINGS.AI INSIGHTS</p>
<h1 style={{fontSize:"clamp(42px,6vw,72px)",margin:"12px 0"}}>Grow your business with AI</h1>
<p style={{fontSize:19,lineHeight:1.8,opacity:.85,maxWidth:760}}>Practical guides for Zimbabwe hotels, clinics, real estate and growing companies: websites, AI chatbots, WhatsApp automation and direct bookings.</p>
<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))",gap:26,marginTop:48}}>
{posts.map(p=><a key={p[3]} href={p[3]} style={{textDecoration:"none",color:"inherit",border:"1px solid rgba(52,211,153,.35)",borderRadius:22,padding:0,overflow:"hidden",background:"rgba(255,255,255,.04)"}}><img src={p[5]} alt={p[1]} style={{width:"100%",height:220,objectFit:"cover",display:"block"}}/><div style={{padding:28}}>
<small style={{letterSpacing:3,color:"#f5c451",fontWeight:800}}>{p[0].toUpperCase()} - {p[4]}</small>
<h2 style={{fontSize:28,lineHeight:1.25}}>{p[1]}</h2>
<p style={{lineHeight:1.75,opacity:.85}}>{p[2]}</p>
<b style={{color:"#34d399"}}>Read article →</b></div></a>)}
</div></main>)}

