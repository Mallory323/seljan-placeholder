import { ContactForm } from "@/components/ContactForm";
import { MapEmbed } from "@/components/MapEmbed";
import { pageMetadata } from "@/content/metadata";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Seljan Company Inc. in Lake Mills, WI — sales@seljan.com · 920-648-2406 · 100 S CP Avenue.",
  path: "/contact"
});

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export default function ContactPage() {
  const { contact } = site;
  const phoneHref = `tel:+1${contact.phone.replace(/\D/g, "")}`;
  const mapQuery = encodeURIComponent(
    `${contact.street}, ${contact.city}, ${contact.state} ${contact.postalCode}`
  );

  return (
    <main id="main">
      <header className="page-hero">
        <div className="wrap reveal">
          <p className="eyebrow">Sales &amp; support</p>
          <h1>Contact us</h1>
          <p className="lede">
            Tell us about your part, volume, and timeline. We&apos;ll route your
            inquiry to metals or plastics sales.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="wrap contact-layout">
          <aside className="contact-details reveal">
            <div className="contact-block">
              <h3>Address</h3>
              <p>
                {site.name}
                <br />
                {contact.street}
                <br />
                {contact.city}, {contact.state} {contact.postalCode}
              </p>
            </div>
            <div className="contact-block">
              <h3>Phone &amp; email</h3>
              <p>
                <a href={phoneHref}>{contact.phone}</a>
                <br />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
            </div>
            <div className="contact-block">
              <h3>Office hours</h3>
              <table className="hours-table">
                <tbody>
                  {weekdays.map((day) => (
                    <tr key={day}>
                      <td>{day}</td>
                      <td>{contact.weekdayHours}</td>
                    </tr>
                  ))}
                  <tr>
                    <td>Saturday</td>
                    <td>{contact.weekendHours}</td>
                  </tr>
                  <tr>
                    <td>Sunday</td>
                    <td>{contact.weekendHours}</td>
                  </tr>
                </tbody>
              </table>
              <p style={{ marginTop: "0.85rem", fontSize: "0.9rem" }}>
                Plant hours: {contact.plantHours}
              </p>
            </div>
            <div className="contact-block">
              <h3>Visit</h3>
              <p>
                <a href={`https://maps.google.com/?q=${mapQuery}`} target="_blank" rel="noopener">
                  Get directions →
                </a>
              </p>
            </div>
          </aside>

          <ContactForm />
        </div>

        <div className="wrap">
          <div className="map-embed reveal">
            <MapEmbed
              query={mapQuery}
              title="Map of Seljan Company in Lake Mills, Wisconsin"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
