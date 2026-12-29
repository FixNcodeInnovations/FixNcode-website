import Link from "next/link";
import PageIntro from "../Components/PageIntro";
import Photo from "../Components/Photo";
import { faqs } from "@/assets/servicePages";

export const metadata = { title: "About | FixNCode Innovations", alternates: { canonical: "/about" } };

export default function About() {
  return (
    <>
      <PageIntro photo="7688336" label="About FixNCode" title="Based in" accent="Lilongwe.">
        <p>We’re a team of developers, designers and repair technicians in Airwing, Malawi. We work with local clients and take on software projects remotely.</p>
        <Link href="/meet-our-team" className="text-link">Meet the team ↗</Link>
      </PageIntro>
      <section className="wrap section about-story reveal">
        <Photo id="3912981" />
        <div>
          <div className="label">Our work</div>
          <h2>From the field<br />to the <em>office.</em></h2>
          <p>A survey crew needs reliable instruments on site and a way to turn measurements into reports back at the office. Our team works on both parts of that job.</p>
          <p>At the repair bench we diagnose faults and calibrate equipment. On the software side we build tools for collecting data, checking results and sharing reports.</p>
          <Link href="/projects" className="text-link">See our projects ↗</Link>
        </div>
      </section>
      <section className="wrap section split">
        <header><h2>Common <em>questions.</em></h2><Link className="text-link" href="/contact">Ask us a question ↗</Link></header>
        <div className="rows faq">
          {faqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </section>
    </>
  );
}
