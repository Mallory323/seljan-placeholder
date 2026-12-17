import Image from "next/image";
import Link from "next/link";

import { BrandShowcase } from "@/components/BrandShowcase";
import { ClientWork } from "@/components/ClientWork";
import { ContactForm } from "@/components/ContactForm";
import { HowWeWork } from "@/components/HowWeWork";
import { StoryInNumbers } from "@/components/StoryInNumbers";
import { site } from "@/content/site";

export default function HomePage() {
  return (
    <main id="main">
      <section className="photo-hero" aria-label="Seljan Company facility">
        <Image
          src="/images/seljan-building.webp"
          alt="Seljan Company manufacturing building in Lake Mills, Wisconsin"
          width={3426}
          height={1248}
          sizes="100vw"
          priority
        />
        <p className="welcome-strip">Welcome to Seljan Company</p>
      </section>

      <section className="welcome-band">
        <div className="wrap">
          <h1>Manufacturing since 1967</h1>
          <p>
            {site.name} is a family owned manufacturing plant based in Lake Mills,
            Wisconsin.
          </p>
        </div>
      </section>

      <section className="services-band">
        <div className="wrap services-split">
          <div className="services-intro">
            <h2>Your Needs, Our Services</h2>
            <p>
              From custom plastic molding to precision metal fabrication, we deliver end-to-end
              manufacturing solutions tailored to your exact specifications. Whether you need
              heavy-duty industrial components or complex high-volume parts, our advanced
              facilities are equipped to scale with your business.
            </p>
            <Link className="btn btn-primary" href="/contact">
              Get a Quote
            </Link>
          </div>
          <div className="services-collage">
            <div className="collage-card collage-plastics">
              <Image
                src="/images/plastics/rotomold-components.webp"
                alt="Rotationally molded plastic components"
                width={1600}
                height={1067}
                sizes="(max-width: 900px) calc(100vw - 3rem), 22vw"
              />
              <span className="pill">Plastics</span>
            </div>
            <div className="collage-card collage-metals">
              <Image
                src="/images/metal-welding.webp"
                alt="Metal fabrication and welding"
                width={1600}
                height={1067}
                sizes="(max-width: 900px) calc(100vw - 3rem), 22vw"
              />
              <span className="pill">Metals</span>
            </div>
            <div className="collage-card collage-other">
              <Image
                src="/images/process-12.webp"
                alt="Additional manufacturing processes at Seljan"
                width={1600}
                height={900}
                sizes="(max-width: 900px) calc(100vw - 3rem), 22vw"
              />
              <span className="pill">Other Services</span>
            </div>
          </div>
        </div>
      </section>

      <StoryInNumbers />

      <HowWeWork />

      <ClientWork />

      <BrandShowcase />

      <section className="quote-band" id="quote" aria-labelledby="quote-heading">
        <div className="wrap quote-layout">
          <div className="quote-intro">
            <h2 id="quote-heading">Request a Quote</h2>
            <p>
              Tell us about your part, volume, and timeline. We&apos;ll route your
              inquiry to metals or plastics sales.
            </p>
            <p>
              <a href={`tel:+1${site.contact.phone.replace(/\D/g, "")}`}>{site.contact.phone}</a>
              <br />
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
