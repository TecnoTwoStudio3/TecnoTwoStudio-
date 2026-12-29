"use client";
import {motion,MotionConfig} from "framer-motion";
import Link from "next/link";
export default function Hero(){return <MotionConfig reducedMotion="user"><section className="wrap grid md:grid-cols-[3fr_2fr] items-center gap-8">
<motion.div initial={{y:30,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:.8}}>
<p className="logo mb-6">TecnoTwoStudio</p><h1>Trasformiamo idee in esperienze digitali.</h1>
<p className="my-6 max-w-xl">Web design e video editing per aziende, creator e progetti che vogliono distinguersi.</p>
<div className="flex flex-wrap gap-3"><a className="btn" href="#servizi">Scopri i servizi</a><Link className="btn ghost" href="/contatti/">Parliamo del tuo progetto</Link></div></motion.div>
<div className="stage" aria-hidden><div className="plane"/><div className="plane"/></div></section></MotionConfig>}
