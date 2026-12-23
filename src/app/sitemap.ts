import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
const base="https://samuelholdings.co.zw";
return ["","/about","/blog","/contact","/privacy","/blog/ai-chatbot-zimbabwe-business","/blog/website-cost-zimbabwe","/blog/hotels-direct-bookings"].map(p=>({url:base+p,lastModified:new Date()}));
}
