"use client";
import { useEffect, useState } from "react";
const options = ["Website", "AI Chatbot", "Website + AI Chatbot", "Online Shop", "POS System", "School / Church System", "Mobile App", "Something Else"];
export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [input, setInput] = useState("");
  const [d, setD] = useState({ need: "", name: "", business: "", budget: "", timeline: "", phone: "" });
  useEffect(() => { const t = setTimeout(() => setOpen(true), 2000); return () => clearTimeout(t); }, []);
  const choose = (need: string) => { setD({ ...d, need }); setStep(1); };
  const next = () => {
    if (!input.trim()) return;
    if (step === 0) setD({ ...d, need: input });
    if (step === 1) setD({ ...d, name: input });
    if (step === 2) setD({ ...d, business: input });
    if (step === 3) setD({ ...d, budget: input });
    if (step === 4) setD({ ...d, timeline: input });
    if (step === 5) setD({ ...d, phone: input });
    setInput(""); setStep(step + 1);
  };
  const questions = [
    "How can we help you today?",
    "Great choice. What is your name?",
    "What is your business name?",
    "What budget have you set aside? Example $150, $400, $800+",
    "When do you want it ready? Example this week, this month",
    "Last one, your WhatsApp number so we can reply?",
    "Perfect. Tap below and your request comes straight to SamuEl on WhatsApp."
  ];
  const finish = () => {
    const text = encodeURIComponent("Hello SamuEl Holdings.Ai, new website lead\nLooking for: " + d.need + "\nName: " + d.name + "\nBusiness: " + d.business + "\nBudget: " + d.budget + "\nTimeline: " + d.timeline + "\nWhatsApp: " + d.phone);
    window.open("https://wa.me/263784307443?text=" + text, "_blank");
  };
  if (!open) return <button onClick={() => setOpen(true)} className="fixed bottom-5 right-5 z-50 rounded-full bg-cyan-500 px-5 py-3 font-bold text-white shadow-2xl">Chat with SamuEl</button>;
  return <div style={{ width: "min(92vw, 370px)", height: "540px" }} className="fixed bottom-5 right-5 z-50 flex flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-slate-200">
    <div className="flex items-center justify-between bg-slate-950 p-4 text-white">
      <div><b>SamuEl Assistant</b><p className="text-xs text-cyan-300">Online, replies instantly</p></div>
      <button onClick={() => setOpen(false)} className="text-2xl leading-none">x</button>
    </div>
    <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4 text-sm">
      <div className="rounded-2xl rounded-tl-sm bg-white p-3 shadow-sm">Hello, welcome to SamuEl Holdings.Ai.</div>
      <div className="rounded-2xl rounded-tl-sm bg-white p-3 font-semibold shadow-sm">{questions[step]}</div>
      {d.need && <div className="ml-auto w-fit rounded-2xl rounded-tr-sm bg-cyan-600 p-3 text-white">{d.need}</div>}
      {step === 0 && <div className="grid gap-2">{options.map(o => <button key={o} onClick={() => choose(o)} className="rounded-full border border-cyan-600 bg-white px-4 py-2 text-left font-semibold text-cyan-700 transition hover:bg-cyan-600 hover:text-white">{o}</button>)}</div>}
      {step >= 6 && <button onClick={finish} className="w-full rounded-full bg-amber-400 py-3 font-bold text-slate-950">Send to SamuEl on WhatsApp</button>}
    </div>
    {step < 6 && <div className="flex gap-2 border-t bg-white p-3">
      <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && next()} placeholder={step === 0 ? "Or type what you need" : "Type here"} className="min-w-0 flex-1 rounded-full border px-4 py-2 text-sm outline-none focus:border-cyan-500" />
      <button onClick={next} className="rounded-full bg-cyan-600 px-4 font-bold text-white">Send</button>
    </div>}
  </div>;
}
