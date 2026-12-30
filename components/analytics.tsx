"use client";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
declare global{interface Window{gtag?: (...args:unknown[])=>void;dataLayer?:unknown[]}}
export default function Analytics({gaId}:{gaId:string}){const pathname=usePathname();const [choice,setChoice]=useState<"accepted"|"rejected"|null>(null);
useEffect(()=>{const saved=localStorage.getItem("tts-analytics-consent");if(saved==="accepted"||saved==="rejected")setChoice(saved)},[]);
useEffect(()=>{if(choice==="accepted"){window.gtag?.("consent","update",{analytics_storage:"granted"});window.gtag?.("event","page_view",{page_path:pathname,page_location:window.location.href})}},[choice,pathname]);
useEffect(()=>{if(choice!=="accepted")return;const onClick=(event:MouseEvent)=>{const target=event.target as HTMLElement|null;const el=target?.closest("a,button");if(!el)return;const label=(el.textContent||el.getAttribute("aria-label")||el.getAttribute("href")||"elemento").trim().slice(0,100);window.gtag?.("event","click",{event_category:el.tagName.toLowerCase(),event_label:label,link_url:el instanceof HTMLAnchorElement?el.href:undefined})};document.addEventListener("click",onClick);return()=>document.removeEventListener("click",onClick)},[choice]);
function save(value:"accepted"|"rejected"){localStorage.setItem("tts-analytics-consent",value);setChoice(value)}
if(choice!==null)return null;
return <aside className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl rounded-xl border border-neutral-700 bg-neutral-950 p-4 shadow-xl" aria-label="Preferenze cookie"><p className="text-sm text-neutral-200">Usiamo Google Analytics, solo con il tuo consenso, per capire come viene usato il sito e migliorarlo. Puoi accettare o rifiutare i cookie analitici. <a className="underline" href="/privacy/">Privacy</a>.</p><div className="mt-3 flex flex-wrap gap-3"><button className="btn" onClick={()=>save("accepted")}>Accetta</button><button className="btn ghost" onClick={()=>save("rejected")}>Rifiuta</button></div></aside>}
