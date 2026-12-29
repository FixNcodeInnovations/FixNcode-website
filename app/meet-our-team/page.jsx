import PageIntro from "@/app/Components/PageIntro";
import Link from "next/link";
import TeamPortrait from "@/app/Components/TeamPortrait";
import { team } from "@/assets/assets";

export const metadata = { alternates: { canonical: "/meet-our-team" }, title: "Our team | FixNCode Innovations" };

export default function TeamPage() {
  return (
    <>
      <PageIntro photo="microscope" label="FixNCode Innovations" title="Meet the" accent="team.">
        <p>Meet the technicians, engineers and developers behind our survey repairs, calibration and software services.</p>
        <Link className="text-link" href="/contact">Contact the team ↗</Link>
      </PageIntro>
      <section className="wrap section people directory" aria-label="Team members">
        {team.map((member, index) => (
          <article className="reveal" key={member.name}>
            <Link href={`/meet-our-team/${index}`} className="person">
              <TeamPortrait member={member} />
              <h2>{member.name} <span aria-hidden="true">↗</span></h2>
            </Link>
            <p>{member.role}</p>
          </article>
        ))}
        <aside className="team-note reveal">
          <p className="label">Work with us</p>
          <h2>Who can <em>help?</em></h2>
          <p>Tell us about your project or the equipment you need repaired. We’ll connect you with the right person.</p>
          <Link className="text-link" href="/contact">Contact the team ↗</Link>
        </aside>
      </section>
    </>
  );
}
