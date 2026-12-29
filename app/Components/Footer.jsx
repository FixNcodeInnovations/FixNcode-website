import Link from "next/link";
import { company } from "@/assets/siteData";

export default function Footer() {
  return (
    <footer className="mastfoot">
      <div className="wrap footer-inner">
        <div><Link href="/" className="wordmark">Fix<span>N</span>Code<span>.</span></Link><p>FixNCode Innovations · Lilongwe, Malawi</p></div>
        <nav aria-label="Social links">
          <a href={company.social.linkedin}>LinkedIn</a>
          <a href={company.social.instagram}>Instagram</a>
          <a href={company.social.facebook}>Facebook</a>
        </nav>
      </div>
    </footer>
  );
}
