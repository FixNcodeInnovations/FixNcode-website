import Photo, { servicePhotos } from "./Photo";
import Link from "next/link";

const services = [
  { slug: "survey-equipment", title: "Survey repairs & calibration", description: "Diagnostics, repairs and calibration for total stations, GNSS receivers and levels." },
  { slug: "software", title: "Software development", description: "Websites, mobile apps and tools that fit the way your team works." },
  { slug: "hardware", title: "Hardware & IT support", description: "Device repairs and practical IT support for people and businesses." },
  { slug: "graphic-design", title: "Graphic design", description: "Visual identities, print materials and interfaces with a clear purpose." },
  { slug: "automotive", title: "NSSC Automotive", description: "See the vehicle services available through NSSC Automotive." },
];

export default function ServiceList() {
  return (
    <div className="rows">
      {services.map(({ slug, title, description }) => (
        <Link className="service-row" href={`/services/${slug}`} key={slug}>
          <Photo id={servicePhotos[slug]} sizes="(max-width: 600px) 90vw, 28vw" />
          <div><h2>{title}</h2><p>{description}</p></div><span aria-hidden="true">↗</span>
        </Link>
      ))}
    </div>
  );
}
