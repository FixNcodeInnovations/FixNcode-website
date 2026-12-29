import Link from "next/link";
import PageIntro from "../Components/PageIntro";
import ServiceList from "../Components/ServiceList";

export const metadata = { alternates: { canonical: "/services" }, title: "Services | FixNCode Innovations" };

export default function Services() {
  return (
    <>
      <PageIntro label="Services" title="What we" accent="do.">
        <p>Choose a service to see the equipment we repair, the software we build and the support we offer.</p>
        <Link className="text-link" href="/contact">Discuss a job ↗</Link>
      </PageIntro>
      <section className="wrap catalogue" aria-label="Our services">
        <ServiceList />
      </section>
    </>
  );
}
