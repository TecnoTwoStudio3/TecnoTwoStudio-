import Link from "next/link";
export const Rows=({items}:{items:string[][]})=><div>{items.map(([t,d])=><div className="row" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>;
export const Cta=({label="Richiedi un preventivo"})=><Link className="btn mt-8" href="/contatti/">{label}</Link>;
export const Mockups=()=><div className="grid grid-cols-[5fr_3fr_2fr] items-end gap-3 my-10" aria-label="Mockup dimostrativi: computer, tablet, telefono">{["aspect-[4/3]","aspect-[3/4]","aspect-[9/17]"].map(a=><div key={a} className={"device overflow-hidden "+a}><i/><i/><i/></div>)}</div>;
