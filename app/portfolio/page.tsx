"use client";
import {useState} from "react";import {works} from "../../lib/data";
export default function P(){const [f,setF]=useState("Tutti");return <section className="wrap"><h1>Concept</h1><p className="my-6">Progetti dimostrativi, non lavori per clienti.</p>
<div className="flex flex-wrap gap-2 mb-8">{["Tutti","Web Design","Video Editing"].map(c=><button key={c} aria-pressed={f===c} onClick={()=>setF(c)} className={f===c?"btn":"btn ghost"}>{c}</button>)}</div>
<div className="grid sm:grid-cols-2 gap-8">{works.filter(w=>f==="Tutti"||w.cat===f).map(w=><article key={w.name}><div className="device aspect-video"><i/><i/><i/></div><h3 className="mt-3">{w.name}</h3><p className="text-sm text-neutral-400">{w.cat}. {w.text}</p></article>)}</div></section>}
