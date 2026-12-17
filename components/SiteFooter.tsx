import Image from "next/image";
import Link from "next/link";

import { footerNav, site } from "@/content/site";

export function SiteFooter() {
  const { contact } = site;

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Image
              className="footer-logo"
              src="/images/seljan-logo.webp"
              alt={site.name}
              width={1600}
              height={559}
              sizes="(max-width: 760px) 320px, 420px"
            />
            <p>{site.blurb}</p>
          </div>

          <div className="footer-col">
            <h3>Navigate</h3>
            {footerNav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <Link href="/privacy">Privacy</Link>
          </div>

          <div className="footer-col">
            <h3>Contact</h3>
            <p>
              {contact.street}
              <br />
              {contact.city}, {contact.state} {contact.postalCode}
            </p>
            <a href={`tel:+1${contact.phone.replace(/\D/g, "")}`}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.name} All rights reserved.
          </span>
          <span>{contact.hours}</span>
        </div>
      </div>
    </footer>
  );
}
