import Instrument from "./Components/Instrument";
import Link from "next/link";
import Photo from "./Components/Photo";
import LegacyLinks from "./Components/LegacyLinks";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="label">Lilongwe, Malawi</p>
            <h1>We build<br />software.<br /><em>We repair<br />survey gear.</em></h1>
            <p className="intro">From custom apps to total station repairs, our Lilongwe team helps you get work done in the office and in the field.</p>
            <div className="actions">
              <Link className="button" href="/contact">Start a project <span aria-hidden="true">↗</span></Link>
              <Link className="text-link" href="/projects">See our work <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <Instrument />
        </div>
      </section>

      <LegacyLinks />
      <nav className="wrap photo-links" aria-label="Explore FixNCode">
        {[
          ["/services", "Our services", "3912981"],
          ["/projects", "Project portfolio", "577585"],
          ["/about", "About FixNCode", "3862130"],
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
