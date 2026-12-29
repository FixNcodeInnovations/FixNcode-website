import Link from "next/link";
import Workshop from "./Components/Workshop";
import Office from "./Components/Office";
import RepairPrices from "./Components/RepairPrices";
import Photo from "./Components/Photo";
import LegacyLinks from "./Components/LegacyLinks";
import { company } from "@/assets/siteData";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <LegacyLinks />
      <section className="hero repair-hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="label">Lilongwe, Malawi</p>
            <h1>Survey equipment<br /><em>repairs &amp;<br />calibration.</em></h1>
            <p className="intro">We repair and calibrate total stations, auto levels and GPS/GNSS receivers at our Lilongwe workshop.</p>
            <div className="actions">
              <Link className="button" href="/contact?service=survey-repairs">Request a quote ↗</Link>
              <a className="text-link" href="#prices">Repair prices ↓</a>
            </div>
          </div>
          <Workshop />
        </div>
      </section>
      <section className="visit-band" aria-label="Visit the workshop">
        <div className="wrap">
          <div><h2>Visit our workshop</h2><Office /></div>
          <div><h2>Call us</h2><a href={"tel:+" + company.phoneRaw}>{company.phone}</a></div>
        </div>
      </section>
      <RepairPrices />
      <nav className="wrap photo-links" aria-label="Explore FixNCode">
        {[
          ["/services/survey-equipment", "Repairs & calibration", "microscope"],
          ["/projects", "Workshop & projects", "cases"],
          ["/services/software", "Software development", "577585"],
        ].map(([href, title, photo]) => (
          <Link key={href} href={href}>
            <Photo id={photo} sizes="(max-width: 760px) 90vw, 30vw" />
            <strong>{title} <span aria-hidden="true">↗</span></strong>
          </Link>
        ))}
      </nav>
    </>
  );
}
