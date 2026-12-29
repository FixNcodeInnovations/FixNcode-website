import Link from "next/link";
import PageIntro from "../Components/PageIntro";
import ServiceList from "../Components/ServiceList";

export const metadata = { alternates: { canonical: "/services" }, title: "Services | FixNCode Innovations" };

export default function Services() {
  return (
    <>
      <PageIntro label="Services" title="What we" accent="do.">
        <p>Our workshop repairs and calibrates survey instruments. We also build apps, repair hardware and provide IT and design services.</p>
        <Link className="text-link" href="/services/survey-equipment">Explore repairs ↗</Link>
      </PageIntro>
      <section className="wrap catalogue" aria-label="Our services">
        <ServiceList />
      </section>
    </>
  );
}
