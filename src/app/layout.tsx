import Script from "next/script";
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
export const metadata: Metadata = { title: "SamuEl Holdings.Ai - Websites, AI Chatbots, Software, POS", description: "We build digital salesmen that work 24/7. Harare, Zimbabwe." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><Script src="https://www.googletagmanager.com/gtag/js?id=G-6WJEJF70PN" strategy="afterInteractive" /><Script id="google-tag" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","G-6WJEJF70PN");`}</Script><Navbar />{children}<Footer /><Chatbot /></body></html>;
}


