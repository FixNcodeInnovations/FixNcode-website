import Link from "next/link";
import PageIntro from "../Components/PageIntro";
import TeamPortrait from "../Components/TeamPortrait";
import { team } from "@/assets/assets";
import { faqs } from "@/assets/servicePages";

export const metadata = { title: "About | FixNCode Innovations", alternates: { canonical: "/about" } };

export default function About() {
  return (
    <>
      <PageIntro photo="auto-level" label="About FixNCode" title="Based in" accent="Lilongwe.">
        <p>We repair and calibrate survey instruments behind Simama Hotel, next to the National Library in Lilongwe. Our team also builds software for fieldwork and reporting.</p>
        <Link href="/meet-our-team" className="text-link">Meet the team ↗</Link>
      </PageIntro>
      <section className="wrap section about-story reveal">
        <Link className="bench-member" href="/meet-our-team/4">
          <TeamPortrait member={team[4]} />
          <strong>{team[4].name} ↗</strong>
          <p>{team[4].role}</p>
        </Link>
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
