import { pageMetadata } from "@/content/metadata";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  description: `How ${site.name} handles contact inquiries on this website.`,
  path: "/privacy",
  title: "Privacy"
});

export default function PrivacyPage() {
  return (
    <main id="main">
      <section className="page-hero compact-hero">
        <div className="wrap">
          <p className="eyebrow">Privacy</p>
          <h1>Clear, limited website data</h1>
          <p>What this website collects and how to reach us.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap legal-copy">
          <h2>Contact inquiries</h2>
          <p>
            The quote form on this site opens a message to {site.contact.email} in
            your email app. We use the information you send so sales can respond.
            You can also call {site.contact.phone} or visit us at {site.contact.street},{" "}
            {site.contact.city}, {site.contact.state} {site.contact.postalCode}.
          </p>
          <h2>Employment applications</h2>
          <p>
            Paper applications can be dropped off at the plant or emailed to
            hr@seljan.com. Do not include your Social Security number on a form you
            email.
          </p>
        </div>
      </section>
    </main>
  );
}
