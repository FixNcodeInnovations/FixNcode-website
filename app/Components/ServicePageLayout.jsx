import RepairPrices from "./RepairPrices";
import Instrument from "./Instrument";
import Photo, { servicePhotos } from "./Photo";
import PageIntro from "@/app/Components/PageIntro";
import Image from "next/image";
import Link from "next/link";

export default function ServicePageLayout({ page }) {
  const words = page.title.split(" ");
  const accent = words.pop();
  const service = page.slug === "survey-equipment" ? "survey-repairs" : page.slug;
  return (
    <>
      <PageIntro back="/services" label="All services" title={words.join(" ")} accent={accent}>
        <p>{page.description}</p>
        <Link className="button" href={`/contact?service=${service}`}>Request a quote ↗</Link>
      </PageIntro>
      <section className="wrap section split">
        <header><h2>What we <em>cover.</em></h2><Photo id={servicePhotos[page.slug]} /></header>
        <ul className="detail-list offerings">
          {page.offerings.map(({ title, description }) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}
        </ul>
      </section>
      {page.slug === "survey-equipment" && (
        <>
        <RepairPrices />
        <section className="work section">
          <div className="wrap">
            <h2>At the <em>repair bench.</em></h2>
            <div className="bench-demo"><Instrument /></div>
            <div className="gallery repair-gallery">
              {["1", "2", "3", "4"].map((number) => (
                <figure key={number}><Image src={`/${number}.jpg`} alt="Survey equipment and tools on the repair bench" fill sizes="(max-width: 560px) 90vw, 45vw" /></figure>
              ))}
            </div>
          </div>
        </section>
        </>
      )}
      <section className="wrap section split">
        <h2>How we <em>help.</em></h2>
        <ul className="detail-list">{page.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
      </section>
    </>
  );
}
