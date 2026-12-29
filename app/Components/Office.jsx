import { company } from "@/assets/siteData";

export default function Office() {
  return (
    <div className="office">
      <p>{company.location}</p>
      <a className="text-link" href={company.mapUrl} target="_blank" rel="noreferrer">
        Get directions on Google Maps ↗
      </a>
      <small>Maps may show the Falls Estate library. Our workshop is next door.</small>
    </div>
  );
}
