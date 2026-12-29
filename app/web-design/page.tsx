import {Rows,Cta,Mockups} from "../../components/ui";import {web} from "../../lib/data";
export const metadata={title:"Web Design | TecnoTwoStudio"};
export default function P(){return <section className="wrap"><h1>Siti che si capiscono al primo sguardo</h1><Mockups/><Rows items={web}/><Cta/></section>}
