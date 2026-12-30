import Link from "next/link";
import { CONTACT_EMAIL, NAV, PARENT_NAME, PARENT_URL, TAGLINE } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo />
          <p>{TAGLINE}</p>
        </div>
        <nav aria-label="Footer">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <nav aria-label="Company">
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <a href={PARENT_URL}>Forlok Technologies</a>
          <a href="https://ezway.in">eZway</a>
        </nav>
      </div>
      <p className="wrap footer-legal">
        ForLokMedia is a product of {PARENT_NAME}. © {new Date().getFullYear()}
      </p>
    </footer>
  );
}
