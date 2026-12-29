import {Rows,Cta} from "../../components/ui";import {video} from "../../lib/data";
export const metadata={title:"Video Editing | TecnoTwoStudio"};
export default function P(){return <div className="cine"><section className="wrap"><h1>Ogni taglio ha un motivo</h1><div className="grid grid-cols-3 gap-3 my-10">{["Shorts","Reels","TikTok"].map(x=><figure key={x}><div className="frame"/><figcaption className="text-sm mt-2">{x}: anteprima concept</figcaption></figure>)}</div><Rows items={video}/><Cta label="Richiedi informazioni"/></section></div>}
