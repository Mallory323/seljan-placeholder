import Image from "next/image";
import Link from "next/link";

import {
  employment,
  employmentApplications,
  employmentHrEmail
} from "@/content/employment";
import { pageMetadata } from "@/content/metadata";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Employment",
  description:
    "Employment at Seljan Company Inc. in Lake Mills, WI — family-owned metals and plastics manufacturing since 1967.",
  path: "/employment"
});

export default function EmploymentPage() {
  return (
    <main id="main">
      <header className="page-hero employment-hero">
        <div className="wrap reveal">
          <p className="eyebrow">{employment.eyebrow}</p>
          <h1>{employment.title}</h1>
          <div className="about-grid employment-hero-grid">
            <div>
              {employment.why.map((paragraph) => (
                <p key={paragraph} style={{ color: "var(--gray)", margin: "0 0 1rem" }}>
                  {paragraph}
                </p>
              ))}
            </div>
            <div>
              <Image
                src="/images/team-work.webp"
                alt="Manufacturing team members at Seljan Company"
                width={1600}
                height={1067}
                sizes="(max-width: 900px) calc(100vw - 3rem), 50vw"
              />
            </div>
          </div>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }} id="apply">
        <div className="wrap">
          <div className="employment-apply-intro">
            <div className="contact-block reveal">
              <p className="eyebrow">{employment.applyEyebrow}</p>
              <h2>{employment.applyHeading}</h2>
            </div>
            <div className="contact-layout">
              <aside className="contact-details reveal">
                <div className="contact-block">
                  <p>{employment.applyLede}</p>
                </div>
                <div className="contact-block">
                  <h3>{employment.downloadHeading}</h3>
                  <p>{employment.downloadHelp}</p>
                  <div className="employment-doc-actions">
                    {employmentApplications.map((application) => (
                      <a
                        key={`download-${application.id}`}
                        className="btn btn-ghost"
                        href={application.href}
                        download={application.downloadName}
                      >
                        Download {application.label}
                      </a>
                    ))}
                  </div>
                </div>
              </aside>
              <aside className="contact-details reveal reveal-delay-1">
                <div className="contact-block">
                  <h3>Questions</h3>
                  <p>
                    Call{" "}
                    <a href={`tel:+1${site.contact.phone.replace(/\D/g, "")}`}>{site.contact.phone}</a>
                    {" "}or email{" "}
                    <a href={`mailto:${employmentHrEmail}`}>{employmentHrEmail}</a>.
                  </p>
                </div>
                <div className="contact-block">
                  <h3>Visit</h3>
                  <p>
                    {site.name}
                    <br />
                    {site.contact.street}
                    <br />
                    {site.contact.city}, {site.contact.state} {site.contact.postalCode}
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <div className="section-mark" aria-hidden="true" />

      <section className="cta-band">
        <div className="wrap reveal">
          <div>
            <p className="eyebrow">Already a customer</p>
            <h2>Need a quote instead?</h2>
          </div>
          <div className="cta-row" style={{ marginTop: 0 }}>
            <Link className="btn btn-primary" href="/contact">
              Get in touch
            </Link>
            <Link className="btn btn-ghost" href="/about">
              About Seljan
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
