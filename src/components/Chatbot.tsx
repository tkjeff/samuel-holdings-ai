"use client";
import { useEffect, useRef, useState } from "react";
const options = ["Website", "AI Chatbot", "Website + AI Chatbot", "Online Shop", "POS System", "School / Church System", "Mobile App", "Something Else"];
const budgets = ["Under $150", "$150 - $400", "$400 - $800", "$800+"];
const timelines = ["This week", "This month", "Just researching"];
export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<{ from: string; text: string }[]>([{ from: "bot", text: "Hello, welcome to SamuEl Holdings.Ai." }, { from: "bot", text: "How can we help you today?" }]);
  const [d, setD] = useState({ need: "", name: "", business: "", budget: "", timeline: "", phone: "" });
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => { const count = Number(sessionStorage.getItem("sh-page-visits") || "0") + 1; sessionStorage.setItem("sh-page-visits", String(count)); if ((count - 1) % 4 !== 0) return; const t = setTimeout(() => setOpen(true), 2000); return () => clearTimeout(t); }, []);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, typing, open]);
  const questions = ["", "Great choice. What is your name?", "What is your business name?", "What budget have you set aside?", "When do you want it ready?", "Last one, your WhatsApp number so we can reply?", "Perfect. Here is your request, tap below and it comes straight to SamuEl."];
  const answer = (value: string) => {
    const v = value.trim(); if (!v || typing) return;
    const keys = ["need", "name", "business", "budget", "timeline", "phone"];
    const updated = { ...d, [keys[step]]: v }; setD(updated);
    setMsgs(m => [...m, { from: "user", text: v }]); setInput(""); setTyping(true);
    const nextStep = step + 1;
    setTimeout(() => { setTyping(false); setStep(nextStep); setMsgs(m => [...m, { from: "bot", text: questions[nextStep] }]); }, 850);
  };
  const finish = () => {
    const text = encodeURIComponent("Hello SamuEl Holdings.Ai, new lead\nLooking for: " + d.need + "\nName: " + d.name + "\nBusiness: " + d.business + "\nBudget: " + d.budget + "\nTimeline: " + d.timeline + "\nWhatsApp: " + d.phone);
    window.open("https://wa.me/263784307443?text=" + text, "_blank");
  };
  if (!open) return <button onClick={() => setOpen(true)} className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-emerald-500 py-2 pl-2 pr-5 font-bold text-white green-flicker">
    <span className="relative grid h-11 w-11 place-items-center rounded-full bg-emerald-950 text-lg">S<span className="ring-pulse absolute inset-0 rounded-full border-2 border-emerald-300" /></span>
    Chat with SamuEl
    <span className="h-2.5 w-2.5 rounded-full bg-white" />
  </button>;
  return <div style={{ width: "min(94vw, 385px)", height: "min(86vh, 580px)" }} className="bot-slide-up fixed bottom-5 right-5 z-50 flex flex-col overflow-hidden rounded-3xl bg-white text-slate-900 shadow-2xl ring-1 ring-emerald-200">
    <div className="relative overflow-hidden bg-emerald-950 p-4 text-white">
      <div className="absolute -right-10 -top-14 h-36 w-36 rounded-full bg-emerald-400 opacity-25 blur-2xl" />
      <div className="relative flex items-center gap-3">
        <div className="green-flicker relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-emerald-500 text-xl font-extrabold">S<span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-emerald-950 bg-emerald-300" /></div>
        <div className="min-w-0 flex-1"><b className="block truncate">SamuEl Assistant</b><p className="text-xs text-emerald-200">Online - replies instantly</p></div>
        <button onClick={() => setOpen(false)} className="rounded-full bg-white/10 px-3 py-1 text-lg leading-none">-</button>
      </div>
      <div className="relative mt-4 h-1.5 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-emerald-400 transition-all duration-500" style={{ width: Math.min(100, (step / 6) * 100) + "%" }} /></div>
      <p className="relative mt-2 text-xs text-emerald-100">{step >= 6 ? "Ready to send" : "Step " + (step + 1) + " of 6"}</p>
    </div>
    <div className="flex-1 space-y-3 overflow-y-auto bg-gradient-to-b from-emerald-50 to-slate-50 p-4 text-sm">
      {msgs.map((m, i) => m.from === "bot"
        ? <div key={i} className="msg-in flex gap-2"><span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-emerald-600 text-xs font-bold text-white">S</span><div className="max-w-xs rounded-2xl rounded-tl-sm bg-white p-3 text-slate-900 leading-6 shadow-sm ring-1 ring-slate-100">{m.text}</div></div>
        : <div key={i} className="msg-in ml-auto w-fit max-w-xs rounded-2xl rounded-tr-sm bg-emerald-600 p-3 leading-6 text-white shadow-sm">{m.text}</div>)}
      {typing && <div className="flex gap-2"><span className="mt-1 grid h-7 w-7 place-items-center rounded-full bg-emerald-600 text-xs font-bold text-white">S</span><div className="flex gap-1 rounded-2xl rounded-tl-sm bg-white p-3 text-slate-900 shadow-sm"><span className="typing-dot h-2 w-2 rounded-full bg-emerald-500" /><span className="typing-dot h-2 w-2 rounded-full bg-emerald-500" style={{ animationDelay: ".15s" }} /><span className="typing-dot h-2 w-2 rounded-full bg-emerald-500" style={{ animationDelay: ".3s" }} /></div></div>}
      {!typing && step === 0 && <div className="grid grid-cols-2 gap-2 pl-9">{options.map(o => <button key={o} onClick={() => answer(o)} className="rounded-2xl border border-emerald-300 bg-white px-3 py-2.5 text-left font-semibold text-emerald-800 shadow-sm transition hover:bg-emerald-600 hover:text-white">{o}</button>)}</div>}
      {!typing && step === 3 && <div className="flex flex-wrap gap-2 pl-9">{budgets.map(o => <button key={o} onClick={() => answer(o)} className="rounded-full border border-emerald-300 bg-white px-4 py-2 font-semibold text-emerald-800 transition hover:bg-emerald-600 hover:text-white">{o}</button>)}</div>}
      {!typing && step === 4 && <div className="flex flex-wrap gap-2 pl-9">{timelines.map(o => <button key={o} onClick={() => answer(o)} className="rounded-full border border-emerald-300 bg-white px-4 py-2 font-semibold text-emerald-800 transition hover:bg-emerald-600 hover:text-white">{o}</button>)}</div>}
      {!typing && step >= 6 && <div className="msg-in ml-9 rounded-2xl bg-emerald-950 p-4 text-white shadow-lg">
        <p className="text-xs font-bold tracking-widest text-emerald-300">YOUR REQUEST</p>
        <p className="mt-2 leading-7">{d.need}<br />{d.name} ? {d.business}<br />Budget: {d.budget}<br />Timeline: {d.timeline}<br />WhatsApp: {d.phone}</p>
        <button onClick={finish} className="green-flicker mt-4 w-full rounded-full bg-emerald-500 py-3 font-bold text-white">Send to SamuEl on WhatsApp</button>
      </div>}
      <div ref={bottomRef} />
    </div>
    {step < 6 && <div className="flex items-center gap-2 border-t bg-white p-3">
      <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && answer(input)} placeholder={step === 0 ? "Or type what you need..." : "Type your answer..."} className="min-w-0 flex-1 rounded-full bg-slate-100 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 outline-none ring-emerald-400 focus:bg-white focus:ring-2" />
      <button onClick={() => answer(input)} className="green-flicker grid h-11 w-11 shrink-0 place-items-center rounded-full bg-emerald-500 text-lg font-bold text-white">&gt;</button>
    </div>}
    <p className="bg-white pb-2 text-center text-xs text-slate-400">Powered by SamuEl Holdings.Ai</p>
  </div>;
}


