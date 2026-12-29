import PageIntro from "@/app/Components/PageIntro";
import Link from "next/link";
import { notFound } from "next/navigation";
import TeamPortrait from "@/app/Components/TeamPortrait";
import { team } from "@/assets/assets";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const index = Number(id);
  const member = /^\d+$/.test(id) ? team[index] : undefined;
  if (!member) return {};

  return {
    title: member.name + " | FixNCode Innovations",
    alternates: { canonical: "/meet-our-team/" + index },
  };
}

const memberDescriptions = [
  "Sydney is a visionary leader and expert developer with a passion for building robust, scalable solutions. With years of experience in both software and surveying, he brings a unique perspective to every project. As our CEO and Lead Developer, he oversees all technical operations and ensures the highest quality standards in our deliverables.",
  "Edward is a technology enthusiast and senior developer with deep expertise in full-stack development, machine learning, and cybersecurity. He is known for his innovative approach and dedication to quality. As our CTO, he leads our technical strategy and mentors the development team.",
  "Fahad is an IT specialist with a strong background in network administration, cybersecurity, and IT support. He ensures that all systems run smoothly and securely. His expertise in IT infrastructure and security protocols makes him an invaluable asset to our team.",
  "Norbet is an engineer and educator with a knack for curriculum development and mechanics. He is committed to fostering learning and technical excellence. His background in education and engineering brings a unique perspective to our projects.",
  "Chimwemwe is a highly skilled hardware and software technician with extensive experience in repairing laptops, phones, and various electronic gadgets. He specializes in both hardware maintenance and software troubleshooting, providing comprehensive device diagnostics and component replacement services. His expertise in data recovery and device optimization makes him the go-to expert for all gadget-related issues."
];

const teamPhones = {
  0: '0993698100', // Sydney
  1: '0990854388', // Edward
  2: '0991453044', // Fahad
  3: '0991640923', // Norbet
  4: '0991234567'  // Chimwemwe
};

const memberDetails = [
  {
    location: "Lilongwe, Malawi",
    languages: ["English", "Chichewa"],
    specialties: ["Software Development", "Surveying", "Project Management"]
  },
  {
    location: "Lilongwe, Malawi",
    languages: ["English", "Chichewa", "Spanish"],
    specialties: ["Full-Stack Development", "Machine Learning", "Cybersecurity"],
    portfolio: "https://my-portfolio-d7rs.onrender.com/"
  },
  {
    location: "Lilongwe, Malawi",
    languages: ["English", "Chichewa"],
    specialties: ["Network Administration", "Cybersecurity", "IT Support"]
  },
  {
    location: "Lilongwe, Malawi",
    languages: ["English", "Chichewa"],
    specialties: ["Mechanical Engineering", "Education", "Curriculum Development"]
  },
  {
    location: "Lilongwe, Malawi",
    languages: ["English", "Chichewa"],
    specialties: ["Hardware Repair", "Software Troubleshooting", "Device Diagnostics", "Data Recovery"]
  }
];


export function generateStaticParams() {
  return team.map((_, index) => ({ id: String(index) }));
}

export default async function TeamMemberPage({ params }) {
  const { id } = await params;
  const index = Number(id);
  const member = /^\d+$/.test(id) ? team[index] : undefined;
  if (!member) notFound();
  const details = memberDetails[index];
  return (
    <>
      <PageIntro label="All team members" back="/meet-our-team"
        title={member.name.split(" ")[0]} accent={member.name.split(" ").slice(1).join(" ")}>
        <p>{member.role}</p>
        <Link className="text-link" href="/contact">Discuss a project ↗</Link>
      </PageIntro>
      <section className="wrap section split profile" aria-label="Profile">
        <TeamPortrait member={member} />
        <div>
          <p className="intro">{memberDescriptions[index]}</p>
          <dl>
            <dt>Location</dt><dd>{details.location}</dd>
            <dt>Languages</dt><dd>{details.languages.join(", ")}</dd>
            <dt>Specialties</dt><dd>{details.specialties.join(", ")}</dd>
            <dt>Phone</dt><dd><a href={`tel:+265${teamPhones[index].slice(1)}`}>{teamPhones[index]}</a></dd>
          </dl>
          {details.portfolio && <a className="text-link" href={details.portfolio}>View portfolio ↗</a>}
        </div>
      </section>
    </>
  );
}
