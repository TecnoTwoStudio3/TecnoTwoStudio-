import { Rows, Cta } from "../../components/ui";
import { video } from "../../lib/data";

export const metadata = { title: "Video Editing | TecnoTwoStudio" };

export default function VideoEditingPage() {
  return (
    <div className="cine">
      <section className="wrap">
        <h1>Ogni taglio ha un motivo</h1>
        <div className="grid grid-cols-3 gap-3 my-10">
          {["Shorts", "Reels", "TikTok"].map((label) => (
            <figure key={label}>
              <div className="frame" aria-hidden="true" />
              <figcaption className="text-sm mt-2">{label}: anteprima concept</figcaption>
            </figure>
          ))}
        </div>
        <Rows items={video} />
        <Cta label="Richiedi informazioni" />
      </section>
    </div>
  );
}
