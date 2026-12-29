import Photo from "../Components/Photo";
import Link from "next/link";
import Image from "next/image";
import PageIntro from "../Components/PageIntro";
import { projects } from "@/assets/siteData";
import { assets } from "@/assets/assets";

export const metadata = { alternates: { canonical: "/projects" }, title: "Projects | FixNCode Innovations" };

export default function Projects() {
  const published = projects.filter(project => project.imageKey && project.siteUrl !== "#");
  const ongoing = projects.filter(project => project.status === "In Progress");
  return (
    <>
      <PageIntro photo="cases" label="Projects" title="Selected" accent="work.">
        <p>See what happens at our repair bench, then explore the software we’ve built for survey teams.</p>
        <Link className="text-link" href="/services/survey-equipment">Repairs and calibration ↗</Link>
      </PageIntro>
      <section className="wrap section bench-projects">
        <h2>Inside the <em>workshop.</em></h2>
        <div className="bench-grid">
          {[
            ["auto-level", "Auto level disassembly"],
            ["component", "Instrument components"],
            ["microscope", "Circuit board inspection"],
          ].map(([photo, title]) => (
            <a key={photo} href={"/photos/" + photo + ".jpg"} target="_blank" rel="noreferrer">
              <Photo id={photo} /><strong>{title} ↗</strong>
            </a>
          ))}
        </div>
      </section>
      <section className="wrap showcase" aria-label="Completed projects">
        <h2>Software <em>projects.</em></h2>
        {published.map((project, index) => (
          <article className="case" key={project.title}>
            <a className="case-image" href={assets[project.imageKey].src} target="_blank" rel="noreferrer" aria-label={"Open " + project.title + " screenshot in a new tab"}>
              <span className="site-strip" aria-hidden="true">{project.title} · Preview</span>
              <Image src={assets[project.imageKey]} alt={project.title + " website screenshot"} sizes="(max-width: 900px) 90vw, 50vw" />
            </a>
            <div>
              <div className="label">Project {String(index + 1).padStart(2, "0")}</div>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <p className="tools">{project.tools.join(" · ")}</p>
              {project.localPath ? (
                <Link className="text-link" href={project.localPath}>Visit homepage ↗</Link>
              ) : (
                <a className="text-link" href={project.screenshotOnly ? assets[project.imageKey].src : project.siteUrl}
                  target="_blank" rel="noreferrer">
                  {project.screenshotOnly ? "View full screenshot" : "Visit site"} ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </section>
      <section className="work section">
        <div className="wrap split">
          <header><h2>In <em>progress.</em></h2><Photo id="546819" /></header>
          <div className="rows">
            {ongoing.map(project => (
              <details key={project.title}>
                <summary>{project.title}</summary>
                <p>{project.description}</p>
                <p className="tools">{project.tools.join(" · ")}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
