import { websites, chatbots, software, pos, extras, packages, Item } from "@/data/pricing";
export type Product = Item & { slug:string; category:string; image:string };
const slugify=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const make=(category:string,image:string,items:Item[]):Product[]=>items.map(i=>({...i,category,image,slug:slugify(i.name)}));
export const products:Product[]=[
...make("Websites","/blog/website.jpg",websites),
...make("AI Chatbots","/blog/ai-chatbot.jpg",chatbots),
...make("Software","/blog/clinic.jpg",software),
...make("POS","/blog/whatsapp.jpg",pos),
...make("Extras","/blog/real-estate.jpg",extras),
...make("Packages","/hero.jpg",packages)];
export const categories=["All","Websites","AI Chatbots","Software","POS","Extras","Packages"];
export const amountOf=(price:string)=>{const m=price.match(/\$([\d,]+)/);return m?parseInt(m[1].replace(/,/g,"")):0};
