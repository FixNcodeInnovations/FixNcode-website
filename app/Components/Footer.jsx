import Brand from "./Brand";
import Office from "./Office";
import { company } from "@/assets/siteData";

export default function Footer() {
  return (
    <footer className="mastfoot">
      <div className="wrap footer-inner">
        <div><Brand /><Office /></div>
        <nav aria-label="Social links">
          <a href="/fnc-levelling/privacy">FNC Levelling privacy</a>
          <a href={company.social.linkedin}>LinkedIn</a>
          <a href={company.social.instagram}>Instagram</a>
          <a href={company.social.facebook}>Facebook</a>
        </nav>
      </div>
    </footer>
  );
}
