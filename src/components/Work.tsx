export default function Work() {
  const items = [
    { title: "Kundiona Surgery", desc: "Medical website with AI assistant, booking and patient guidance. Harare.", tag: "Website + AI Chatbot" },
    { title: "Access Homes", desc: "Real estate demo with property listings and AI lead capture for viewings.", tag: "Website + AI Chatbot" },
    { title: "Your Business Next", desc: "Lodge, clinic, salon, school, shop or church. We build your digital salesman.", tag: "Book Your Slot" },
  ];
  return (
    <section id="work" className="mx-auto max-w-7xl px-6 pb-20">
      <h2 className="text-center text-4xl font-black">Recent <span className="gold">Work</span></h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {items.map((i) => (
          <div key={i.title} className="glass rounded-3xl p-7">
            <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-xs font-bold text-cyan-300">{i.tag}</span>
            <h3 className="mt-4 text-2xl font-extrabold">{i.title}</h3>
            <p className="mt-2 text-slate-400">{i.desc}</p>
          </div>
        ))}
      </div>
      <div id="products" className="glass mx-auto mt-14 max-w-4xl rounded-3xl p-8 text-center">
        <h3 className="text-2xl font-black">How it works</h3>
        <p className="mt-3 text-slate-300">1. Chat with our assistant below &nbsp; 2. We capture your project details &nbsp; 3. Details land on our WhatsApp &nbsp; 4. We quote, you pay 50%, we build in 3-7 days.</p>
      </div>
    </section>
  );
}
