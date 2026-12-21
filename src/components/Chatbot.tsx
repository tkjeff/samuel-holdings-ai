"use client";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Maximize2, Minimize2 } from "lucide-react";
import { siteConfig } from "@/config/site";
type Msg = { from: "bot" | "user"; text: string };
const services = ["Website + AI Chatbot", "AI Chatbot Only", "Booking System", "POS System", "Software / Dashboard", "Mobile App", "Logo / Google Profile"];
const questions = [
  "What is your full name?",
  "What is your business name and what do you sell?",
  "Which service do you need? Tap a button below or type it.",
  "What is your budget in USD? Example: $300, $500, $1000",
  "When do you need it ready? Example: this week, this month",
  "Last one: what is your WhatsApp number?",
];
export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Hello, welcome to SamuEl Holdings.Ai. We build websites, AI chatbots, software and POS that work 24/7. I will ask 6 quick questions and send your project straight to our team on WhatsApp. " + questions[0] }]);
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => { const t = setTimeout(() => setOpen(true), 2000); return () => clearTimeout(t); }, []);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, open]);
  function waLink(all: string[]) {
    const text = "New Lead - SamuEl Holdings.Ai Website\nName: " + all[0] + "\nBusiness: " + all[1] + "\nService: " + all[2] + "\nBudget: " + all[3] + "\nTimeline: " + all[4] + "\nWhatsApp: " + all[5];
    return "https://wa.me/" + siteConfig.whatsapp + "?text=" + encodeURIComponent(text);
  }
  function send(text: string) {
    if (!text.trim() || done) return;
    const all = [...answers, text];
    setAnswers(all); setInput("");
    if (step < questions.length - 1) {
      setStep(step + 1);
      setMsgs((m) => [...m, { from: "user", text }, { from: "bot", text: questions[step + 1] }]);
    } else {
      setDone(true);
      setMsgs((m) => [...m, { from: "user", text }, { from: "bot", text: "Perfect, thank you " + all[0] + ". I have captured everything. Tap the gold button below to send your project to our WhatsApp now. We reply with your quote. Remember: 50% deposit, delivery 3-7 days." }]);
    }
  }
  return (
    <>
      <button onClick={() => setOpen(!open)} className="fixed bottom-5 right-5 z-50 grid h-16 w-16 place-items-center rounded-full bg-cyan-400 text-[#020617] shadow-[0_0_30px_rgba(34,211,238,.7)] hover:scale-105">{open ? <X /> : <MessageCircle />}</button>
      {open && (
        <div className={"fixed z-50 flex flex-col overflow-hidden bg-[#071224] shadow-2xl ring-1 ring-cyan-400/40 transition-all " + (expanded ? "inset-3 rounded-3xl md:inset-auto md:bottom-5 md:right-5 md:h- md:w-" : "bottom-24 right-5 h- max-h-[calc(100vh-120px)] w- max-w- rounded-3xl")}>
          <div className="flex items-center justify-between bg-[#020617] p-4">
            <div><b>SamuEl Assistant</b><p className="text-xs text-cyan-300">Online - project intake</p></div>
            <div className="flex">
              <button onClick={() => setExpanded(!expanded)} className="rounded-full p-2 hover:bg-white/10">{expanded ? <Minimize2 size={18} /> : <Maximize2 size={18} />}</button>
              <button onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-white/10"><X size={18} /></button>
            </div>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#0b1b33] p-4 text-sm">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === "user" ? "text-right" : ""}>
                <span className={"inline-block max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-left leading-relaxed " + (m.from === "user" ? "bg-cyan-400 text-[#020617]" : "bg-white/10")}>{m.text}</span>
              </div>
            ))}
            {done && <a href={waLink(answers)} target="_blank" className="gold-btn block rounded-2xl px-4 py-3.5 text-center font-extrabold">Send My Project to WhatsApp</a>}
            <div ref={bottomRef} />
          </div>
          {step === 2 && !done && (
            <div className="flex flex-wrap gap-2 bg-[#071224] p-3">
              {services.map((s) => <button key={s} onClick={() => send(s)} className="rounded-full border border-cyan-400/60 px-3 py-1.5 text-xs font-bold text-cyan-300 hover:bg-cyan-400 hover:text-[#020617]">{s}</button>)}
            </div>
          )}
          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex border-t border-white/10 bg-[#071224]">
            <input value={input} onChange={(e) => setInput(e.target.value)} className="flex-1 bg-transparent p-3.5 text-white outline-none placeholder:text-slate-400" placeholder={done ? "Lead captured" : "Type your answer..."} disabled={done} />
            <button className="bg-cyan-400 px-5 text-[#020617]"><Send size={18} /></button>
          </form>
        </div>
      )}
    </>
  );
}

