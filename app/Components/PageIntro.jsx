import Photo from "./Photo";
import Link from "next/link";

export default function PageIntro({ label, back, title, accent, photo, children }) {
  return (
    <header className={photo ? "page-title photo-intro" : "page-title"}>
      <div className="wrap">
        <div>
          {back ? <Link className="text-link" href={back}>← {label}</Link> : <p className="label">{label}</p>}
          <h1>{title} <em>{accent}</em></h1>
          {photo && <div className="intro">{children}</div>}
        </div>
        {photo ? <Photo id={photo} preload sizes="(max-width: 760px) 90vw, (max-width: 1600px) 47vw, 735px" /> : <div className="intro">{children}</div>}
      </div>
    </header>
  );
}
