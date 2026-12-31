import Link from "next/link";

export const Rows = ({ items }: { items: string[][] }) => (
  <div>
    {items.map(([title, description]) => (
      <div className="row" key={title}>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    ))}
  </div>
);

export const Cta = ({ label = "Richiedi un preventivo" }) => (
  <Link className="btn mt-8" href="/contatti/">{label}</Link>
);

export const Mockups = () => (
  <div className="grid grid-cols-[5fr_3fr_2fr] items-end gap-3 my-10" aria-hidden="true">
    {["aspect-[4/3]", "aspect-[3/4]", "aspect-[9/17]"].map((aspect) => (
      <div key={aspect} className={"device overflow-hidden " + aspect}>
        <i /><i /><i />
      </div>
    ))}
  </div>
);
